import { useState } from 'react';
import { createUserWithEmailAndPassword, getAuth } from 'firebase/auth';
import app from "../firebase/index"
export default function useRegister() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const auth = getAuth(app);

  const Register = async (email, password) => {
    try {
      setLoading(true);
      setError('');
      const res = await createUserWithEmailAndPassword(auth, email, password);
      setLoading(false);
      return res.user;
    } catch (e) {
      setLoading(false);
      console.error("Firebase Error:", e.code, e.message); // helpful debug
      setError(e.message);
      return null;
    }
  };

  return { Register, loading, error };
}
