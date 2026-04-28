import { useState, useEffect } from 'react';
import axios from 'axios';
import { auth } from '../firebase';

export default function Profile() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;

  useEffect(() => {
    const fetchResults = async () => {
      if (user) {
        try {
          // Fetch results from your newly updated backend route!
          const res = await axios.get(`http://localhost:5000/api/results/${user.uid}`);
          setResults(res.data);
        } catch (error) {
          console.error("Error fetching results:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchResults();
  }, [user]);

  if (loading) return <div className="text-center mt-20 text-xl font-medium text-slate-400">Loading your profile...</div>;

  return (
    <div className="max-w-4xl mx-auto pb-20 mt-8">
      
      {/* 1. THE PROFILE HEADER CARD */}
      <div className="bg-slate-800/40 backdrop-blur-md p-10 rounded-2xl shadow-2xl border border-white/10 text-center mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-3 tracking-tight drop-shadow-md">My Profile</h1>
        <p className="text-slate-400 font-medium text-lg">
          Logged in as: <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 font-bold">{user?.email || "Guest"}</span>
        </p>
      </div>

      {/* 2. QUIZ HISTORY SECTION */}
      <div>
        {/* Fixed the dark text issue here by changing to text-white */}
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">Quiz History</h2>

        {results.length === 0 ? (
          <div className="text-center p-12 bg-slate-800/40 rounded-2xl border border-dashed border-slate-600 text-slate-400">
            You haven't taken any quizzes yet. Head to the Home page to get started!
          </div>
        ) : (
          <div className="space-y-5">
            {results.map((result) => (
              
              /* 3. THE HISTORY RESULT CARDS */
              <div 
                key={result._id} 
                className="bg-slate-800/40 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/5 hover:border-indigo-500/30 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {result.quizTitle}
                  </h3>
                  <p className="text-sm text-slate-400">
                    Taken on: {new Date(result.dateCompleted).toLocaleString()}
                  </p>
                </div>
                
                {/* Score Display */}
                <div className="text-right">
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 drop-shadow-sm">
                    {result.score} <span className="text-slate-500 text-xl font-bold">/ {result.total}</span>
                  </div>
                  <div className="text-sm font-medium text-slate-400 mt-1">
                    Score: {Math.round((result.score / result.total) * 100)}%
                  </div>
                </div>
              </div>
              
            ))}
          </div>
        )}
      </div>
      
    </div>
  );
}