import { NextResponse } from "next/server";
import fallbackMenu from "@/data/fallback_menu.json";

// The sheet ID will be defined in environments
const SPREADSHEET_ID = process.env.NEXT_PUBLIC_GOOGLE_SHEET_ID;

export async function GET() {
  if (!SPREADSHEET_ID) {
    // If no spreadsheet is set, use fallback immediately
    return NextResponse.json(fallbackMenu);
  }

  const CSV_URL = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/pub?output=csv`;

  try {
    const response = await fetch(CSV_URL, { 
      next: { revalidate: 300 } // Cache for 5 minutes
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch sheet status: ${response.status}`);
    }

    const csvText = await response.text();
    const rows = parseCSV(csvText);

    // Convert CSV rows to structured MenuItems array
    const menuItems = rows.map((row: Record<string, string>) => {
      // Normalize spreadsheet values safely
      const isVegStr = String(row.isVeg || "").toLowerCase();
      const isVeg = isVegStr === "true" || isVegStr === "1" || isVegStr === "yes" || isVegStr === "veg";

      const isPopularStr = String(row.popular || "").toLowerCase();
      const popular = isPopularStr === "true" || isPopularStr === "1" || isPopularStr === "yes" || isPopularStr === "chef choice";

      return {
        id: String(row.id || "").trim(),
        name: String(row.name || "").trim(),
        category: String(row.category || "").toLowerCase().trim(),
        price: Number(row.price || 0),
        description: "",
        isVeg,
        image: "",
        popular
      };
    }).filter(item => item.id && item.name); // Clean out empty rows

    if (menuItems.length === 0) {
      throw new Error("No valid menu items parsed from CSV");
    }

    return NextResponse.json(menuItems);
  } catch (error) {
    console.error("Error loading menu from Google Sheets, using fallback:", error);
    return NextResponse.json(fallbackMenu);
  }
}

// Custom parser to split CSV while respecting nested quotes and commas
function parseCSV(text: string) {
  const lines = text.split(/\r?\n/);
  if (lines.length === 0) return [];

  // Parse headers first
  const headers = splitCSVLine(lines[0]);
  const results: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const values = splitCSVLine(line);
    const row: Record<string, string> = {};
    headers.forEach((header, index) => {
      row[header] = values[index] || "";
    });
    results.push(row);
  }

  return results;
}

function splitCSVLine(line: string) {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      result.push(current.trim().replace(/^["']|["']$/g, ""));
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim().replace(/^["']|["']$/g, ""));
  return result;
}
