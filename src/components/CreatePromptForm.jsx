import { useState } from "react";
import api from "../api";

function CreatePromptForm({ onPromptCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/prompts", {
        title,
        description,
        due_date: dueDate,
        created_by: 1,
      });

      setTitle("");
      setDescription("");
      setDueDate("");
      setMessage("Prompt created successfully.");
      onPromptCreated();
    } catch (error) {
      console.error(error);
      setMessage("Failed to create prompt.");
    }
  };

  return (
    <div className="form-card">
      <h2>Create Prompt</h2>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter prompt title"
          required
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter prompt description"
        />

        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button className="primary-btn" type="submit">
          Create Prompt
        </button>
      </form>

      {message && <div className="message">{message}</div>}
    </div>
  );
}

export default CreatePromptForm;