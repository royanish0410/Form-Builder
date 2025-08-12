import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Form from "@/models/Form";

export async function POST(req: Request) {
  try {
    await connectDB();
    const data = await req.json();
    const form = await Form.create(data);
    return NextResponse.json(form, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create form" }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const forms = await Form.find();
    return NextResponse.json(forms);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch forms" }, { status: 500 });
  }
}
