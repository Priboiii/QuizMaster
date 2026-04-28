import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const ADMIN_EMAILS = [
    "admin@quiz.com",
    "teacher@quiz.com",
    "guide@quiz.com"
  ];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe(); 
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/60 backdrop-blur-xl border-b border-white/10 shadow-2xl p-4 text-slate-200">
      <div className="container mx-auto flex justify-between items-center">
        {/* Neon glowing logo text */}
        <Link to="/" className="text-2xl font-bold tracking-wide bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
          QuizMaster
        </Link>
        
        <div className="space-x-6 flex items-center">
          <Link to="/" className="hover:text-indigo-400 font-medium transition-colors">Home</Link>
          
          {user && ADMIN_EMAILS.includes(user.email) && (
            <Link to="/admin" className="hover:text-indigo-400 font-medium transition-colors">Admin</Link>
          )}
          
          {user ? (
            <div className="flex items-center space-x-4 ml-4 border-l pl-4 border-white/20">
              <Link to="/profile" className="text-sm font-bold text-slate-300 hover:text-indigo-400 transition-colors">Profile</Link>
              <button 
                onClick={handleLogout}
                className="bg-white/5 hover:bg-red-500/20 text-slate-300 hover:text-red-400 px-4 py-2 rounded-xl text-sm font-bold transition-all border border-transparent hover:border-red-500/30"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg hover:shadow-cyan-500/25 ml-4"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}