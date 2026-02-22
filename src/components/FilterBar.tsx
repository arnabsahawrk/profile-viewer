import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { FilterState, GenderFilter } from '../types/user';

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  total: number;
}

const FilterBar = ({ filters, onChange, total }: FilterBarProps) => {
  const handleGender = (gender: GenderFilter) => {
    onChange({ ...filters, gender });
  };

  const handleSort = (sortBy: FilterState['sortBy']) => {
    if (filters.sortBy === sortBy) {
      // Toggle order if same field
      onChange({
        ...filters,
        sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc',
      });
    } else {
      onChange({ ...filters, sortBy, sortOrder: 'asc' });
    }
  };

  const genderOptions: { label: string; value: GenderFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Result count */}
      <span className="text-slate-500 text-sm font-mono">
        <span className="text-brand-400 font-semibold">{total}</span> profiles
      </span>

      <div className="w-px h-4 bg-surface-500" />

      {/* Gender Filter */}
      <div className="flex items-center gap-1.5">
        <SlidersHorizontal size={13} className="text-slate-500" />
        <div className="flex bg-surface-700 border border-surface-500/50 rounded-lg p-0.5">
          {genderOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleGender(opt.value)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
                filters.gender === opt.value
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="w-px h-4 bg-surface-500" />

      {/* Sort Options */}
      <div className="flex items-center gap-1.5">
        <ArrowUpDown size={13} className="text-slate-500" />
        <div className="flex gap-1">
          {(['name', 'age'] as const).map((field) => (
            <button
              key={field}
              onClick={() => handleSort(field)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border ${
                filters.sortBy === field
                  ? 'bg-brand-600/20 border-brand-500/50 text-brand-400'
                  : 'bg-surface-700 border-surface-500/50 text-slate-400 hover:text-white'
              }`}
            >
              {field.charAt(0).toUpperCase() + field.slice(1)}
              {filters.sortBy === field && (
                <span className="ml-1">{filters.sortOrder === 'asc' ? '↑' : '↓'}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
