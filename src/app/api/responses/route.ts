import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db"; // Correct import
import Response from "@/models/Response";

export async function POST(req: Request) {
  try {
    await connectDB(); // Correct function name
    const body = await req.json();
    const response = await Response.create(body);
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("❌ POST Error:", error);
    return NextResponse.json(
      { error: "Failed to submit response" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    await connectDB(); // Correct function name
    const { searchParams } = new URL(req.url);
    const formId = searchParams.get("formId");

    if (!formId) {
      return NextResponse.json(
        { error: "formId is required" },
        { status: 400 }
      );
    }

    const responses = await Response.find({ formId });
    return NextResponse.json(responses);
  } catch (error) {
    console.error("❌ GET Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch responses" },
      { status: 500 }
    );
  }
}
