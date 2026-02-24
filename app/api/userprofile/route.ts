import { NextResponse } from "next/server";
import { DBconnect } from "@/lib/db";
import { User, Nominee } from "@/models/models";

export async function GET(req: Request) {
  await DBconnect();

  const userId = req.headers.get("userId");

  if (!userId) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  const user = await User.findById(userId).select("-password");
  const nominee = await Nominee.findOne({ userId });

  return NextResponse.json(
    { user, nominee },
    { status: 200 }
  );
}