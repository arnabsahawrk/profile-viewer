import { AlertCircle, RefreshCw } from 'lucide-react';
import { User } from '../types/user';
import { useUsers } from '../hooks/useUsers';
import UserCard from '../components/UserCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import Pagination from '../components/Pagination';
import Spinner from '../components/Spinner';

interface HomeProps {
  isViewed: (id: number) => boolean;
  onMarkViewed: (user: User) => void;
}

const Home = ({ isViewed, onMarkViewed }: HomeProps) => {
  const {
    users,
    total,
    loading,
    error,
    page,
    totalPages,
    filters,
    setPage,
    setFilters,
    refetch,
  } = useUsers();

  return (
    <div className="flex-1 flex flex-col min-h-0 p-6 max-w-screen-2xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          People Directory
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Browse, search, and track profiles from the team database
        </p>
      </div>

      {/* Controls Row */}
      <div className="flex flex-wrap gap-3 mb-5">
        <SearchBar
          value={filters.search}
          onChange={(search) => setFilters({ ...filters, search })}
        />
        <button
          onClick={refetch}
          disabled={loading}
          className="btn-ghost shrink-0"
          title="Refresh"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      <div className="mb-4">
        <FilterBar filters={filters} onChange={setFilters} total={total} />
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex-1 flex items-center justify-center min-h-64">
          <Spinner size="lg" text="Loading profiles..." />
        </div>
      ) : error ? (
        <div className="flex-1 flex items-center justify-center min-h-64">
          <div className="text-center space-y-4">
            <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto">
              <AlertCircle size={24} className="text-red-400" />
            </div>
            <div>
              <p className="text-white font-semibold">{error}</p>
              <p className="text-slate-500 text-sm mt-1">Check your connection and try again</p>
            </div>
            <button onClick={refetch} className="btn-primary mx-auto">
              <RefreshCw size={14} />
              Try Again
            </button>
          </div>
        </div>
      ) : users.length === 0 ? (
        <div className="flex-1 flex items-center justify-center min-h-64">
          <div className="text-center">
            <p className="text-white font-semibold">No results found</p>
            <p className="text-slate-500 text-sm mt-1">
              Try adjusting your search or filters
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* User Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
            {users.map((user, index) => (
              <div
                key={user.id}
                style={{ animationDelay: `${index * 40}ms` }}
                className="animate-fade-in"
              >
                <UserCard
                  user={user}
                  isViewed={isViewed(user.id)}
                  onMarkViewed={onMarkViewed}
                />
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-auto pt-4 border-t border-surface-600/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-xs font-mono">
              Page {page} of {totalPages} · {total} total
            </p>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
