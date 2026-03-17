import { useEffect, useState } from "react";
import api from "../api";
import SubmitResponseForm from "./SubmitResponseForm";

function StudentView() {
  const [prompts, setPrompts] = useState([]);
  const [selectedPromptId, setSelectedPromptId] = useState(null);

  const fetchPrompts = async () => {
    try {
      const res = await api.get("/prompts");
      setPrompts(res.data);
    } catch (error) {
      console.error("Failed to fetch prompts:", error);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  return (
    <div>
      <section className="section">
        <h2>Available Prompts</h2>
        <div className="card-grid">
          {prompts.map((prompt) => (
            <div className="card" key={prompt.id}>
              <h3>{prompt.title}</h3>
              <p>{prompt.description || "No description provided."}</p>
              <p className="small-text">Due: {prompt.due_date || "No due date"}</p>
              <button
                className={selectedPromptId === prompt.id ? "secondary-btn" : "primary-btn"}
                onClick={() => setSelectedPromptId(prompt.id)}
              >
                {selectedPromptId === prompt.id ? "Selected" : "Contribute"}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        {selectedPromptId ? (
          <SubmitResponseForm promptId={selectedPromptId} onSubmitted={fetchPrompts} />
        ) : (
          <p>Select a prompt to submit your response.</p>
        )}
      </section>
    </div>
  );
}

export default StudentView;