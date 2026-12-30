import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["student", "instructor", "admin"], default: "student" },
  avatar: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
