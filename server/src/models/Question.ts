import mongoose, { Schema } from "mongoose";

const replySchema = new Schema({
  author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  body: { type: String, required: true, trim: true }
}, { timestamps: true });

const questionSchema = new Schema({
  course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  lessonTitle: { type: String, default: "" },
  author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  body: { type: String, required: true, trim: true },
  replies: [replySchema]
}, { timestamps: true });

export default mongoose.model("Question", questionSchema);
