"use client";

import {useState} from "react";
import Tab1 from "./tabs/tab1";
import Tab2 from "./tabs/tab2";
import Tab3 from "./tabs/tab3";

export default function TabRegister()
{
    const [tab,setTab] = useState(1);
    const [name,setName] = useState("");
    const [email,setEmail]= useState("");
    const [password,setPassword]=useState("");
    const [phone,setPhone]= useState("");
    const [nomineeName,setNomineeName] = useState("");
    const[nominees,setNominees]=useState<any[]>([]);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [error,setError] = useState("");
   return (
    <div className = "container">
      { 
         error && <p className="error">{error}</p>
      }
   
   { 
      tab === 1 && 
      (
      <Tab1
      name={name}
      email={email}
      password={password}  
      phone={phone}
      selectedFile={selectedFile} 
      setName={setName}
      setEmail={setEmail}
      setPassword={setPassword}
      setPhone={setPhone}
      setSelectedFile={setSelectedFile}
      setTab={setTab}
      setError={setError}/>
      )}
         {
         tab === 2 && (
            <Tab2
            nomineeName = {nomineeName}
            nominees = {nominees}
            setNomineeName = {setNomineeName}
            setNominees ={setNominees}
            setTab={setTab}
            setError={setError}
       />
         )}

          { 
         tab === 3 && 
         (
            <Tab3
            name={name}
            email={email}
            phone={phone}
            password={password}
            nominees={nominees}
            setTab={setTab}
            setName = {setName}
            setEmail = {setEmail}
            setPassword={setPassword}
            setPhone={setPhone}
            setNominees={setNominees}
            selectedFile={selectedFile}
            />
            
         )}
    </div>
   );
}