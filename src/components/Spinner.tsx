interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

const sizeMap = {
  sm: 'w-5 h-5',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
};

const Spinner = ({ size = 'md', text }: SpinnerProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`${sizeMap[size]} relative`}>
        {/* Outer ring */}
        <div
          className={`${sizeMap[size]} rounded-full border-2 border-surface-600 absolute`}
        />
        {/* Spinning arc */}
        <div
          className={`${sizeMap[size]} rounded-full border-2 border-transparent border-t-brand-500 border-r-brand-400 animate-spin absolute`}
        />
        {/* Inner dot */}
        {size === 'lg' && (
          <div className="w-2 h-2 bg-brand-500 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
        )}
      </div>
      {text && (
        <p className="text-slate-500 text-sm font-medium animate-pulse">{text}</p>
      )}
    </div>
  );
};

export default Spinner;
