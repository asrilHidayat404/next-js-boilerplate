import { AuthUserType } from '@/types';
import axios from 'axios';
import { useState, useEffect } from 'react';

const useAuth = () => {
  const [authUser, setAuthUser] = useState<AuthUserType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // supaya aman jika komponen unmount
    axios.get("/api/auth-user")
      .then(res => {
        if (isMounted) setAuthUser(res.data);
      })
      .catch(console.error)
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false };
  }, []);

  return { authUser, loading };
};

export default useAuth;
