"use client";

import { useRef, useState, useEffect } from "react";

export default function Tab1({
  name,
  email,
  password,
  phone,
  selectedFile,
  setName,
  setEmail,
  setPassword,
  setPhone,
  setSelectedFile,
  setTab,
  setError,
}: any) 
 {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => 
    {
    if (selectedFile) 
    {
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [selectedFile]);

 const validate = () => 
  {
  if (!name || name.trim().length < 3) {
    setError("Name must be at least 3 characters");
    return false;
  }

  if (!email || !/\S+@\S+\.\S+/.test(email))
     {
    setError("Enter a valid email address");
    return false;
  }

  if (!password || password.length < 6) {
    setError("Password must be at least 6 characters");
    return false;
  }

  if (!phone || !/^\d{10}$/.test(phone)) {
    setError("Phone number must be exactly 10 digits");
    return false;
  }

  if (!selectedFile) {
    setError("Profile image is required");
    return false;
  }

  setError("");
  return true;
};

 return (
  <div>
    <div className="user-header">
      <div
        className="profile-upload"
        onClick={() => fileInputRef.current?.click()}
      >
        {preview ? (
          <img
            src={preview}
            alt="Profile"
            className="profile-image"
        />
        ) : (
          <span className="plus-icon">+</span>
        )}
      </div>

      <h2 className="title"><b>User Details</b></h2>
    </div>

    <input
      type="file" accept="image/*" ref={fileInputRef}
      className="hidden-input"
      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
    />
    
    <input className="input" placeholder="username"
      value={name}
      onChange={(e)=>setName(e.target.value)} />

    <input className="input" placeholder="Email"
      value={email}
      onChange={(e)=>setEmail(e.target.value)} />

    <input className="input" type="password"
      placeholder="Password" value={password}
      onChange={(e)=>setPassword(e.target.value)} />

    <input className="input" placeholder="Phone"
      value={phone}
      onChange={(e)=>setPhone(e.target.value)} />

    <button className="button next"
      onClick={() => {
        if (validate()) setTab(2); }}>
      Next
    </button>

  </div>
);
}