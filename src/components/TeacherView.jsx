import { useEffect, useState } from "react";
import api from "../api";
import CreatePromptForm from "./CreatePromptForm";
import PromptList from "./PromptList";
import ResponseList from "./ResponseList";

function TeacherView() {
  const [prompts, setPrompts] = useState([]);
  const [selectedPromptId, setSelectedPromptId] = useState(null);
  const [responses, setResponses] = useState([]);

  const fetchPrompts = async () => {
    try {
      const res = await api.get("/prompts");
      setPrompts(res.data);
    } catch (error) {
      console.error("Failed to fetch prompts:", error);
    }
  };

  const fetchResponses = async (promptId) => {
    try {
      const res = await api.get(`/prompts/${promptId}/responses`);
      setResponses(res.data);
    } catch (error) {
      console.error("Failed to fetch responses:", error);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  const handleSelectPrompt = (promptId) => {
    setSelectedPromptId(promptId);
    fetchResponses(promptId);
  };

  const handlePromptCreated = () => {
    fetchPrompts();
  };

  const handleFeedbackSaved = () => {
    if (selectedPromptId) {
      fetchResponses(selectedPromptId);
    }
  };

  return (
    <div>
      <section className="section">
        <CreatePromptForm onPromptCreated={handlePromptCreated} />
      </section>

      <section className="section">
        <h2>All Prompts</h2>
        <PromptList
          prompts={prompts}
          selectedPromptId={selectedPromptId}
          onSelectPrompt={handleSelectPrompt}
        />
      </section>

      <section className="section">
        <h2>Responses</h2>
        {selectedPromptId ? (
          <ResponseList responses={responses} onFeedbackSaved={handleFeedbackSaved} />
        ) : (
          <p>Select a prompt to view responses.</p>
        )}
      </section>
    </div>
  );
}

export default TeacherView;