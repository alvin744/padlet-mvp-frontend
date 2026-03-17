import { useState } from "react";
import api from "../api";

function SubmitResponseForm({ promptId, onSubmitted }) {
  const [studentId, setStudentId] = useState("2");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/responses", {
        prompt_id: promptId,
        student_id: Number(studentId),
        content,
      });

      setContent("");
      setMessage("Response submitted successfully.");
      onSubmitted();
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit response.");
    }
  };

  return (
    <div className="form-card">
      <h3>Submit Response</h3>
      <form onSubmit={handleSubmit}>
        <label>Select Student</label>
        <select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
          <option value="2">Alicia</option>
          <option value="3">Ben</option>
        </select>

        <label>Your Response</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your response"
          required
        />

        <button className="primary-btn" type="submit">
          Submit Response
        </button>
      </form>

      {message && <div className="message">{message}</div>}
    </div>
  );
}

export default SubmitResponseForm;