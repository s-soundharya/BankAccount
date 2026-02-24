"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Nominee {
  _id: string;
  name: string;
  creditAccess: boolean;
  debitAccess: boolean;
}

interface User {
  name: string;
  email: string;
  phone: string;
}

export default function UserDetails() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [nominees, setNominees] = useState<Nominee[]>([]);
  const [selectedNominee, setSelectedNominee] = useState<string | null>(null);
  const [newNomineeName, setNewNomineeName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch("/api/userprofile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        if (res.ok)
           {
          setUser(data.user);
          setNominees(data.nominee?.nominee || []);
        } 
        else
           {
          alert(data.message);
          router.push("/login");
        }
      } 
      catch (error) 
      {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => 
    {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const toggleNominee = (id: string) => 
    {
    setSelectedNominee(selectedNominee === id ? null : id);
  };

  const handleCheckboxChange = (
    nomineeId: string,
    field: "creditAccess" | "debitAccess"
  ) =>
     {
    setNominees((prev) =>
      prev.map((nom) =>
        nom._id === nomineeId ? { ...nom, [field]: !nom[field] } : nom
      )
    );
  };

  const handleSaveAccess = async (nominee: Nominee) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/updateAccess", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nomineeId: nominee._id,
          creditAccess: nominee.creditAccess,
          debitAccess: nominee.debitAccess,
        }),
      });

      const data = await res.json();
      if (res.ok)
       {
        setNominees(data.nominee || []);
        alert("Access updated successfully");
      }
       else 
        {
        alert(data.message);
      }
    } 
    catch (error) 
    {
      console.error("Update error:", error);
      alert("Something went wrong");
    }
  };

  const handleAddNominee = async () =>
     {
    if (!newNomineeName.trim()) return alert("Nominee name is required");

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/addnominee", 
        {
        method: "PUT",
        headers: 
        {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: newNomineeName }),
      });

      const data = await res.json();
      if (res.ok) 
        {
        setNominees(data.nominee || []);
        setNewNomineeName("");
        alert("Nominee added successfully");
      } 
      else {
        alert(data.message);
      }
    } catch (error) 
    {
      console.error("AddNominee error:", error);
      alert("Something went wrong");
    }
  };

  const handleDeleteNominee = async (nomineeId: string, nomineeName: string) => {
    if (!confirm(`Are you sure ? "${nomineeName}"?`)) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/removeUser",
         {
        method: "DELETE",
        headers: 
        {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nomineeId }),
      });

      const data = await res.json();
      if (res.ok) 
      {
        setNominees((prev) => prev.filter((n) => n._id !== nomineeId));
        alert("Nominee deleted successfully");
      } 
      else 
       {
        alert(data.message);
      }
    } 
    catch (error) 
    {
      console.error("Delete nominee error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="uddashboard">
      <button className="udlogoutbtn" onClick={handleLogout}>
        Logout
      </button>

      <h1 className="udtitle">
        <i><b>User Details</b></i>
      </h1>

      {user && (
        <div className="uduserbox">
          <h2><b><u>Registered User Details</u></b></h2>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
        </div>
      )}

      <div className="udnomineebox">
        <h2><b><u>Nominees</u></b></h2>

        <div className="nominee-add">
          <input
            className="input"
            placeholder="Nominee Name"
            value={newNomineeName}
            onChange={(e) => setNewNomineeName(e.target.value)}
          />
          <button className="button add" onClick={handleAddNominee}>
            Add Nominee
          </button>
        </div>

        {nominees.length === 0 && <p>No nominees found.</p>}

        {nominees.map((nom) => (
        <div key={nom._id} className="udnomineeitem">
            <div
              className="udnomineename"
              onClick={() => toggleNominee(nom._id)}
        >
              {nom.name}
            </div>

           
            <button
              className="delete-btn"
              onClick={() => handleDeleteNominee(nom._id, nom.name)}
            >
              Delete
            </button>

            {selectedNominee === nom._id && (
              <div className="udnomineedetails">
                <label>
                  <input
                    type="checkbox"
                    checked={nom.creditAccess}
                    onChange={() => handleCheckboxChange(nom._id, "creditAccess")}
                  />
                  Credit Access
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={nom.debitAccess}
                    onChange={() => handleCheckboxChange(nom._id, "debitAccess")}
                  />
                  Debit Access
                </label>
                <button className="udsavebtn" onClick={() => handleSaveAccess(nom)}>
                  Save
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}