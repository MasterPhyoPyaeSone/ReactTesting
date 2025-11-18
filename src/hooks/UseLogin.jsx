import { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import app from "../firebase/index"
export default function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const auth = getAuth(app);

  const Login = async (email, password) => {
    try {
      setLoading(true);
      setError('');
      const res = await signInWithEmailAndPassword(auth, email, password);
      setLoading(false);
      return res.user;
    } catch (e) {
      setLoading(false);
      console.error("Firebase Error:", e.code, e.message); // helpful debug
      setError(e.message);
      return null;
    }
  };

  return { Login, loading, error };
}
