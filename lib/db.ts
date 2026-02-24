import mongoose from "mongoose";

export const DBconnect = async () => {
  try 
  {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("MongoDB Connected to BankDB");
  } 
    catch (err: any) 
  {
    console.error("DB error:", err.message);
    process.exit(1);
  }
};