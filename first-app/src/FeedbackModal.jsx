import React, { Component } from "react";

class FeedbackModal extends Component {
  constructor(props) {
    super(props);

    this.state = {
      rating: 0,
      answers: {
        ui: "",
        performance: "",
        content: "",
      },
      comment: "",
    };

    console.log("constructor → component initialized");
  }

  /* 🔵 Fires when modal opens */
  componentDidMount() {
    console.log("componentDidMount → modal mounted");
  }

  /* 🟡 Fires on every state change */
  componentDidUpdate(prevProps, prevState) {
    if (prevState.rating !== this.state.rating) {
      console.log("componentDidUpdate → rating updated");
    }

    if (prevState.answers !== this.state.answers) {
      console.log("componentDidUpdate → MCQ answer updated");
    }
  }

  /* 🔴 Fires when modal closes */
  componentWillUnmount() {
    console.log("componentWillUnmount → modal destroyed");
  }

  /* ⭐ Star Rating */
  handleStarClick = (value) => {
    this.setState({ rating: value });
  };

  /* ☑ Radio Button Change */
  handleAnswerChange = (questionId, value) => {
    this.setState((prevState) => ({
      answers: {
        ...prevState.answers,
        [questionId]: value,
      },
    }));
  };

  /* 📝 Submit Feedback */
  handleSubmit = () => {
    console.log("Final Feedback Data:", this.state);

    alert("✅ Feedback saved successfully!");
    this.props.onClose();
  };

  /* ⭐ Render Stars */
  renderStars() {
    const { rating } = this.state;

    return (
      <div className="flex justify-center gap-2 mb-6">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => this.handleStarClick(star)}
            className={`text-3xl cursor-pointer ${
              star <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
          >
            ★
          </span>
        ))}
      </div>
    );
  }

  /* 📋 Questions */
  questions = [
    { id: "ui", text: "How do you rate the UI?" },
    { id: "performance", text: "How is the performance?" },
    { id: "content", text: "How useful is the content?" },
  ];

  options = ["Bad", "Good", "Very Good", "Excellent"];

  render() {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
        <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-center mb-4">
            Give Your Feedback
          </h2>

          {/* ⭐ Star Rating */}
          {this.renderStars()}

          {/* 📋 MCQ Questions */}
          <div className="mb-6">
            {this.questions.map((q) => (
              <div key={q.id} className="mb-4">
                <p className="font-medium mb-2">{q.text}</p>

                <div className="flex flex-wrap gap-4">
                  {this.options.map((opt) => (
                    <label
                      key={opt}
                      className="flex items-center gap-1 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={opt}
                        checked={this.state.answers[q.id] === opt}
                        onChange={() =>
                          this.handleAnswerChange(q.id, opt)
                        }
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 📝 Optional Comment */}
          <textarea
            placeholder="Additional comments (optional)"
            className="w-full border rounded-lg p-2 mb-4"
            rows={3}
            onChange={(e) =>
              this.setState({ comment: e.target.value })
            }
          />

          {/* 🔘 Actions */}
          <div className="flex justify-between">
            <button
              onClick={this.props.onClose}
              className="px-4 py-2 bg-gray-300 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={this.handleSubmit}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default FeedbackModal;
