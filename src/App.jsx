import { useState } from "react";
import RoleSwitcher from "./components/RoleSwitcher";
import TeacherView from "./components/TeacherView.jsx";
import StudentView from "./components/StudentView";

function App() {
  const [role, setRole] = useState("teacher");

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Padlet MVP</h1>
        <p>A lightweight collaboration workflow</p>
      </header>

      <RoleSwitcher role={role} setRole={setRole} />

      {role === "teacher" ? <TeacherView /> : <StudentView />}
    </div>
  );
}

export default App;