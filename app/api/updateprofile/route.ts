import { NextResponse } from "next/server";
import { DBconnect } from "@/lib/db";
import { User } from "@/models/models";

export async function PUT(req: Request) 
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

  const body = await req.json();

  const updatedUser = await User.findByIdAndUpdate(
    userId,
    body,
    { new: true, runValidators: true }
  ).select("-password");

  return NextResponse.json(
    { message: "Profile updated", user: updatedUser },
    { status: 200 }
  );
}