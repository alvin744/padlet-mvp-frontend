function RoleSwitcher({ role, setRole }) {
  return (
    <div className="role-switcher">
      <button
        className={role === "teacher" ? "active" : ""}
        onClick={() => setRole("teacher")}
      >
        Facilitator
      </button>
      <button
        className={role === "student" ? "active" : ""}
        onClick={() => setRole("student")}
      >
        Participant
      </button>
    </div>
  );
}

export default RoleSwitcher;