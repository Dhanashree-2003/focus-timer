import { useEffect, useState } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState([]);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);

    if (seconds > 0) {
      const newSession = {
        id: Date.now(),
        duration: formatTime(seconds),
        completedAt: new Date().toLocaleString(),
      };

      setSessions((prev) => [newSession, ...prev]);
    }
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
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition-all duration-300 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Focus Timer</h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-lg"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Timer Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-10 text-center">
          <h2 className="text-6xl font-bold mb-8">{formatTime(seconds)}</h2>

          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={handleStart}
              disabled={isRunning}
              className="bg-green-500 text-white px-6 py-3 rounded-xl disabled:opacity-50"
            >
              Start
            </button>

            <button
              onClick={handleStop}
              disabled={!isRunning}
              className="bg-red-500 text-white px-6 py-3 rounded-xl disabled:opacity-50"
            >
              Stop
            </button>

            <button
              onClick={handleReset}
              className="bg-blue-500 text-white px-6 py-3 rounded-xl"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Session History */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">Session History</h2>

          {sessions.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">
              No sessions completed yet.
            </p>
          ) : (
            <div className="space-y-4">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow"
                >
                  <p className="font-semibold text-lg">
                    Duration: {session.duration}
                  </p>

                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Completed: {session.completedAt}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
