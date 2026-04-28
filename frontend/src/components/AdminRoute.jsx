import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';

export default function AdminRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  // 1. The Allowed List: Add your admin emails here!
  const ADMIN_EMAILS = [
    "admin@quiz.com",
    "teacher@quiz.com",
    "guide@quiz.com" 
  ];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className="text-center mt-20 text-2xl font-semibold text-gray-600">Verifying Admin Credentials...</div>;
  }

  // 2. Security Check: If NOT logged in, OR their email is NOT inside the array, kick them out!
  if (!user || !ADMIN_EMAILS.includes(user.email)) {
    return <Navigate to="/" replace />;
  }

  // 3. If they are on the list, let them through to the Admin page!
  return children;
}