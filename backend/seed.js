import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import Question from "./models/Question.js";

const questions = [
  {
    category: "Aptitude",
    title: "If 3x + 5 = 20, what is x?",
    options: ["2", "5", "10", "15"],
    answer: "5",
    explanation: "3x + 5 = 20 => 3x = 15 => x = 5"
  },
  {
    category: "Aptitude",
    title: "Next in series: 2, 4, 8, 16, ?",
    options: ["24", "30", "32", "34"],
    answer: "32",
    explanation: "Powers of 2."
  }
];

const run = async () => {
  await connectDB();
  await Question.deleteMany({});
  await Question.insertMany(questions);
  console.log("Seeded questions");
  process.exit(0);
};

run();
