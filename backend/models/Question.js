import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  category: { type: String, required: true }, 
  title: { type: String, required: true },
  options: { type: [String], default: [] },
  answer: { type: String }, 
  explanation: { type: String }
});

export default mongoose.model("Question", questionSchema);
