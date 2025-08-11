const mongoose = require("mongoose");

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  isCorrect: { type: Boolean, default: false }
});

const questionSchema = new mongoose.Schema({
  type: { type: String, enum: ["categorize", "cloze", "comprehension"], required: true },
  questionText: { type: String, 
    required: true },

  categories: [{ type: String }], 
  items: [{ text: String, category: String }], 
  clozeText: { type: String }, 
  options: [optionSchema], 
  paragraph: { type: String } 
});

const formSchema = new mongoose.Schema({
  title: { type: String, required: true },
  
  questions: [questionSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Form", formSchema);
