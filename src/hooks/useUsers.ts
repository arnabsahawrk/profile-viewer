import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { User, UsersResponse, FilterState } from '../types/user';

const BASE_URL = 'https://dummyjson.com';
const LIMIT = 12;

interface UseUsersReturn {
  users: User[];
  total: number;
  loading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  filters: FilterState;
  setPage: (page: number) => void;
  setFilters: (filters: FilterState) => void;
  refetch: () => void;
}

export const useUsers = (): UseUsersReturn => {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    gender: 'all',
    sortBy: 'none',
    sortOrder: 'asc',
  });

  const totalPages = Math.ceil(total / LIMIT);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const skip = (page - 1) * LIMIT;
      let url = '';

      // Use search endpoint if searching, else use filter or default
      if (filters.search.trim()) {
        url = `${BASE_URL}/users/search?q=${encodeURIComponent(filters.search)}&limit=${LIMIT}&skip=${skip}`;
      } else if (filters.gender !== 'all') {
        url = `${BASE_URL}/users/filter?key=gender&value=${filters.gender}&limit=${LIMIT}&skip=${skip}`;
      } else {
        url = `${BASE_URL}/users?limit=${LIMIT}&skip=${skip}`;
      }

      const response = await axios.get<UsersResponse>(url);
      let fetchedUsers = response.data.users;

      // Client-side sort
      if (filters.sortBy === 'name') {
        fetchedUsers = [...fetchedUsers].sort((a, b) => {
          const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
          const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
          return filters.sortOrder === 'asc'
            ? nameA.localeCompare(nameB)
            : nameB.localeCompare(nameA);
        });
      } else if (filters.sortBy === 'age') {
        fetchedUsers = [...fetchedUsers].sort((a, b) =>
          filters.sortOrder === 'asc' ? a.age - b.age : b.age - a.age
        );
      }

      setUsers(fetchedUsers);
      setTotal(response.data.total);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.message || 'Failed to fetch users');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  }, [page, filters]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Reset to page 1 when filters change
  const handleSetFilters = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
    setPage(1);
  }, []);

  return {
    users,
    total,
    loading,
    error,
    page,
    totalPages,
    filters,
    setPage,
    setFilters: handleSetFilters,
    refetch: fetchUsers,
  };
};
