import { NextResponse } from "next/server";
import { DBconnect } from "@/lib/db";
import { User, Nominee } from "@/models/models";
import bcrypt from "bcryptjs";
import validator from "validator";

export async function POST(req: Request) 
{
  try 
   {
    await DBconnect();

    const formData = await req.formData();

    let name = formData.get("name") as string;
    let email = formData.get("email") as string;
    let phone = formData.get("phone") as string;
    let password = formData.get("password") as string;
    let nominee: any = formData.get("nominee");

    if (typeof nominee === "string") 
      {nominee = JSON.parse(nominee);}

    if (!name || !email || !phone || !password)
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );

    if (!validator.isEmail(email))
      return NextResponse.json(
        { message: "Invalid email format" },
        { status: 400 }
      );

    if (!/^\d{10}$/.test(phone))
      return NextResponse.json(
        { message: "Phone must be 10 digits" },
        { status: 400 }
      );

    if (password.length < 6)
      return NextResponse.json(
        { message: "Password must be at least 6 characters" },
        { status: 400 }
      );

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return NextResponse.json(
        { message: "Email already registered" },
        { status: 409 }
      );

    const hashedPassword = await bcrypt.hash(password, 10);

    let profileImage = null;
    const file = formData.get("profileImage") as File;

    if (file) 
    {
      const buffer = Buffer.from(await file.arrayBuffer());
      const base64Image = buffer.toString("base64");
      profileImage = `data:${file.type};base64,${base64Image}`;
    }

    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      profileImageURL: profileImage,
    });

    await Nominee.create({
      userId: user._id,
      nominee: nominee || [],
    });

    return NextResponse.json(
      { message: "Registered successfully", userId: user._id },
      { status: 201 }
    );
  } 
  catch (error: any) 
  {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}