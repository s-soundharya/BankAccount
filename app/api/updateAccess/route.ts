import { NextResponse } from "next/server";
import { DBconnect } from "@/lib/db";
import { Nominee } from "@/models/models";

export async function PUT(req: Request) {
  await DBconnect();

  const userId = req.headers.get("userId");

  if (!userId)
     {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { nomineeId, creditAccess, debitAccess } = await req.json();

    if (!nomineeId)
    {
      return NextResponse.json(
        { message: "Nominee ID is required" },
        { status: 400 }
      );
    }

    const nomineeDoc = await Nominee.findOne({ userId });

    if (!nomineeDoc) 
      {
      return NextResponse.json(
        { message: "No nominees found for this user" },
        { status: 404 }
      );
    }

    const nominee = nomineeDoc.nominee.id(nomineeId);

    if (!nominee) 
      {
      return NextResponse.json(
        { message: "Nominee not found" },
        { status: 404 }
      );
    }

    if (typeof creditAccess === "boolean") 
    {
      nominee.creditAccess = creditAccess;
    }

    if (typeof debitAccess === "boolean") 
    {
      nominee.debitAccess = debitAccess;
    }

    await nomineeDoc.save();

    return NextResponse.json(
      {
        message: "Access updated successfully",
        nominee: nomineeDoc.nominee,
      },
      { status: 200 }
    );
  }
   catch (error) 
   {
    console.error("UpdateAccess Error:", error);

    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}