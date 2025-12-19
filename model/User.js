import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
      {
    name: String,
    email: { type: String, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);