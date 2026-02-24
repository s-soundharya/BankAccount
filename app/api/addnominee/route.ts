import { NextResponse } from "next/server";
import { DBconnect } from "@/lib/db";
import { Nominee } from "@/models/models";

export async function PUT(req: Request) 
{
  await DBconnect();

  const userId = req.headers.get("userId");

  if (!userId) 
  {
      return NextResponse.json(
      { message: "Unauthorized"},
      { status: 401 }
    );
  }

  try 
   {
    const { name } = await req.json();
  
    if (!name) 
    {
      return NextResponse.json(
        { message: "Name is required" },
        { status: 400 }
      );
    }

    let nomineeDoc = await Nominee.findOne({ userId });

    if (!nomineeDoc) 
    {
      nomineeDoc = await Nominee.create({
        userId,
        nominee: [],
      });
    }

    nomineeDoc.nominee.push({
      name,
      creditAccess: true,
      debitAccess: false,
    });

    await nomineeDoc.save();

    return NextResponse.json(
      {
        message: "Nominee added successfully",
        nominee: nomineeDoc.nominee,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("AddNominee Error:", error);

    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}