import React from 'react';
import {
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from 'lucide-react';

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 3) {
    return [1, 2, 3, '...', totalPages];
  }
  if (currentPage >= totalPages - 2) {
    return [1, '...', totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
}

/**
 * Renders responsive pagination controls: a compact two-row card on mobile/tablet
 * and a full numbered pagination bar inside desktop tables.
 */
export default function TablePagination({
  variant = 'desktop',
  currentPage,
  pageSize,
  totalFilteredCount,
  totalOverallCount,
  entityLabel,
  summarySuffix = '',
  selectAriaLabel,
  onPageChange,
  onPageSizeChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalFilteredCount / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startItem = totalFilteredCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, totalFilteredCount);
  const pages = getPageNumbers(safePage, totalPages);

  if (variant === 'mobile') {
    return (
      <div className="rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-4 shadow-[0_1px_3px_rgba(31,20,17,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="text-[13px] text-[#6E5D57]">
            Showing{' '}
            <span className="font-bold tabular-nums text-[#1F1411]">
              {startItem}–{endItem}
            </span>{' '}
            of{' '}
            <span className="font-bold tabular-nums text-[#1F1411]">
              {totalFilteredCount}
            </span>{' '}
            {entityLabel}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[12.5px] font-medium text-[#7D6C66]">
              Per page:
            </span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              aria-label={selectAriaLabel}
              className="h-8.5 rounded-lg border border-[#E3D9CE] bg-[#F3ECE2] px-2.5 text-[13px] font-semibold text-[#231512] focus:border-[#8C211A] focus:outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#EFE9E2] pt-3">
          <span className="font-mono text-[12.5px] font-medium tabular-nums text-[#6E5D57]">
            Page {safePage} of {totalPages}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => onPageChange(1)}
              aria-label="First page"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] text-[#7D6C66] transition hover:bg-[#EFE7DF] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronsLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => onPageChange(safePage - 1)}
              aria-label="Previous page"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] text-[#5E4E48] transition hover:bg-[#EFE7DF] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => onPageChange(safePage + 1)}
              aria-label="Next page"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] text-[#2B1D1A] transition hover:bg-[#EFE7DF] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => onPageChange(totalPages)}
              aria-label="Last page"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] text-[#5E4E48] transition hover:bg-[#EFE7DF] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronsRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#EFE9E2] bg-[#FBF6EE] px-5 py-3.5 sm:flex-row">
      <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#6E5D57]">
        <span>Showing</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          aria-label={selectAriaLabel}
          className="h-8 rounded-lg border border-[#E3D9CE] bg-[#F3ECE2] px-2.5 text-[13px] font-semibold text-[#231512] focus:border-[#8C211A] focus:outline-none"
        >
          <option value={10}>10 per page</option>
          <option value={25}>25 per page</option>
          <option value={50}>50 per page</option>
        </select>
        <span>
          of {totalFilteredCount} Total {entityLabel === 'dishes' ? 'Dishes' : 'Orders'}
          {totalFilteredCount !== totalOverallCount && summarySuffix
            ? ` (${totalOverallCount} ${summarySuffix})`
            : ''}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
        <button
          type="button"
          disabled={safePage === 1}
          onClick={() => onPageChange(1)}
          aria-label="First page"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6DDD3] bg-[#F3ECE2] text-[#7D6C66] transition hover:bg-[#EFE7DF] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronsLeft className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          disabled={safePage === 1}
          onClick={() => onPageChange(safePage - 1)}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6DDD3] bg-[#F3ECE2] px-2.5 font-medium text-[#5E4E48] transition hover:bg-[#EFE7DF] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Previous</span>
        </button>

        {pages.map((p, idx) =>
          p === '...' ? (
            <span key={`dots-${idx}`} className="px-1.5 text-[#8E7D77]">
              ...
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`flex h-8 min-w-[32px] items-center justify-center rounded-lg px-2 font-semibold transition ${
                safePage === p
                  ? 'bg-[#8C211A] text-[#FAF4EB] shadow-sm'
                  : 'border border-transparent text-[#463833] hover:bg-[#F2EAE0]'
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          disabled={safePage === totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6DDD3] bg-[#FBF6EE] px-2.5 font-semibold text-[#2B1D1A] transition hover:bg-[#F4ECE3] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          disabled={safePage === totalPages}
          onClick={() => onPageChange(totalPages)}
          aria-label="Last page"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6DDD3] bg-[#FBF6EE] text-[#5E4E48] transition hover:bg-[#F4ECE3] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronsRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
