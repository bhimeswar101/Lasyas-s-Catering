import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE_PATH = path.join(process.cwd(), "src/data/reviews.json");

interface Review {
  name: string;
  role: string;
  event: string;
  rating: number;
  content: string;
  date: string;
}

// Hardcoded initial reviews
const initialReviews: Review[] = [
  {
    name: "Satish Prasad",
    role: "Father of the Bride",
    event: "Grand Wedding (1200 Guests)",
    rating: 5,
    content: "Lasya's Catering managed our daughter's wedding beautifully. The traditional Andhra meal on banana leaves was impeccable. The guests are still praising the Guttivankaya curry and Elaneer Payasam. Truly luxury service!",
    date: "May 2026"
  },
  {
    name: "Ananya Chowdary",
    role: "Event Organizer",
    event: "Corporate Annual Gala (450 Guests)",
    rating: 5,
    content: "Extremely professional event management. The food counters were beautifully decorated in brass and marigolds, matching our royal theme. Punctual service, hygienic preparation, and delicious food.",
    date: "April 2026"
  },
  {
    name: "Dr. K. Srinivas",
    role: "Homeowner",
    event: "Housewarming Ceremony (200 Guests)",
    rating: 5,
    content: "For our Gruhapravesam, we wanted strictly traditional cooking without any compromises. The team prepared authentic dishes that tasted exactly like homemade food. Highly recommended for family events in Vijayawada.",
    date: "January 2026"
  }
];

// Helper to read reviews file
function readReviewsFile() {
  try {
    if (!fs.existsSync(DATA_FILE_PATH)) {
      return [];
    }
    const fileContent = fs.readFileSync(DATA_FILE_PATH, "utf-8");
    return JSON.parse(fileContent);
  } catch (error) {
    console.error("Error reading reviews file:", error);
    return [];
  }
}

// Helper to write reviews file
function writeReviewsFile(reviews: Review[]) {
  try {
    const dirPath = path.dirname(DATA_FILE_PATH);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(reviews, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing reviews file:", error);
  }
}

export async function GET() {
  const customReviews = readReviewsFile();
  // Return initial reviews combined with custom reviews (newest custom reviews first)
  const combined = [...customReviews, ...initialReviews];
  return NextResponse.json(combined);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, role, event, rating, content } = body;

    if (!name || !rating || !content) {
      return NextResponse.json(
        { error: "Name, rating, and content are required fields." },
        { status: 400 }
      );
    }

    const newReview = {
      name,
      role: role || "Guest",
      event: event || "Catering Event",
      rating: Number(rating),
      content,
      date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })
    };

    const currentReviews = readReviewsFile();
    currentReviews.unshift(newReview); // Add to the beginning of custom reviews
    writeReviewsFile(currentReviews);

    return NextResponse.json({ success: true, review: newReview });
  } catch (error) {
    console.error("Error processing POST request:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
