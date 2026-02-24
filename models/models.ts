import mongoose from "mongoose";

const nomineeSubSchema = new mongoose.Schema({
  name: 
  {
    type: String,
    required: true,
    minlength:3,
  },
  creditAccess: 
  {
    type: Boolean,
    default: true,
  },
  debitAccess: 
  {
    type: Boolean,
    default: false,
  },
});

const UserSchema = new mongoose.Schema(
  {
    name: 
    {
      type: String,
      minlength: 3,
      required:true,
    },
    profileImageURL: 
    {
      type: String,
      default: null,
    },
    email: 
    {
      type: String,
      unique: true,
      required:true,
    },

    phone: 
    {
      type: String,
      validate: 
      {
        validator: (v: string) => /^\d{10}$/.test(v),
        message: "Phone must be exactly 10 digits",
      },
    },
    password:
    {
    type : String,
    required:true,
    }
  },

  { timestamps: true }
);

const NomineeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    nominee: [nomineeSubSchema],
  },
  { timestamps: true }
);

export const User =
  mongoose.models.User || mongoose.model("User", UserSchema);

export const Nominee =
  mongoose.models.Nominee || mongoose.model("Nominee", NomineeSchema);