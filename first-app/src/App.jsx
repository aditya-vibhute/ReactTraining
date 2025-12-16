import { useState } from "react";
import FeedbackModalClass from "./FeedbackModal";
import FeedbackModalFunctional from "./FeedbackModalFunctional";

export default function App() {
  const [showClassModal, setShowClassModal] = useState(false);
  const [showFuncModal, setShowFuncModal] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-6">
          Feedback Demo
        </h1>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setShowClassModal(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg"
          >
            Class Component
          </button>

          <button
            onClick={() => setShowFuncModal(true)}
            className="px-6 py-2 bg-green-600 text-white rounded-lg"
          >
            Functional Component
          </button>
        </div>
      </div>

      {showClassModal && (
        <FeedbackModalClass
          onClose={() => setShowClassModal(false)}
        />
      )}

      {showFuncModal && (
        <FeedbackModalFunctional
          onClose={() => setShowFuncModal(false)}
        />
      )}
    </div>
  );
}
