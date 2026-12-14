import React from 'react';
import GoogleIcon from './GoogleIcon';

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  totalResults = 0,
  pageSize = 12,
  onPageChange
}) {
  const safeTotalPages = Math.max(1, totalPages);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(safeTotalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('...');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < safeTotalPages) {
      if (end < safeTotalPages - 1) pages.push('...');
      pages.push(safeTotalPages);
    }

    return pages;
  };

  const pages = getPageNumbers();
  const startItem = totalResults > 0 ? (currentPage - 1) * pageSize + 1 : 0;
  const endItem = totalResults > 0 ? Math.min(currentPage * pageSize, totalResults) : 0;

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < safeTotalPages;

  return (
    <div className="mt-8 mb-14 select-none bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4 shadow-2xs">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3.5">
        {/* Results Counter Summary */}
        <div className="text-xs text-slate-500 font-medium order-2 sm:order-1 text-center sm:text-left">
          {totalResults > 0 ? (
            <span>
              Showing <span className="font-semibold text-slate-800">{startItem}–{endItem}</span> of{' '}
              <span className="font-semibold text-slate-800">{totalResults}</span> members{' '}
              <span className="text-slate-400 font-normal ml-1">· Page {currentPage} of {safeTotalPages}</span>
            </span>
          ) : (
            <span>Page {currentPage} of {safeTotalPages}</span>
          )}
        </div>

        {/* Navigation Buttons: Previous, Page Numbers, Next */}
        <div className="flex items-center gap-1.5 order-1 sm:order-2 flex-wrap justify-center">
          {/* Previous Page Button */}
          <button
            onClick={() => hasPrev && onPageChange(currentPage - 1)}
            disabled={!hasPrev}
            className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
              !hasPrev
                ? 'bg-slate-50 border-slate-200/50 text-slate-300 cursor-not-allowed'
                : 'bg-white border-slate-200/90 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-2xs active:scale-95'
            }`}
            aria-label="Previous page"
          >
            <GoogleIcon name="chevron_left" size={16} />
            <span>Previous</span>
          </button>

          {/* Page Numbers */}
          <div className="flex items-center gap-1">
            {pages.map((p, idx) => {
              if (p === '...') {
                return (
                  <span key={`ellipsis-${idx}`} className="px-1.5 text-xs font-semibold text-slate-400 select-none">
                    …
                  </span>
                );
              }
              const isActive = p === currentPage;
              return (
                <button
                  key={p}
                  onClick={() => onPageChange(p)}
                  className={`min-w-8 h-8 px-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white border border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-slate-50 active:scale-95'
                  }`}
                  aria-label={`Go to page ${p}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {p}
                </button>
              );
            })}
          </div>

          {/* Next Page Button */}
          <button
            onClick={() => hasNext && onPageChange(currentPage + 1)}
            disabled={!hasNext}
            className={`flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
              !hasNext
                ? 'bg-slate-50 border-slate-200/50 text-slate-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 border-blue-600 text-white shadow-xs shadow-blue-500/20 active:scale-95'
            }`}
            aria-label="Next page"
          >
            <span>Next Page</span>
            <GoogleIcon name="chevron_right" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
