"use client";

import { useRouter } from "next/navigation";

export default function Tab3({
      name,
      email,
      phone,
      password,
      nominees,
       selectedFile,   
      setTab,
      setName,
      setEmail,
      setPassword,
      setPhone,
      setNominees,
}: any) 
{
  const router = useRouter();

  const handleSave = async () => 
    {
    if (!name || !email || !phone || !password) 
    {
      alert("Missing required fields");
      return;
    }

    if (!selectedFile)
     {
      alert("Profile image is required");
      return;
     }

    try
     {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("password", password);
      formData.append("nominee", JSON.stringify(nominees));      
      formData.append("profileImage", selectedFile);
       const res = await fetch("/api/register",
    {
      method: "POST",
      body: formData,
    });

      const data = await res.json();

      if (!res.ok)
       {
        alert(data.message || "Something went wrong");
        return;
      }

      alert("Registration Successful!");

         router.push("/login");

      setName("");
      setEmail("");
      setPassword("");
      setPhone("");
      setNominees([]);

    } 
    catch (error)
     {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div>
      <h2 className="title">Review</h2>

      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Phone:</strong> {phone}</p>

      <p><strong>Nominees:</strong></p>
      <ul>
        {nominees.map((nom: any, index: number) => (
          <li key={index}>{nom.name}</li>
        ))}
      </ul>

      <div className="nav-buttons">
        <button
          className="button previous"
          onClick={() => setTab(2)}
        >
          Previous
        </button>

        <button
          className="button next"
          onClick={handleSave}
        >
          Save
        </button>
      </div>

      <button
        className="button next"
        onClick={() => router.push("/login")}
      >
        Login
      </button>
    </div>
  );
}
