import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const runtime = "nodejs"; 

const SECRET_KEY = process.env.JWT_SECRET!;

export function middleware(req: NextRequest) 
 {
  const { pathname } = req.nextUrl;

  if (
       pathname.startsWith("/api/login") || pathname.startsWith("/api/register")
     ) 
  {
    return NextResponse.next();
  }

  try
   {
    const authHeader = req.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) 
    {
      return NextResponse.json(
        { message: "Token missing" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, SECRET_KEY) as { userId: string };

    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("userId", decoded.userId);

    console.log("I have changed this in div branch");
    return NextResponse.next({
      request: 
      {
        headers: requestHeaders,
      },
    });

  } 
  

  catch (error) 
  {
    return NextResponse.json(
      { message: "Invalid or Expired Token" },
      { status: 401 }
    );
  }
}

export const config = {
  matcher: ["/api/:path*"],
};