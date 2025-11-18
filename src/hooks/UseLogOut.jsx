import { useState } from 'react';
import { getAuth , signOut } from 'firebase/auth';
import app from "../firebase/index"
export default function UseLogOut() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const auth = getAuth(app);

  const LogOut = async (email, password) => {
    try {
      setLoading(true);
      setError('');
      const res = await signOut(auth, email, password);
      setLoading(false);
      return res.user;
    } catch (e) {
      setLoading(false);
      console.error("Firebase Error:", e.code, e.message); // helpful debug
      setError(e.message);
      return null;
    }
  };

  return { LogOut, loading, error };
}
