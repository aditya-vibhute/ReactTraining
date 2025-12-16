import { useEffect, useState } from "react";

export default function FeedbackModalFunctional({ onClose }) {
  const [rating, setRating] = useState(0);
  const [answers, setAnswers] = useState({
    ui: "",
    performance: "",
    content: "",
  });
  const [comment, setComment] = useState("");

  useEffect(() => {
    console.log("Functional → mounted");

    return () => {
      console.log("Functional → unmounted");
    };
  }, []);

  useEffect(() => {
    console.log("Functional → updated");
  }, [rating, answers, comment]);

  const handleSubmit = () => {
    console.log("Functional Feedback:", {
      rating,
      answers,
      comment,
    });
    alert("✅ Feedback saved (Functional Component)");
    onClose();
  };

  const questions = [
    { id: "ui", text: "UI Quality?" },
    { id: "performance", text: "Performance?" },
    { id: "content", text: "Content usefulness?" },
  ];

  const options = ["Bad", "Good", "Very Good", "Excellent"];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white w-full max-w-md p-6 rounded-xl">
        <h2 className="text-xl font-bold text-center mb-4">
          Functional Component Feedback
        </h2>

        {/* Stars */}
        <div className="flex justify-center gap-2 mb-4">
          {[1,2,3,4,5].map((s) => (
            <span
              key={s}
              onClick={() => setRating(s)}
              className={`text-3xl cursor-pointer ${
                s <= rating
                  ? "text-yellow-400"
                  : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
        </div>

        {/* MCQs */}
        {questions.map((q) => (
          <div key={q.id} className="mb-3">
            <p className="font-medium mb-1">{q.text}</p>
            <div className="flex gap-3">
              {options.map((opt) => (
                <label key={opt} className="flex items-center gap-1">
                  <input
                    type="radio"
                    name={q.id}
                    onChange={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: opt,
                      }))
                    }
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        ))}

        <textarea
          className="w-full border rounded p-2 mt-3"
          placeholder="Optional comment"
          onChange={(e) => setComment(e.target.value)}
        />

        <div className="flex justify-between mt-4">
          <button
            onClick={onClose}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
