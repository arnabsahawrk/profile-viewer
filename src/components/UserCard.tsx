import { MapPin, Briefcase, User as UserIcon, Eye, CheckCircle2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { User } from '../types/user';

interface UserCardProps {
  user: User;
  isViewed: boolean;
  onMarkViewed: (user: User) => void;
}

const UserCard = ({ user, isViewed, onMarkViewed }: UserCardProps) => {
  const fullName = `${user.firstName} ${user.lastName}`;
  const genderColor = user.gender === 'female' ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' : 'bg-sky-500/10 text-sky-400 border-sky-500/20';

  return (
    <div className={`glass-card p-5 card-hover animate-fade-in flex flex-col gap-4 relative overflow-hidden ${isViewed ? 'ring-1 ring-brand-500/30' : ''}`}>
      {/* Viewed glow indicator */}
      {isViewed && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-500 to-transparent" />
      )}

      {/* Top: Avatar + Basic Info */}
      <div className="flex items-start gap-3.5">
        <div className="relative flex-shrink-0">
          <img
            src={user.image}
            alt={fullName}
            className="w-14 h-14 rounded-xl object-cover border-2 border-surface-500"
            onError={(e) => {
              e.currentTarget.src = `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=4f46e5&color=fff&size=56`;
            }}
          />
          {isViewed && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-brand-600 rounded-full flex items-center justify-center border-2 border-surface-700">
              <CheckCircle2 size={10} className="text-white" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-sm truncate">{fullName}</h3>
          <p className="text-slate-400 text-xs truncate mt-0.5">@{user.username}</p>
          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            <span className={`badge border ${genderColor}`}>
              {user.gender}
            </span>
            <span className="badge bg-surface-600 text-slate-400 border border-surface-500">
              {user.age}y
            </span>
            <span className="badge bg-red-500/10 text-red-400 border border-red-500/20">
              {user.bloodGroup}
            </span>
          </div>
        </div>
      </div>

      {/* Info rows */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-slate-400">
          <Briefcase size={12} className="flex-shrink-0 text-brand-400" />
          <span className="text-xs truncate">{user.company.title}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <UserIcon size={12} className="flex-shrink-0 text-slate-500" />
          <span className="text-xs truncate">{user.company.name}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <MapPin size={12} className="flex-shrink-0 text-slate-500" />
          <span className="text-xs truncate">
            {user.address.city}, {user.address.state}
          </span>
        </div>
      </div>

      {/* University */}
      <p className="text-xs text-slate-600 truncate font-mono border-t border-surface-500/50 pt-3">
        {user.university}
      </p>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-auto">
        <Link
          to={`/user/${user.id}`}
          className="btn-primary flex-1 justify-center"
        >
          <ExternalLink size={13} />
          Details
        </Link>
        <button
          onClick={() => onMarkViewed(user)}
          disabled={isViewed}
          title={isViewed ? 'Already viewed' : 'Mark as viewed'}
          className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 border flex-1 ${
            isViewed
              ? 'bg-brand-600/10 border-brand-500/30 text-brand-400 cursor-default'
              : 'btn-ghost hover:border-brand-500/50 hover:text-brand-400'
          }`}
        >
          {isViewed ? (
            <>
              <CheckCircle2 size={13} />
              Viewed
            </>
          ) : (
            <>
              <Eye size={13} />
              Mark Viewed
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default UserCard;
