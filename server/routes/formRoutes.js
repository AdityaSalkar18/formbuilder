const express = require("express");
const Form = require("../models/Form");

const router = express.Router();



router.post("/categorize", async (req, res) => {
  try {
    const { title, questionText, categories, items } = req.body;

    // Basic validation
    if (!title || !questionText) {
      return res.status(400).json({ message: "Title and question text are required" });
    }
    if (!Array.isArray(categories) || categories.length === 0) {
      return res.status(400).json({ message: "Categories must be a non-empty array" });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Items must be a non-empty array" });
    }

    const form = new Form({
      title,
      questions: [
        {
          type: "categorize",
          questionText,
          categories,
          items
        }
      ]
    });

    await form.save();
    res.status(201).json({ message: "Categorize form saved successfully", form });
  } catch (error) {
    console.error("Error saving categorize form:", error);
    res.status(500).json({ message: "Error saving form", error: error.message });
  }
});


router.post("/cloze", async (req, res) => {
  try {
    const { title, questionText, clozeText, options } = req.body;

    // Basic validation
    if (!title || !questionText) {
      return res.status(400).json({ message: "Title and question text are required" });
    }
    if (!clozeText) {
      return res.status(400).json({ message: "Cloze text is required" });
    }
    if (!Array.isArray(options) || options.length === 0) {
      return res.status(400).json({ message: "Options must be a non-empty array" });
    }

    const form = new Form({
      title,
      questions: [
        {
          type: "cloze",
          questionText,
          clozeText,
          options
        }
      ]
    });

    await form.save();
    res.status(201).json({ message: "Cloze form saved successfully", form });
  } catch (error) {
    console.error("Error saving cloze form:", error);
    res.status(500).json({ message: "Error saving form", error: error.message });
  }
});

router.post("/comprehension", async (req, res) => {
  try {
    const { paragraph, questions } = req.body;

    // Basic validation
    if (!paragraph) {
      return res.status(400).json({ message: "Paragraph is required" });
    }
    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ message: "Questions must be a non-empty array" });
    }

    // Save to DB
    const form = new Form({
      title: "Comprehension Form",
      type: "comprehension",
      paragraph,
      questions: questions.map((q) => ({
        type: "mcq",
        questionText: q.questionText,
        options: q.options,
      })),
    });

    await form.save();
    res.status(201).json({ message: "Comprehension form saved successfully", form });
  } catch (error) {
    console.error("Error saving comprehension form:", error);
    res.status(500).json({ message: "Error saving form", error: error.message });
  }
});


// Create a new form
router.post("/", async (req, res) => {
  try {
    const { title, questions } = req.body;

    if (!title || !questions || !Array.isArray(questions)) {
      return res.status(400).json({ message: "Title and valid questions array are required" });
    }

    const form = new Form({
      title,
      questions // Already structured based on your schema
    });

    await form.save();
    res.status(201).json(form);
  } catch (error) {
    console.error("Error creating form:", error);
    res.status(500).json({ message: "Error creating form", error });
  }
});

// Get all forms
router.get("/", async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });
    res.json(forms);
  } catch (error) {
    console.error("Error fetching forms:", error);
    res.status(500).json({ message: "Error fetching forms", error });
  }
});

// Get form by ID
router.get("/:id", async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: "Form not found" });
    }
    res.json(form);
  } catch (error) {
    console.error("Error fetching form:", error);
    res.status(500).json({ message: "Error fetching form", error });
  }
});

module.exports = router;
