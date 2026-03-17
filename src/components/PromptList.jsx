function PromptList({ prompts, onSelectPrompt, selectedPromptId }) {
  return (
    <div className="card-grid">
      {prompts.map((prompt) => (
        <div className="card" key={prompt.id}>
          <h3>{prompt.title}</h3>
          <p>{prompt.description || "No description provided."}</p>
          <p className="small-text">Due: {prompt.due_date || "No due date"}</p>
          <p className="small-text">By: {prompt.teacher_name}</p>
          <button
            className={selectedPromptId === prompt.id ? "secondary-btn" : "primary-btn"}
            onClick={() => onSelectPrompt(prompt.id)}
          >
            {selectedPromptId === prompt.id ? "Selected" : "Open"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default PromptList;