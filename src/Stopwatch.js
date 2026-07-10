import React, { useState, useEffect } from "react";
import "./Stopwatch.css";

const Stopwatch = () => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className="container">
    <div className="stopwatch">

      <div className="time">
        <div className="box">
          <h1>{String(hrs).padStart(2, "0")}</h1>
          <p>HOURS</p>
        </div>

        <div className="box">
          <h1>{String(mins).padStart(2, "0")}</h1>
          <p>MINUTES</p>
        </div>

        <div className="box">
          <h1>{String(secs).padStart(2, "0")}</h1>
          <p>SECONDS</p>
        </div>
      </div>

      <div className="buttons">
        <button onClick={() => setRunning(true)}>Start</button>

        <button onClick={() => setRunning(false)}>Pause</button>

        <button
          onClick={() => {
            setRunning(false);
            setSeconds(0);
          }}
        >
          Reset
        </button>
      </div>

      <h2 className="status">
        {running ? "Running" : "Paused"}
      </h2>

    </div>
  </div>
  )}

export default Stopwatch;