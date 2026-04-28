import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';

export default function Home() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const ADMIN_EMAILS = ["admin@quiz.com", "teacher@quiz.com", "guide@quiz.com"];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    const fetchQuizzes = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/quizzes');
        setQuizzes(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching quizzes:", error);
        setLoading(false);
      }
    };
    fetchQuizzes();
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this quiz permanently?")) {
      try {
        await axios.delete(`http://localhost:5000/api/quizzes/${id}`);
        setQuizzes(quizzes.filter((quiz) => quiz._id !== id));
      } catch (error) {
        console.error("Delete failed:", error);
        alert("Failed to delete quiz.");
      }
    }
  };

  if (loading) return <div className="text-center mt-20 text-xl font-medium text-slate-400">Loading Quizzes...</div>;

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="text-center mb-12 mt-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-lg">
          Available Assessments
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Choose a challenge and test your skills. Good luck!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {quizzes.map((quiz) => (
          <div key={quiz._id} className="group bg-slate-800/40 backdrop-blur-sm p-6 rounded-2xl shadow-xl hover:-translate-y-1 transition-all duration-300 border border-white/5 hover:border-indigo-500/50 flex flex-col justify-between">
            
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {quiz.category || "General"}
                </span>
                <span className="text-slate-400 text-sm font-medium flex items-center">
                  ⏱ {quiz.timeLimit || 10} Mins
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {quiz.title}
              </h2>
              <p className="text-slate-400 mb-6">
                {quiz.questions?.length || 0} Questions
              </p>
            </div>

            <div className="space-y-3">
              <Link 
                to={`/quiz/${quiz._id}`} 
                className="text-center block w-full bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-cyan-500/30 transition-all font-bold"
              >
                Start Quiz
              </Link>

              {user && ADMIN_EMAILS.includes(user.email) && (
                <div className="flex gap-2 pt-2 border-t border-white/5 mt-2">
                  <Link 
                    to={`/edit-quiz/${quiz._id}`} 
                    className="flex-1 text-center bg-slate-700/50 hover:bg-slate-600 text-slate-200 py-2 rounded-lg text-xs font-bold border border-white/5 transition-all"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(quiz._id)}
                    className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 py-2 rounded-lg text-xs font-bold border border-red-500/20 transition-all"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
            
          </div>
        ))}
      </div>
      
      {quizzes.length === 0 && (
        <div className="text-center p-12 bg-slate-800/40 rounded-2xl border border-dashed border-slate-600 text-slate-400">
          No quizzes available. Check back later!
        </div>
      )}
    </div>
  );
}