import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [timeLimit, setTimeLimit] = useState(5);
  const [category, setCategory] = useState('');
  const [questions, setQuestions] = useState([
    { questionText: '', options: ['', '', '', ''], correctAnswer: '' }
  ]);

  const handleAddQuestion = () => {
    setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctAnswer: '' }]);
  };

  const handleRemoveQuestion = (indexToRemove) => {
    setQuestions(questions.filter((_, index) => index !== indexToRemove));
  };

  const handleQuestionChange = (index, field, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[index][field] = value;
    setQuestions(updatedQuestions);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].options[optIndex] = value;
    setQuestions(updatedQuestions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newQuiz = { title, timeLimit, category, questions };
      await axios.post('http://localhost:5000/api/quizzes', newQuiz);
      alert('Quiz created successfully!');
      navigate('/');
    } catch (error) {
      console.error("Error creating quiz:", error);
      alert('Failed to create quiz. Check console for details.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-24 mt-8">
      
      <div className="bg-slate-800/40 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-white/10">
        
        <div className="mb-8 border-b border-white/10 pb-6">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight">
            Create New Quiz
          </h1>
          <p className="text-slate-400 mt-2 font-medium">Design your assessment and publish it to the dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Quiz Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Advanced JavaScript Concepts" 
                required
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Time Limit (Minutes)</label>
              <input 
                type="number" 
                value={timeLimit}
                onChange={(e) => setTimeLimit(e.target.value)}
                min="1"
                required
                className="w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-300 mb-2">Category (Optional)</label>
            <input 
              type="text" 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g., Programming, History, Math" 
              className="w-full"
            />
          </div>

          <div className="pt-6 border-t border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">Questions</h2>
            
            <div className="space-y-6">
              {questions.map((q, qIndex) => (
                <div key={qIndex} className="bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-white/5 relative group hover:border-white/10 transition-colors">
                  
                  {questions.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => handleRemoveQuestion(qIndex)}
                      className="absolute top-4 right-4 text-slate-500 hover:text-red-400 transition-colors font-bold text-sm bg-slate-800 hover:bg-red-500/10 px-3 py-1 rounded-lg"
                    >
                      Remove
                    </button>
                  )}

                  <h3 className="text-indigo-400 font-bold mb-4">Question {qIndex + 1}</h3>
                  
                  <input 
                    type="text" 
                    placeholder="What is..." 
                    value={q.questionText}
                    onChange={(e) => handleQuestionChange(qIndex, 'questionText', e.target.value)}
                    required
                    className="w-full mb-6 text-lg"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {q.options.map((opt, optIndex) => (
                      <div key={optIndex}>
                        <label className="block text-xs font-bold text-slate-400 mb-1">Option {optIndex + 1}</label>
                        <input 
                          type="text" 
                          placeholder={`Option ${optIndex + 1}`}
                          value={opt}
                          onChange={(e) => handleOptionChange(qIndex, optIndex, e.target.value)}
                          required
                          className="w-full"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-emerald-400 mb-1">Correct Answer (Must match one option exactly)</label>
                    <input 
                      type="text" 
                      placeholder="Paste the correct option here"
                      value={q.correctAnswer}
                      onChange={(e) => handleQuestionChange(qIndex, 'correctAnswer', e.target.value)}
                      required
                      className="w-full border-emerald-500/30 focus:border-emerald-400 focus:ring-emerald-400/20"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button 
              type="button" 
              onClick={handleAddQuestion}
              className="w-full mt-6 py-4 border-2 border-dashed border-slate-600 rounded-2xl text-slate-400 font-bold hover:border-indigo-500 hover:text-indigo-400 hover:bg-indigo-500/5 transition-all flex justify-center items-center gap-2"
            >
              <span className="text-xl">+</span> Add Another Question
            </button>

          </div>

          <button 
            type="submit" 
            className="w-full mt-8 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white font-extrabold py-4 rounded-2xl shadow-lg hover:shadow-cyan-500/30 transition-all active:scale-[0.98] text-lg tracking-wide"
          >
            Publish Quiz to Dashboard
          </button>

        </form>
      </div>
    </div>
  );
}