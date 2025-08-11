import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { IoMdClose } from "react-icons/io";
const FromBuilder = () => {
  const [newItem, setNewItem] = useState("");
  const [items, setItems] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState({});

  // Add item
  const handleAddItem = () => {
    if (newItem.trim() && !items.includes(newItem)) {
      setItems([...items, newItem]);
      setNewItem("");
    }
  };

  // Add category
  const handleAddCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setNewCategory("");
    }
  };

  // Remove item
  const handleRemoveItem = (item) => {
    setItems(items.filter((i) => i !== item));
    const updatedSelected = { ...selectedCategories };
    delete updatedSelected[item];
    setSelectedCategories(updatedSelected);
  };

  // Remove category
  const handleRemoveCategory = (cat) => {
    setCategories(categories.filter((c) => c !== cat));
    const updatedSelected = { ...selectedCategories };
    Object.keys(updatedSelected).forEach((item) => {
      if (updatedSelected[item] === cat) {
        updatedSelected[item] = "";
      }
    });
    setSelectedCategories(updatedSelected);
  };

  // Handle category select
  const handleCategorySelect = (item, category) => {
    setSelectedCategories({ ...selectedCategories, [item]: category });
  };

  // Drag reorder
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const updatedItems = Array.from(items);
    const [moved] = updatedItems.splice(result.source.index, 1);
    updatedItems.splice(result.destination.index, 0, moved);
    setItems(updatedItems);
  };

  const handleSaveForm = async () => {
    const questionText = "Sort the items into categories"; // you can make this an input
    const transformedItems = items.map((item) => ({
      text: item,
      category: selectedCategories[item] || "",
    }));

    const payload = {
      title: "My Categorize Form", // you can make this dynamic with input
      questionText,
      categories,
      items: transformedItems,
    };

    try {
      const res = await fetch("http://localhost:8080/api/forms/categorize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      console.log("Form saved:", data);
    } catch (err) {
      console.error("Error saving form:", err);
    }
  };

  //cloze

  const [questions, setQuestions] = useState([]);
  const [options, setOptions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [selectedWord, setSelectedWord] = useState("");
  const [selectedOptions, setSelectedOptions] = useState([]);

  const handleAddQuestion = () => {
    if (currentQuestion.trim()) {
      setQuestions([...questions, currentQuestion]);
      setCurrentQuestion("");
    }
  };

  const handleSelectWord = () => {
    const selection = window.getSelection().toString().trim();
    if (!selection) return alert("Please select a word in the input first.");
    if (!currentQuestion.includes(selection))
      return alert("Word not found in the question.");

    const updatedQuestion = currentQuestion.replace(selection, "_____");
    setCurrentQuestion(updatedQuestion);
    setOptions([...options, selection]);
    setSelectedWord("");
  };

  const handleRemoveQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleRemoveOption = (index) => {
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleOptionCheck = (opt) => {
    setSelectedOptions((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
    );
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    if (result.source.droppableId === result.destination.droppableId) {
      const items =
        result.source.droppableId === "questions"
          ? Array.from(questions)
          : Array.from(options);

      const [moved] = items.splice(result.source.index, 1);
      items.splice(result.destination.index, 0, moved);

      if (result.source.droppableId === "questions") setQuestions(items);
      else setOptions(items);
    }
  };

  // const handleSave = () => {
  //   console.log("Saved Cloze:", { questions, options, selectedOptions });
  // };

  const handleSavecloze = async () => {
  const payload = {
    title: "My Cloze Form", // you can take from input
    questionText: questions[0] || "", // first question text
    clozeText: currentQuestion,
    options: options.map(opt => ({
      text: opt,
      isCorrect: selectedOptions.includes(opt)
    }))
  };

  try {
    const res = await fetch("http://localhost:8080/api/forms/cloze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to save");

    console.log("Saved Cloze:", data);
    alert("Cloze form saved successfully!");
  } catch (error) {
    console.error(error);
    alert(error.message);
  }
};

  //com

  const [inputParagraph, setInputParagraph] = useState("");
  const [mcqList, setMcqList] = useState([
    {
      mcqQuestion: "",
      mcqOptions: ["", "", "", ""],
      mcqSelected: [],
    },
  ]);

  // Handle paragraph change
  const handleParagraphChange = (e) => {
    setInputParagraph(e.target.value);
  };

  // Handle question text change
  const handleQuestionChange = (index, value) => {
    const updatedMcqs = [...mcqList];
    updatedMcqs[index].mcqQuestion = value;
    setMcqList(updatedMcqs);
  };

  // Handle option text change
  const handleOptionChange = (qIndex, optIndex, value) => {
    const updatedMcqs = [...mcqList];
    updatedMcqs[qIndex].mcqOptions[optIndex] = value;
    setMcqList(updatedMcqs);
  };

  // Handle checkbox selection
  const handleCheckboxChange = (qIndex, optIndex) => {
    const updatedMcqs = [...mcqList];
    const selectedOptions = updatedMcqs[qIndex].mcqSelected;
    if (selectedOptions.includes(optIndex)) {
      updatedMcqs[qIndex].mcqSelected = selectedOptions.filter(
        (i) => i !== optIndex
      );
    } else {
      updatedMcqs[qIndex].mcqSelected.push(optIndex);
    }
    setMcqList(updatedMcqs);
  };

  // Add new question
  const addNewMcq = () => {
    setMcqList([
      ...mcqList,
      { mcqQuestion: "", mcqOptions: ["", "", "", ""], mcqSelected: [] },
    ]);
  };

  // // Handle form submission
  // const handleSubmitForm = (e) => {
  //   e.preventDefault();
  //   const payload = {
  //     paragraph: inputParagraph,
  //     questions: mcqList,
  //   };
  //   console.log("MCQ Form Data:", payload);
  //   alert("Form submitted! Check console for output.");
  // };

  // Handle form submission
const handleSubmitComprehension = async (e) => {
  e.preventDefault();

  // Prepare payload for backend
  const payload = {
    paragraph: inputParagraph,
    questions: mcqList.map((mcq) => ({
      questionText: mcq.mcqQuestion,
      options: mcq.mcqOptions.map((opt, index) => ({
        text: opt,
        isCorrect: mcq.mcqSelected.includes(index),
      })),
    })),
  };

  try {
    const res = await fetch("http://localhost:8080/api/forms/comprehension", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to save comprehension form");

    console.log("Saved Comprehension Form:", data);
    alert("Comprehension form saved successfully!");
  } catch (error) {
    console.error("Error saving form:", error);
    alert(error.message);
  }
};

  return (
    <>
      <div className="container mx-auto px-4 py-8 mt-16">
        <div className="p-6 max-w-5xl mx-auto bg-white rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Categorize Form</h2>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-3">Items</h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="Enter item"
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                />
                <button
                  onClick={handleAddItem}
                  className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
                >
                  Add
                </button>
              </div>

              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="items">
                  {(provided) => (
                    <div
                      className="space-y-2"
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                    >
                      {items.map((item, index) => (
                        <Draggable key={item} draggableId={item} index={index}>
                          {(provided) => (
                            <div
                              className="flex items-center justify-between border p-2 rounded-lg bg-gray-50"
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                            >
                              <span>{item}</span>
                              <div className="flex gap-2">
                                <select
                                  className="border p-2 rounded-lg"
                                  value={selectedCategories[item] || ""}
                                  onChange={(e) =>
                                    handleCategorySelect(item, e.target.value)
                                  }
                                >
                                  <option value="">Select category</option>
                                  {categories.map((cat, i) => (
                                    <option key={i} value={cat}>
                                      {cat}
                                    </option>
                                  ))}
                                </select>
                                <button
                                  onClick={() => handleRemoveItem(item)}
                                  className="text-red-500 font-bold"
                                >
                                  <IoMdClose />
                                </button>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </div>

            {/* Right: Categories */}
            <div>
              <h3 className="font-semibold mb-3">Categories</h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="Enter category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                />
                <button
                  onClick={handleAddCategory}
                  className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
                >
                  Add
                </button>
              </div>

              {categories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg"
                    >
                      <span>{cat}</span>
                      <button
                        onClick={() => handleRemoveCategory(cat)}
                        className="text-red-500 font-bold"
                      >
                        <IoMdClose />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => {
              handleSaveForm();
              console.log("Saved:", { items, selectedCategories, categories });
            }}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 my-4"
          >
            Save Form
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 mt-16">
        <div className="p-6 max-w-5xl mx-auto bg-white rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Cloze Form</h2>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={currentQuestion}
              onChange={(e) => setCurrentQuestion(e.target.value)}
              placeholder="Enter question"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            />
            <button
              onClick={handleAddQuestion}
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5"
            >
              Add
            </button>
            <button
              onClick={handleSelectWord}
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5"
            >
              Cloze Word
            </button>
          </div>

          <DragDropContext onDragEnd={onDragEnd}>
            <div className="grid grid-cols-2 gap-8">
              {/* Questions Column */}
              <Droppable droppableId="questions">
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="bg-gray-50 p-4 rounded-lg border"
                  >
                    <h3 className="font-semibold mb-3">Questions</h3>
                    {questions.map((q, index) => (
                      <Draggable
                        key={`q-${index}`}
                        draggableId={`q-${index}`}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="flex justify-between items-center border p-2 rounded-lg bg-white mb-2"
                          >
                            <span>{q}</span>
                            <button
                              onClick={() => handleRemoveQuestion(index)}
                              className="text-red-500 font-bold"
                            >
                              <IoMdClose />
                            </button>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>

              {/* Options Column */}
              <Droppable droppableId="options">
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="bg-gray-50 p-4 rounded-lg border"
                  >
                    <h3 className="font-semibold mb-3">Options</h3>
                    {options.map((opt, index) => (
                      <Draggable
                        key={`opt-${index}`}
                        draggableId={`opt-${index}`}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="flex justify-between items-center border p-2 rounded-lg bg-white mb-2"
                          >
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={selectedOptions.includes(opt)}
                                onChange={() => handleOptionCheck(opt)}
                              />
                              <span>{opt}</span>
                            </div>
                            <button
                              onClick={() => handleRemoveOption(index)}
                              className="text-red-500 font-bold"
                            >
                              <IoMdClose />
                            </button>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          </DragDropContext>

          {/* Save Button */}
          <button
            onClick={handleSavecloze}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 my-4"
          >
            Save Form
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 mt-16">
        <div className="p-6 max-w-5xl mx-auto bg-white rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Comprehension Form</h2>

          {/* Paragraph Input */}
          <textarea
            placeholder="Enter your paragraph here..."
            value={inputParagraph}
            onChange={handleParagraphChange}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-32 p-3 mb-5"
          />

          {/* Questions Form */}
          <form onSubmit={handleSubmitComprehension}>
            {mcqList.map((mcq, qIndex) => (
              <div
                key={qIndex}
                className="bg-gray-50 p-4 rounded-lg border border-gray-300 mb-6"
              >
                <input
                  type="text"
                  placeholder="Enter question"
                  value={mcq.mcqQuestion}
                  onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
                  className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full mb-4 p-2"
                />

                {mcq.mcqOptions.map((opt, optIndex) => (
                  <div key={optIndex} className="flex items-center mb-3">
                    <input
                      type="checkbox"
                      className="mr-3 w-4 h-4"
                      checked={mcq.mcqSelected.includes(optIndex)}
                      onChange={() => handleCheckboxChange(qIndex, optIndex)}
                    />
                    <input
                      type="text"
                      placeholder={`Option ${optIndex + 1}`}
                      value={opt}
                      onChange={(e) =>
                        handleOptionChange(qIndex, optIndex, e.target.value)
                      }
                      className="bg-white flex-1 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2"
                    />
                  </div>
                ))}
              </div>
            ))}

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={addNewMcq}
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5"
              >
                Add New Question
              </button>

              <button
              
                type="submit"
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
export default FromBuilder;
