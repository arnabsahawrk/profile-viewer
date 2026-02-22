import { useState, useEffect } from 'react';
import axios from 'axios';
import { User } from '../types/user';

const BASE_URL = 'https://dummyjson.com';

interface UseUserDetailReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export const useUserDetail = (id: string | undefined): UseUserDetailReturn => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError('No user ID provided');
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get<User>(`${BASE_URL}/users/${id}`);
        setUser(response.data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.response?.status === 404) {
            setError('User not found');
          } else {
            setError(err.message || 'Failed to fetch user details');
          }
        } else {
          setError('An unexpected error occurred');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  return { user, loading, error };
};
