"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() 
{
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleChange = (e: any) => 
  {
    const { name, value } = e.target;
    if (name === "email") setEmail(value);
    if (name === "password") setPassword(value);
  };

  const handleLogin = async (e: any) => 
  {
    e.preventDefault();

    try 
    {
      const res = await fetch("api/login", 
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) 
      {
        setMessage(data.message);
      } 
      else
      {
        localStorage.setItem("token", data.token);
        setMessage("Login successful");
        router.push("/userDetails");
      } 
    } 
    catch (error) 
    {
      setMessage("Server not reachable");
      console.error(error);
    }
  };
  return (
    <div className="login-container">

      <div className="login-box">
        <h2 className="login-title">Login</h2>

        <form onSubmit={handleLogin} className="login-form">

          <input className="login-input" name="email" type="email" placeholder="Email" value={email} 
          onChange={handleChange}/>

          <input className="login-input" name="password" type="password" placeholder="Password" value={password}
          onChange={handleChange}/>

          <button type="submit" className="login-button">Login</button>       
        
        </form>
       {message && <p className="login-message">{message}</p>}
     {/* <button className="button previous" onClick={() => router.push("/Registration")}>Register</button> */}
      </div>
    </div>
  );
}


