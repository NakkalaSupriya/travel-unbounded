import { NextResponse } from "next/server";
import clientPromise from "../../../lib/mongodb";

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validPhone(phone) {
  return /^\+?[1-9]\d{7,14}$/.test(phone.replace(/[\s()-]/g, ""));
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, countryCode, phone, email, travelDate, people, hotelCategory, children } = body;

    if (!fullName?.trim() || !email?.trim() || !travelDate || !phone?.trim()) {
      return NextResponse.json({ success: false, message: "Please complete all required fields." }, { status: 400 });
    }

    if (!validEmail(email)) {
      return NextResponse.json({ success: false, message: "Please enter a valid email address." }, { status: 400 });
    }

    const fullPhone = `${countryCode || ""}${phone}`;
    if (!validPhone(fullPhone)) {
      return NextResponse.json({ success: false, message: "Please enter a valid contact number." }, { status: 400 });
    }

    const date = new Date(`${travelDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(date.getTime()) || date <= today) {
      return NextResponse.json({ success: false, message: "Date of travel must be a future date." }, { status: 400 });
    }

    const numberOfPeople = Number(people);
    const numberOfChildren = children === "" || children == null ? 0 : Number(children);

    if (!Number.isInteger(numberOfPeople) || numberOfPeople < 1) {
      return NextResponse.json({ success: false, message: "Number of people must be at least 1." }, { status: 400 });
    }

    if (!Number.isInteger(numberOfChildren) || numberOfChildren < 0) {
      return NextResponse.json({ success: false, message: "Number of children cannot be negative." }, { status: 400 });
    }

    const db = (await clientPromise).db(process.env.MONGODB_DB || "travel_unbounded");

    const enquiry = {
      fullName: fullName.trim(),
      countryCode: countryCode || "+91",
      phone: phone.trim(),
      fullPhone,
      email: email.trim().toLowerCase(),
      travelDate,
      people: numberOfPeople,
      hotelCategory: hotelCategory || "Standard",
      children: numberOfChildren,
      createdAt: new Date()
    };

    const result = await db.collection("enquiries").insertOne(enquiry);

    return NextResponse.json({
      success: true,
      message: "Thank you! Our travel expert will contact you within 24 hours.",
      enquiryId: result.insertedId.toString()
    }, { status: 201 });
  } catch (error) {
    console.error("Enquiry API error:", error);
    return NextResponse.json({ success: false, message: "We could not save your enquiry right now. Please try again." }, { status: 500 });
  }
}

export async function GET() {
  try {
    const db = (await clientPromise).db(process.env.MONGODB_DB || "travel_unbounded");
    const enquiries = await db.collection("enquiries").find({}).sort({ createdAt: -1 }).limit(100).toArray();
    return NextResponse.json(enquiries.map(({ _id, ...item }) => ({ id: _id.toString(), ...item })));
  } catch (error) {
    console.error("Enquiry GET error:", error);
    return NextResponse.json({ success: false, message: "Could not retrieve enquiries." }, { status: 500 });
  }
}