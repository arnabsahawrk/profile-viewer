import { Users, Eye, PanelRightOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  viewedCount: number;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const Navbar = ({ viewedCount, onToggleSidebar, isSidebarOpen }: NavbarProps) => {
  return (
    <header className="sticky top-0 z-50 bg-surface-800/90 backdrop-blur-md border-b border-surface-600/50">
      <div className="max-w-screen-2xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-600/30 group-hover:shadow-brand-500/40 transition-all duration-300">
            <Users size={18} className="text-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-white font-semibold text-base tracking-tight">
              Profile<span className="text-brand-400">Viewer</span>
            </span>
            <span className="text-slate-500 text-[10px] font-mono tracking-widest uppercase">
              Directory
            </span>
          </div>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Viewed counter badge */}
          <div className="hidden sm:flex items-center gap-2 bg-surface-700 border border-surface-500/50 rounded-xl px-3 py-1.5">
            <Eye size={14} className="text-brand-400" />
            <span className="text-slate-300 text-xs font-medium">
              {viewedCount} viewed
            </span>
          </div>

          {/* Sidebar Toggle */}
          <button
            onClick={onToggleSidebar}
            className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
              isSidebarOpen
                ? 'bg-brand-600 border-brand-500 text-white shadow-lg shadow-brand-600/20'
                : 'bg-surface-700 border-surface-500/50 text-slate-300 hover:text-white hover:border-brand-500/50'
            }`}
          >
            <PanelRightOpen size={15} />
            <span className="hidden sm:inline">Viewed</span>
            {viewedCount > 0 && (
              <span className="w-5 h-5 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {viewedCount > 99 ? '99+' : viewedCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
