import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, MapPin, Briefcase, GraduationCap, CreditCard,
  Phone, Mail, Globe, Droplets, Eye, CheckCircle2, User as UserIcon,
  Building2, Bitcoin, Shield, Fingerprint
} from 'lucide-react';
import { useUserDetail } from '../hooks/useUserDetail';
import { User } from '../types/user';
import Spinner from '../components/Spinner';

interface UserDetailProps {
  isViewed: (id: number) => boolean;
  onMarkViewed: (user: User) => void;
}

const InfoRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-start gap-3 py-2.5 border-b border-surface-600/30 last:border-0">
    <div className="text-brand-400 flex-shrink-0 mt-0.5">{icon}</div>
    <div className="min-w-0 flex-1">
      <p className="text-slate-500 text-[10px] uppercase tracking-wider font-mono">{label}</p>
      <p className="text-slate-200 text-sm font-medium truncate">{value}</p>
    </div>
  </div>
);

const SectionCard = ({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <div className="glass-card p-5">
    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-surface-500/30">
      <div className="text-brand-400">{icon}</div>
      <h3 className="text-white font-semibold text-sm">{title}</h3>
    </div>
    {children}
  </div>
);

const UserDetail = ({ isViewed, onMarkViewed }: UserDetailProps) => {
  const { id } = useParams<{ id: string }>();
  const { user, loading, error } = useUserDetail(id);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-96">
        <Spinner size="lg" text="Loading profile..." />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-96">
        <div className="text-center space-y-4">
          <p className="text-white font-semibold text-lg">{error || 'User not found'}</p>
          <Link to="/" className="btn-primary mx-auto">
            <ArrowLeft size={14} />
            Go Back
          </Link>
        </div>
      </div>
    );
  }

  const viewed = isViewed(user.id);
  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <div className="flex-1 p-6 max-w-screen-xl mx-auto w-full animate-fade-in">
      {/* Back button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors group"
      >
        <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
        Back to Directory
      </Link>

      {/* Hero Section */}
      <div className="glass-card p-6 mb-5 relative overflow-hidden">
        {/* Gradient accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-600 via-brand-400 to-transparent" />

        <div className="flex flex-col sm:flex-row gap-5 items-start">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <img
              src={user.image}
              alt={fullName}
              className="w-24 h-24 rounded-2xl object-cover border-2 border-surface-500 shadow-xl"
              onError={(e) => {
                e.currentTarget.src = `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=4f46e5&color=fff&size=96`;
              }}
            />
            {viewed && (
              <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-brand-600 rounded-full flex items-center justify-center border-2 border-surface-700 shadow-lg">
                <CheckCircle2 size={13} className="text-white" />
              </div>
            )}
          </div>

          {/* Basic Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-start gap-3 justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">{fullName}</h1>
                <p className="text-slate-400 text-sm mt-0.5">@{user.username} · {user.email}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => onMarkViewed(user)}
                  disabled={viewed}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                    viewed
                      ? 'bg-brand-600/10 border-brand-500/30 text-brand-400 cursor-default'
                      : 'btn-ghost hover:border-brand-500/50 hover:text-brand-400'
                  }`}
                >
                  {viewed ? <CheckCircle2 size={14} /> : <Eye size={14} />}
                  {viewed ? 'Viewed' : 'Mark Viewed'}
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-3">
              {[
                { label: user.gender, color: user.gender === 'female' ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' : 'bg-sky-500/10 text-sky-400 border-sky-500/20' },
                { label: `Age ${user.age}`, color: 'bg-surface-600 text-slate-400 border-surface-500' },
                { label: user.bloodGroup, color: 'bg-red-500/10 text-red-400 border-red-500/20' },
                { label: user.role, color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
                { label: user.eyeColor + ' eyes', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
              ].map((tag) => (
                <span key={tag.label} className={`badge border ${tag.color}`}>
                  {tag.label}
                </span>
              ))}
            </div>

            {/* Company */}
            <p className="text-slate-400 text-sm mt-3 flex items-center gap-2">
              <Briefcase size={13} className="text-brand-400" />
              {user.company.title} at{' '}
              <span className="text-white font-medium">{user.company.name}</span>
              <span className="text-slate-600">·</span>
              {user.company.department}
            </p>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Contact */}
        <SectionCard title="Contact" icon={<Phone size={15} />}>
          <InfoRow icon={<Phone size={13} />} label="Phone" value={user.phone} />
          <InfoRow icon={<Mail size={13} />} label="Email" value={user.email} />
          <InfoRow icon={<Globe size={13} />} label="IP Address" value={user.ip} />
        </SectionCard>

        {/* Address */}
        <SectionCard title="Home Address" icon={<MapPin size={15} />}>
          <InfoRow icon={<MapPin size={13} />} label="Street" value={user.address.address} />
          <InfoRow icon={<Building2 size={13} />} label="City" value={`${user.address.city}, ${user.address.state}`} />
          <InfoRow icon={<Globe size={13} />} label="Country" value={`${user.address.country} · ${user.address.postalCode}`} />
        </SectionCard>

        {/* Physical */}
        <SectionCard title="Physical Info" icon={<UserIcon size={15} />}>
          <InfoRow icon={<Droplets size={13} />} label="Blood Group" value={user.bloodGroup} />
          <InfoRow icon={<UserIcon size={13} />} label="Height / Weight" value={`${user.height.toFixed(1)} cm · ${user.weight.toFixed(1)} kg`} />
          <InfoRow icon={<UserIcon size={13} />} label="Hair" value={`${user.hair.color} · ${user.hair.type}`} />
        </SectionCard>

        {/* Education */}
        <SectionCard title="Education" icon={<GraduationCap size={15} />}>
          <InfoRow icon={<GraduationCap size={13} />} label="University" value={user.university} />
          <InfoRow icon={<UserIcon size={13} />} label="Birth Date" value={user.birthDate} />
        </SectionCard>

        {/* Bank */}
        <SectionCard title="Banking" icon={<CreditCard size={15} />}>
          <InfoRow icon={<CreditCard size={13} />} label="Card Type" value={user.bank.cardType} />
          <InfoRow icon={<CreditCard size={13} />} label="Card Expires" value={user.bank.cardExpire} />
          <InfoRow icon={<Globe size={13} />} label="Currency" value={user.bank.currency} />
        </SectionCard>

        {/* Crypto */}
        <SectionCard title="Crypto" icon={<Bitcoin size={15} />}>
          <InfoRow icon={<Bitcoin size={13} />} label="Coin" value={user.crypto.coin} />
          <InfoRow icon={<Globe size={13} />} label="Network" value={user.crypto.network} />
          <InfoRow icon={<Fingerprint size={13} />} label="Wallet" value={user.crypto.wallet.slice(0, 20) + '...'} />
        </SectionCard>

        {/* Company Address */}
        <SectionCard title="Company Address" icon={<Building2 size={15} />}>
          <InfoRow icon={<MapPin size={13} />} label="Street" value={user.company.address.address} />
          <InfoRow icon={<Building2 size={13} />} label="City" value={`${user.company.address.city}, ${user.company.address.state}`} />
          <InfoRow icon={<Globe size={13} />} label="Country" value={user.company.address.country} />
        </SectionCard>

        {/* Identity */}
        <SectionCard title="Identity" icon={<Shield size={15} />}>
          <InfoRow icon={<Shield size={13} />} label="EIN" value={user.ein} />
          <InfoRow icon={<Fingerprint size={13} />} label="SSN (masked)" value={user.ssn.replace(/\d(?=\d{2})/g, '*')} />
          <InfoRow icon={<Globe size={13} />} label="MAC Address" value={user.macAddress} />
        </SectionCard>
      </div>
    </div>
  );
};

export default UserDetail;
