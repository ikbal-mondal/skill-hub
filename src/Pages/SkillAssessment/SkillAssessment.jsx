import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quizData = [
  {
    id: 1,
    question: "Which React hook is used to manage component lifecycle?",
    options: ["useEffect", "useState", "useMemo", "useCallback"],
    answer: "useEffect",
  },
  {
    id: 2,
    question: "Which of the following best describes Tailwind CSS?",
    options: [
      "Component library for React",
      "Utility-first CSS framework",
      "Theme manager",
      "UI animation library",
    ],
    answer: "Utility-first CSS framework",
  },
  {
    id: 3,
    question: "What is JSX in React?",
    options: [
      "A JavaScript syntax extension",
      "A CSS preprocessor",
      "A React plugin",
      "A JSON-based format",
    ],
    answer: "A JavaScript syntax extension",
  },
  {
    id: 4,
    question: "What does the command `npm run build` do in React?",
    options: [
      "Starts development server",
      "Installs dependencies",
      "Builds optimized production files",
      "Cleans the cache",
    ],
    answer: "Builds optimized production files",
  },
  {
    id: 5,
    question: "Which tag is used to include JavaScript in HTML?",
    options: ["<js>", "<script>", "<javascript>", "<link>"],
    answer: "<script>",
  },
];

export default function SkillAssessment() {
  const [stage, setStage] = useState("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(90);
  const [quizStarted, setQuizStarted] = useState(false);

  useEffect(() => {
    if (stage === "quiz" && quizStarted && timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else if (timer === 0) {
      handleNext();
    }
  }, [stage, timer, quizStarted]);

  const handleStart = () => {
    setStage("quiz");
    setQuizStarted(true);
  };

  const handleNext = () => {
    if (selected === quizData[currentQ].answer) setScore(score + 1);
    setSelected("");
    if (currentQ + 1 < quizData.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setStage("result");
    }
  };

  const handleRestart = () => {
    setStage("intro");
    setCurrentQ(0);
    setSelected("");
    setScore(0);
    setTimer(90);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col items-center py-12 px-4">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-blue-700 mb-2">
          Skill Assessment
        </h1>
        <p className="text-gray-600 max-w-xl">
          Test your knowledge through interactive quizzes and earn an official
          SkillHub certificate!
        </p>
      </div>

      <div className="w-full max-w-3xl bg-white shadow-2xl rounded-2xl p-8 transition-all duration-300">
        <AnimatePresence mode="wait">
          {stage === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                React & Tailwind Skill Check
              </h2>
              <p className="text-gray-600 mb-6">
                Take this 5-question assessment to verify your understanding of
                React and Tailwind CSS. You’ll have 90 seconds to finish. Pass
                to earn your SkillHub Certificate!
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <p className="text-blue-700 font-semibold">🧠 Level</p>
                  <p className="text-gray-700">Intermediate</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <p className="text-green-700 font-semibold">⏱ Duration</p>
                  <p className="text-gray-700">1.5 min</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4 text-center">
                  <p className="text-yellow-700 font-semibold">
                    🏆 Certificate
                  </p>
                  <p className="text-gray-700">Digital Download</p>
                </div>
              </div>

              <button
                onClick={handleStart}
                className="bg-blue-600 text-white w-full py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
              >
                Start Assessment
              </button>
            </motion.div>
          )}

          {stage === "quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
            >
              <div className="flex justify-between items-center mb-4">
                <p className="text-gray-700 font-medium">
                  Question {currentQ + 1} / {quizData.length}
                </p>
                <p className="text-blue-600 font-semibold">⏱ {timer}s</p>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
                <div
                  className="h-2 bg-blue-600 rounded-full transition-all duration-500"
                  style={{
                    width: `${((currentQ + 1) / quizData.length) * 100}%`,
                  }}
                ></div>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                {quizData[currentQ].question}
              </h3>

              <div className="grid gap-3 mb-8">
                {quizData[currentQ].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelected(opt)}
                    className={`border rounded-lg py-3 px-4 text-left font-medium transition 
                      ${
                        selected === opt
                          ? "bg-blue-600 text-white border-blue-600"
                          : "hover:bg-blue-50 border-gray-300"
                      }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <button
                onClick={handleNext}
                disabled={!selected}
                className={`w-full py-3 text-white font-semibold rounded-lg transition 
                  ${
                    selected
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
              >
                {currentQ + 1 === quizData.length ? "Finish" : "Next"}
              </button>
            </motion.div>
          )}

          {stage === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="text-center"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                🎉 Assessment Completed!
              </h2>
              <p className="text-lg mb-4">
                Your score:{" "}
                <span className="font-bold text-blue-700">
                  {score} / {quizData.length}
                </span>
              </p>

              {score >= 3 ? (
                <div className="bg-gradient-to-r from-blue-100 to-green-100 p-6 rounded-xl shadow-lg my-6">
                  <h3 className="text-2xl font-bold text-blue-800 mb-2">
                    SkillHub Certificate of Achievement
                  </h3>
                  <p className="text-gray-700 mb-1">This certifies that</p>
                  <h4 className="text-xl font-semibold text-gray-900 mb-1">
                    [Your Name Here]
                  </h4>
                  <p className="text-gray-700 mb-2">
                    has successfully completed the React & Tailwind Skill
                    Assessment
                  </p>
                  <p className="text-gray-500 text-sm">
                    Awarded on {new Date().toDateString()}
                  </p>
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/4/4f/Certificate_icon.svg"
                    alt="Certificate"
                    className="mx-auto mt-4 w-20 opacity-80"
                  />
                </div>
              ) : (
                <p className="text-gray-600 mt-4">
                  You didn’t pass this time. Try again to earn your certificate!
                </p>
              )}

              <button
                onClick={handleRestart}
                className="mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold"
              >
                Retake Assessment
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
