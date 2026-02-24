import { NextResponse } from "next/server";
import { DBconnect } from "@/lib/db";
import { User } from "@/models/models";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: Request) 
 {
  try 
  {
    await DBconnect();

    const { email, password } = await req.json();

    if (!email || !password)
    {
        return NextResponse.json (
        { message: "Email and password required" },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email });
    console.log(user,"====================================>")
   
    if (!user)
    {
        return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) 
      {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // console.log(process.env.JWT_SECRET,"process.env.JWT_SECRET==========")
    
    const SECRET_KEY = process.env.JWT_SECRET;

    if (!SECRET_KEY) 
      {
      return NextResponse.json(
        { message: "JWT_SECRET not defined in .env.local" },
        { status: 500 }
      );
    }

    const token = jwt.sign(
      { userId: user._id },
       SECRET_KEY,
      { expiresIn: "1h" }
    );

    return NextResponse.json(
      { message: "Login successful", token },
      { status: 200 }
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