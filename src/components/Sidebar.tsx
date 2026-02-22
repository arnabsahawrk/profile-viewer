import { X, Eye, Trash2, TrendingUp, Users, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ViewedProfile } from '../types/user';

interface SidebarProps {
  isOpen: boolean;
  viewedProfiles: ViewedProfile[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onClearAll: () => void;
}

const formatTime = (date: Date): string => {
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
};

const Sidebar = ({ isOpen, viewedProfiles, onClose, onRemove, onClearAll }: SidebarProps) => {
  const count = viewedProfiles.length;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={`fixed right-0 top-16 bottom-0 w-80 bg-surface-800 border-l border-surface-600/50 z-40 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-5 border-b border-surface-600/50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Eye size={16} className="text-brand-400" />
              <h2 className="text-white font-semibold text-sm">Viewed Profiles</h2>
              {count > 0 && (
                <span className="w-5 h-5 bg-brand-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-surface-600"
            >
              <X size={14} />
            </button>
          </div>

          {/* Stats grid */}
          {count > 0 && (
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-surface-700 border border-surface-500/50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <Users size={11} className="text-brand-400" />
                  <span className="text-slate-500 text-[10px] uppercase tracking-wider font-mono">Total</span>
                </div>
                <p className="text-white font-bold text-lg">{count}</p>
              </div>
              <div className="bg-surface-700 border border-surface-500/50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <TrendingUp size={11} className="text-emerald-400" />
                  <span className="text-slate-500 text-[10px] uppercase tracking-wider font-mono">Est. Team</span>
                </div>
                <p className="text-white font-bold text-sm">
                  ${(count * 60).toFixed(0)}k<span className="text-slate-500 text-xs">/yr</span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Profile List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {count === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 gap-3 text-center">
              <div className="w-12 h-12 bg-surface-700 rounded-full flex items-center justify-center">
                <Eye size={20} className="text-slate-600" />
              </div>
              <div>
                <p className="text-slate-500 text-sm font-medium">No profiles viewed</p>
                <p className="text-slate-600 text-xs mt-1">
                  Click "Mark Viewed" on any card
                </p>
              </div>
            </div>
          ) : (
            viewedProfiles.map((profile, index) => (
              <div
                key={profile.id}
                className="group flex items-center gap-3 bg-surface-700/50 hover:bg-surface-700 border border-surface-500/30 hover:border-brand-500/30 rounded-xl p-3 transition-all duration-200 animate-slide-in"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                {/* Rank */}
                <span className="text-[10px] font-mono text-slate-600 w-4 text-center flex-shrink-0">
                  {index + 1}
                </span>

                {/* Avatar */}
                <img
                  src={profile.image}
                  alt={profile.firstName}
                  className="w-9 h-9 rounded-lg object-cover border border-surface-500 flex-shrink-0"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${profile.firstName}+${profile.lastName}&background=4f46e5&color=fff&size=36`;
                  }}
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-medium truncate">
                    {profile.firstName} {profile.lastName}
                  </p>
                  <p className="text-slate-500 text-[10px] truncate">{profile.company.title}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock size={9} className="text-slate-600" />
                    <span className="text-slate-600 text-[9px]">{formatTime(profile.viewedAt)}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link
                    to={`/user/${profile.id}`}
                    className="p-1.5 hover:bg-brand-600/20 rounded-lg text-slate-500 hover:text-brand-400 transition-colors"
                    title="View details"
                  >
                    <ChevronRight size={12} />
                  </Link>
                  <button
                    onClick={() => onRemove(profile.id)}
                    className="p-1.5 hover:bg-red-500/10 rounded-lg text-slate-500 hover:text-red-400 transition-colors"
                    title="Remove"
                  >
                    <X size={12} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {count > 0 && (
          <div className="p-4 border-t border-surface-600/50">
            <button
              onClick={onClearAll}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:text-red-300 rounded-xl text-xs font-medium transition-all duration-200"
            >
              <Trash2 size={13} />
              Clear All ({count})
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
