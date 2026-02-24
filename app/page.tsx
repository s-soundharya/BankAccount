"use client";
import { useRouter } from "next/navigation";

export default function HomePage() 
{
  const router = useRouter();
  return (
    <div className="index">
      <h1 className="indextitle">Welcome to Bank Registration</h1>
      <div>
        <button className="button add" onClick={() => router.push("/Registration")}>Register</button>
        
        <button className="button add" onClick={() => router.push("/login")}>Login</button>
      </div>
    </div>
  );
}
 