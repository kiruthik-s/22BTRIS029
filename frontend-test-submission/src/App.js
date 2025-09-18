import React from "react";
import LoggerButton from "./components/LoggerButton";
import { Log } from "./logging-middleware/log.js";

function App() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    await Log("frontend", "info", "component", "Form submitted successfully");
    alert("Form Submitted!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Frontend Test</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter name" />
        <button type="submit">Submit</button>
      </form>
      <LoggerButton />
    </div>
  );
}

export default App;