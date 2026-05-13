import { useEffect, useState } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  const formatTime = (totalSeconds) => {
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");

    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
      2,
      "0",
    );

    const secs = String(totalSeconds % 60).padStart(2, "0");

    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center w-[400px]">
        <h1 className="text-3xl font-bold mb-6">Focus Timer</h1>

        <h2 className="text-6xl font-bold mb-8">{formatTime(seconds)}</h2>

        <div className="flex justify-center gap-4">
          <button
            onClick={handleStart}
            disabled={isRunning}
            className="bg-green-500 text-white px-5 py-2 rounded-lg disabled:opacity-50"
          >
            Start
          </button>

          <button
            onClick={handleStop}
            disabled={!isRunning}
            className="bg-red-500 text-white px-5 py-2 rounded-lg disabled:opacity-50"
          >
            Stop
          </button>

          <button
            onClick={handleReset}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
