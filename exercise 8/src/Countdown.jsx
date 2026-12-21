import { useState, useEffect } from "react";

const Countdown = () => {
  const [inputSeconds, setInputSeconds] = useState(30);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) {
      setIsRunning(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const handleInputChange = (e) => {
    const value = Number(e.target.value);
    setInputSeconds(value);
    setTimeLeft(value);
    setIsRunning(false);
  };

  const handleStart = () => {
    if (timeLeft > 0) setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(inputSeconds);
  };

  return (
    <div>
      <h2>Countdown Timer</h2>

      <input
        type="number"
        value={inputSeconds}
        onChange={handleInputChange}
        min="1"
      />

      <h3>Remaining Time: {timeLeft}</h3>

      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

export default Countdown;
