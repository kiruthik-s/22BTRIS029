import React from "react";
import { Log } from "./logging-middleware/log.js";

function LoggerButton() {
  const handleClick = async () => {
    await Log("frontend", "debug", "component", "Button clicked");
    alert("Logged a debug event!");
  };

  return <button onClick={handleClick}>Click to Log Debug</button>;
}

export default LoggerButton;