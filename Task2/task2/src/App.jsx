import React from "react";
import StudentList from "./StudentList";

function App() {
  const studentNames = ["Yogitha", "nicky", "siri", "ramesh"];

  return (
    <div>
      <h3>Welcome to the College Portal</h3>
      <StudentList students={studentNames} />
    </div>
  );
}

export default App;
