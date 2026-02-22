import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  // Build page number list with ellipsis
  const getPageNumbers = (): (number | '...')[] => {
    const pages: (number | '...')[] = [];
    const delta = 2;

    const range = {
      start: Math.max(2, currentPage - delta),
      end: Math.min(totalPages - 1, currentPage + delta),
    };

    pages.push(1);
    if (range.start > 2) pages.push('...');
    for (let i = range.start; i <= range.end; i++) pages.push(i);
    if (range.end < totalPages - 1) pages.push('...');
    if (totalPages > 1) pages.push(totalPages);

    return pages;
  };

  const btnBase =
    'w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200 border';
  const btnActive =
    'bg-brand-600 border-brand-500 text-white shadow-lg shadow-brand-600/20';
  const btnDefault =
    'bg-surface-700 border-surface-500/50 text-slate-400 hover:text-white hover:border-brand-500/50';
  const btnDisabled =
    'bg-surface-800 border-surface-600/30 text-slate-600 cursor-not-allowed';

  return (
    <div className="flex items-center gap-1.5 flex-wrap justify-center">
      {/* First */}
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className={`${btnBase} ${currentPage === 1 ? btnDisabled : btnDefault}`}
        title="First page"
      >
        <ChevronsLeft size={14} />
      </button>

      {/* Prev */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${btnBase} ${currentPage === 1 ? btnDisabled : btnDefault}`}
        title="Previous page"
      >
        <ChevronLeft size={14} />
      </button>

      {/* Page Numbers */}
      {getPageNumbers().map((page, idx) =>
        page === '...' ? (
          <span key={`ellipsis-${idx}`} className="text-slate-600 px-1 text-sm">
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page as number)}
            className={`${btnBase} ${currentPage === page ? btnActive : btnDefault}`}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${btnBase} ${currentPage === totalPages ? btnDisabled : btnDefault}`}
        title="Next page"
      >
        <ChevronRight size={14} />
      </button>

      {/* Last */}
      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className={`${btnBase} ${currentPage === totalPages ? btnDisabled : btnDefault}`}
        title="Last page"
      >
        <ChevronsRight size={14} />
      </button>
    </div>
  );
};

export default Pagination;
