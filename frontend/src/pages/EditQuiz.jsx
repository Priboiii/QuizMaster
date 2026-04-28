import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function EditQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [timeLimit, setTimeLimit] = useState(5);
  const [category, setCategory] = useState('');
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(''); 

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/quizzes/${id}`);
        setTitle(res.data.title);
        setTimeLimit(res.data.timeLimit);
        setCategory(res.data.category || '');
        setQuestions(res.data.questions);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching quiz", err);
        setError("Failed to load quiz data. Please check your backend.");
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/quizzes/${id}`, { 
        title, 
        timeLimit, 
        category, 
        questions 
      });
      alert("Quiz updated successfully!");
      navigate('/'); 
    } catch (err) {
      console.error("Update failed:", err); 
      setError("Update failed. Make sure all fields are filled correctly.");
    }
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  if (loading) return <div className="text-center mt-20 text-slate-400">Loading Quiz Data...</div>;

  return (
    <div className="max-w-4xl mx-auto pb-20 mt-8">
      <div className="bg-slate-800/40 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-2xl">
        <h1 className="text-3xl font-bold text-white mb-8">Edit Quiz</h1>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl mb-6 font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              className="w-full" 
              placeholder="Quiz Title"
            />
            <input 
              type="number" 
              value={timeLimit} 
              onChange={(e) => setTimeLimit(e.target.value)} 
              className="w-full"
            />
          </div>

          {questions.map((q, qIndex) => (
            <div key={qIndex} className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 mb-6">
              <label className="block text-indigo-400 font-bold mb-2">Question {qIndex + 1}</label>
              <input 
                type="text" 
                value={q.questionText} 
                onChange={(e) => handleQuestionChange(qIndex, 'questionText', e.target.value)}
                className="w-full mb-4"
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.options.map((opt, optIndex) => (
                  <input 
                    key={optIndex}
                    type="text" 
                    value={opt}
                    onChange={(e) => handleOptionChange(qIndex, optIndex, e.target.value)}
                    className="w-full"
                    placeholder={`Option ${optIndex + 1}`}
                  />
                ))}
              </div>
            </div>
          ))}

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 py-4 rounded-2xl font-bold text-white shadow-lg shadow-emerald-500/20 transition-all"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}