const express = require("express");
const Response = require("../models/Response");

const router = express.Router();

// Submit a form response
router.post("/", async (req, res) => {
  try {
    const { formId, answers } = req.body;

    // Basic validation
    if (!formId || !Array.isArray(answers)) {
      return res.status(400).json({ message: "formId and answers array are required" });
    }

    // Ensure each answer has a questionId
    for (const ans of answers) {
      if (!ans.questionId) {
        return res.status(400).json({ message: "Each answer must include questionId" });
      }
    }

    const response = new Response({
      formId,
      answers
    });

    await response.save();
    res.status(201).json(response);
  } catch (error) {
    console.error("Error saving response:", error);
    res.status(500).json({ message: "Error saving response", error });
  }
});

// Get all responses for a form
router.get("/:formId", async (req, res) => {
  try {
    const { formId } = req.params;
    const responses = await Response.find({ formId }).sort({ submittedAt: -1 });
    res.json(responses);
  } catch (error) {
    console.error("Error fetching responses:", error);
    res.status(500).json({ message: "Error fetching responses", error });
  }
});

module.exports = router;
