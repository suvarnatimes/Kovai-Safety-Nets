import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Lead from "@/lib/models/Lead";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, locality, service, notes, source } = body;

    // Validate required fields
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== "string" || !/^[0-9+\s\-]{10,15}$/.test(phone.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    if (!locality || typeof locality !== "string" || locality.trim().length < 2) {
      return NextResponse.json(
        { error: "Please specify your locality/area in Coimbatore." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const newLead = await Lead.create({
      name: name.trim(),
      phone: phone.trim(),
      locality: locality.trim(),
      service: (service || "General Inquiry").trim(),
      notes: (notes || "").trim(),
      source: (source || "lead-form").trim(),
      status: "new",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully! Our team will contact you shortly.",
        leadId: newLead._id,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error creating lead:", error);
    return NextResponse.json(
      { error: "Internal server error. Please call us directly at 7708414857." },
      { status: 500 }
    );
  }
}
