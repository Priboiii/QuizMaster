import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { auth } from '../firebase'; // <-- ADD THIS IMPORT

export default function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/quizzes/${id}`);
        setQuiz(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching quiz:", error);
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  const handleOptionSelect = (option) => {
    setAnswers({ ...answers, [currentQuestion]: option });
  };

  const handleSubmit = async () => {
    try {
      // 1. Calculate the final score
      let calculatedScore = 0;
      quiz.questions.forEach((question, index) => {
        // This assumes your database has a 'correctAnswer' field for each question
        // It checks if the user's answer matches the correct one
        if (answers[index] === question.correctAnswer) {
          calculatedScore += 1;
        }
      });

      // 2. Get the currently logged-in user's identity from Firebase
      const currentUser = auth.currentUser;
      if (!currentUser) {
        alert("You must be logged in to submit a quiz!");
        return;
      }

      // 3. Package the data and send it to your Express backend
      const resultData = {
        userId: currentUser.uid,        // Links the score to this exact user
        userEmail: currentUser.email,   // Optional: Good for admin dashboards
        quizId: quiz._id,
        quizTitle: quiz.title,
        score: calculatedScore,
        totalQuestions: quiz.questions.length,
        dateCompleted: new Date().toISOString()
      };

      // Change this URL if your backend route is named something different!
      await axios.post('http://localhost:5000/api/results', resultData);

      // 4. Send them back to their profile so they can see their new score!
      navigate('/profile'); 
      
    } catch (error) {
      console.error("Error saving quiz result:", error);
      alert("There was an error saving your score. Please check your backend connection.");
    }
  };

  if (loading) return <div className="text-center mt-20 text-xl font-medium text-slate-400">Loading your quiz...</div>;
  if (!quiz) return <div className="text-center mt-20 text-xl text-red-400">Quiz not found!</div>;

  const question = quiz.questions[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto pb-20 mt-8">
      
      {/* Quiz Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight drop-shadow-md">{quiz.title}</h1>
        <div className="w-full bg-slate-800 rounded-full h-2.5 mt-6 mb-2 border border-white/5">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-2.5 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(56,189,248,0.5)]" 
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          ></div>
        </div>
        <p className="text-sm text-slate-400 font-medium">Question {currentQuestion + 1} of {quiz.questions.length}</p>
      </div>

      {/* The Question Card (Midnight Glass Theme) */}
      <div className="bg-slate-800/40 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-white/10">
        <h2 className="text-2xl font-semibold text-white mb-8 leading-relaxed">
          {question.questionText}
        </h2>

        {/* Options / Textboxes */}
        <div className="space-y-4">
          {question.options ? (
            question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(option)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 font-medium ${
                  answers[currentQuestion] === option 
                    ? 'bg-indigo-500/20 border-indigo-400 text-indigo-100 shadow-[0_0_15px_-3px_rgba(99,102,241,0.3)]' 
                    : 'bg-slate-900/50 border-white/5 text-slate-300 hover:bg-slate-800 hover:border-white/20'
                }`}
              >
                <span className="inline-block w-6 text-indigo-400 font-bold mr-2">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            ))
          ) : (
            /* If your quiz uses text inputs instead of multiple choice */
            <input 
              type="text"
              placeholder="Type your answer here..."
              value={answers[currentQuestion] || ""}
              onChange={(e) => handleOptionSelect(e.target.value)}
              className="w-full bg-slate-900/50 border border-white/10 text-white rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder-slate-500"
            />
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => setCurrentQuestion(curr => curr - 1)}
          disabled={currentQuestion === 0}
          className="px-6 py-3 rounded-xl font-bold text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 border border-white/5 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        {currentQuestion === quiz.questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            className="px-8 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 shadow-lg hover:shadow-emerald-500/30 transition-all active:scale-95"
          >
            Submit Quiz
          </button>
        ) : (
          <button
            onClick={() => setCurrentQuestion(curr => curr + 1)}
            disabled={!answers[currentQuestion]}
            className="px-8 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 shadow-lg hover:shadow-cyan-500/30 transition-all active:scale-95 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
          >
            Next
          </button>
        )}
      </div>

    </div>
  );
}