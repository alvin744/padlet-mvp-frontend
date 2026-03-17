import { useState } from "react";
import api from "../api";

function ResponseCard({ response, onFeedbackSaved }) {
  const [feedback, setFeedback] = useState(response.feedback || "");
  const [message, setMessage] = useState("");

  const handleSaveFeedback = async () => {
    try {
      await api.put(`/responses/${response.id}/feedback`, { feedback });
      setMessage("Feedback saved.");
      onFeedbackSaved();
    } catch (error) {
      console.error(error);
      setMessage("Failed to save feedback.");
    }
  };

  return (
    <div className="card">
      <h3>{response.student_name}</h3>
      <p>{response.content}</p>
      <p className="small-text">Status: {response.status}</p>

      {response.feedback && (
        <div className="feedback-box">
          <strong>Current Feedback:</strong>
          <div>{response.feedback}</div>
        </div>
      )}

      <textarea
        className="feedback-input"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Write feedback here"
      />

      <button className="primary-btn" onClick={handleSaveFeedback}>
        Save Feedback
      </button>

      {message && <div className="message">{message}</div>}
    </div>
  );
}

function ResponseList({ responses, onFeedbackSaved }) {
  if (!responses.length) {
    return <p>No responses yet.</p>;
  }

  return (
    <div className="card-grid">
      {responses.map((response) => (
        <ResponseCard
          key={response.id}
          response={response}
          onFeedbackSaved={onFeedbackSaved}
        />
      ))}
    </div>
  );
}

export default ResponseList;