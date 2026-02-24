import { NextResponse } from "next/server";
import { DBconnect } from "@/lib/db";
import { Nominee } from "@/models/models";

export async function DELETE(req: Request) 
{
  await DBconnect();

  const userId = req.headers.get("userId");

  if (!userId) 
  {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  try 
  {
    const { nomineeId } = await req.json();

    if (!nomineeId) 
      {
      return NextResponse.json(
        { message: "Nominee ID is required"},
        { status: 400 }
      );
    }

    const nomineeDoc = await Nominee.findOne({ userId });

    if (!nomineeDoc) 
    {
      return NextResponse.json(
        { message: "Nominee not found" },
        { status: 404 }
      );
    }

    nomineeDoc.nominee = nomineeDoc.nominee.filter(
      (n: any) => n._id.toString() !== nomineeId
    );

    await nomineeDoc.save();

    return NextResponse.json(
      { message: "Nominee deleted successfully" },
      { status: 200 }
    );
  }
   catch (error)
   {
    console.error("Delete nominee error:", error);

    return NextResponse.json(
      { message: "Something went wrong while deleting nominee" },
      { status: 500 }
    );
  }
}