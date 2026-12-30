import mongoose, { Schema } from "mongoose";

const lessonSchema = new Schema({
  title: { type: String, required: true },
  videoUrl: { type: String, default: "" },
  duration: { type: String, default: "0 min" },
  isPreview: { type: Boolean, default: false }
});
const sectionSchema = new Schema({
  title: { type: String, required: true },
  lessons: [lessonSchema]
});
const courseSchema = new Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  category: { type: String, default: "General" },
  thumbnail: { type: String, default: "" },
  instructor: { type: Schema.Types.ObjectId, ref: "User", required: true },
  sections: [sectionSchema],
  published: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Course", courseSchema);
