import React, { useState, useRef, useEffect } from 'react';
import {
  Pencil,
  Eye,
  EyeOff,
  MoreVertical,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Copy,
  Trash2,
  BookOpen,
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

export default function DishTable({
  dishes,
  totalFilteredCount,
  totalCatalogCount,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  visibleColumns,
  onEditDish,
  onToggleVisibility,
  onDuplicateDish,
  onDeleteDish,
  onViewDish,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const totalPages = Math.max(1, Math.ceil(totalFilteredCount / pageSize));
  const pages = getPageNumbers(currentPage, totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] shadow-[0_1px_3px_rgba(31,20,17,0.03)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E2D9CE] bg-[#EAE4DD] text-[11.5px] font-bold tracking-[0.07em] text-[#6A5A54] uppercase">
              <th className="w-14 py-3.5 pl-5 pr-2">#</th>
              <th className="py-3.5 px-3">Dish</th>
              {visibleColumns.section && <th className="py-3.5 px-3">Section</th>}
              {visibleColumns.portion && <th className="py-3.5 px-3">Portion</th>}
              {visibleColumns.dietary && <th className="py-3.5 px-3">Dietary</th>}
              {visibleColumns.price && (
                <th className="py-3.5 px-3 text-right">Base Price</th>
              )}
              {visibleColumns.status && (
                <th className="py-3.5 px-4">Catalog State</th>
              )}
              <th className="py-3.5 pr-5 pl-3 text-right">Quick Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EFE9E2] text-[14px]">
            {dishes.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-14 text-center">
                  <div className="mx-auto max-w-sm space-y-1.5">
                    <div className="font-display text-lg font-bold text-[#2B1D1A]">
                      No dishes match these filters
                    </div>
                    <p className="text-[13.5px] text-[#7D6C66]">
                      Try clearing a category pill, search keyword, or visibility switch to restore catalog items.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              dishes.map((dish, idx) => {
                const rowNumber = startIndex + idx + 1;
                const isActive = dish.status === 'Active on Menu';

                return (
                  <tr
                    key={dish.id}
                    className="group transition-colors hover:bg-[#FCF9F6]"
                  >
                    {/* # */}
                    <td className="py-4 pl-5 pr-2 font-medium text-[#7D6C66]">
                      {rowNumber}
                    </td>

                    {/* DISH */}
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-3.5">
                        <button
                          type="button"
                          onClick={() => onViewDish(dish)}
                          className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E6DDD3] bg-[#F5EFE8] focus:outline-none"
                        >
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-105 ${
                              !isActive ? 'opacity-75 grayscale-[25%]' : ''
                            }`}
                          />
                        </button>

                        <div className="min-w-0 max-w-[270px]">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onViewDish(dish)}
                              className="text-left text-[14.5px] leading-snug font-semibold text-[#1F1411] hover:text-[#8C211A]"
                            >
                              {dish.name}
                            </button>
                            {dish.outOfStock && (
                              <span className="inline-flex shrink-0 items-center rounded-md bg-[#FEF3C7] px-1.5 py-0.5 text-[10.5px] font-bold tracking-wide text-[#92400E] uppercase ring-1 ring-[#F59E0B]/25">
                                Out of Stock
                              </span>
                            )}
                          </div>
                          {(dish.subtitle || dish.code) && (
                            <div className="mt-0.5 flex items-center gap-2 text-[12.5px] text-[#7D6C66]">
                              {dish.subtitle && <span>{dish.subtitle}</span>}
                              {dish.subtitle && dish.code && (
                                <span className="text-[#CFC2B6]">•</span>
                              )}
                              {dish.code && (
                                <span className="font-mono text-[11.5px] text-[#9A8881]">
                                  {dish.code}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* SECTION */}
                    {visibleColumns.section && (
                      <td className="py-3.5 px-3">
                        <span className="inline-flex items-center rounded-lg bg-[#F3EFEA] px-2.5 py-1 text-[12.5px] font-medium text-[#463833]">
                          {dish.section}
                        </span>
                      </td>
                    )}

                    {/* PORTION */}
                    {visibleColumns.portion && (
                      <td className="py-3.5 px-3 text-[13.5px] font-medium text-[#4E3F3A]">
                        {dish.portion}
                      </td>
                    )}

                    {/* DIETARY */}
                    {visibleColumns.dietary && (
                      <td className="py-3.5 px-3">
                        {dish.dietary === 'Veg' ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8F5E5] px-2.5 py-1 text-[12.5px] font-semibold text-[#0F6B43]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                            Veg
                          </span>
                        ) : dish.dietary === 'Non-Veg' ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE4E6] px-2.5 py-1 text-[12.5px] font-semibold text-[#A11D2E]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                            Non-Veg
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFEAE4] px-2.5 py-1 text-[12.5px] font-semibold text-[#5C4D48]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#8E7D77]" />
                            Unstated
                          </span>
                        )}
                      </td>
                    )}

                    {/* BASE PRICE */}
                    {visibleColumns.price && (
                      <td className="py-3.5 px-3 text-right tabular-nums">
                        <div className="text-[14.5px] font-bold text-[#1F1411]">
                          ${Number(dish.priceUsd).toFixed(2)}
                        </div>
                        <div className="text-[12px] font-medium text-[#8B7A74]">
                          USD
                        </div>
                      </td>
                    )}

                    {/* CATALOG STATE */}
                    {visibleColumns.status && (
                      <td className="py-3.5 px-4">
                        {isActive ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8F5E5] px-3 py-1 text-[12.5px] font-semibold text-[#116944]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                            Active on Menu
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE7E2] px-3 py-1 text-[12.5px] font-semibold text-[#5C4D48]">
                            <span className="h-2 w-[3px] rounded-full bg-[#7D6C66]" />
                            Hidden (Sold Out)
                          </span>
                        )}
                      </td>
                    )}

                    {/* QUICK ACTIONS */}
                    <td className="py-3.5 pr-5 pl-3 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onEditDish(dish)}
                          title="Edit dish"
                          aria-label={`Edit ${dish.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6E5D57] transition hover:bg-[#F3ECE4] hover:text-[#1F1411]"
                        >
                          <Pencil className="h-[15px] w-[15px]" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleVisibility(dish.id)}
                          title={isActive ? 'Hide / Mark Sold Out' : 'Restore to Menu'}
                          aria-label={
                            isActive
                              ? `Hide ${dish.name}`
                              : `Restore ${dish.name} to menu`
                          }
                          className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                            isActive
                              ? 'text-[#6E5D57] hover:bg-[#F3ECE4] hover:text-[#1F1411]'
                              : 'bg-[#F8EBE9] text-[#8C211A] hover:bg-[#F1DDD9]'
                          }`}
                        >
                          {isActive ? (
                            <Eye className="h-[15px] w-[15px]" />
                          ) : (
                            <EyeOff className="h-[15px] w-[15px]" />
                          )}
                        </button>

                        <div
                          className="relative"
                          ref={openMenuId === dish.id ? menuRef : null}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenuId((prev) => (prev === dish.id ? null : dish.id))
                            }
                            aria-label={`More actions for ${dish.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6E5D57] transition hover:bg-[#F3ECE4] hover:text-[#1F1411]"
                          >
                            <MoreVertical className="h-[15px] w-[15px]" />
                          </button>

                          {openMenuId === dish.id && (
                            <div className="absolute right-0 z-30 mt-1 w-48 rounded-xl border border-[#E6DDD3] bg-[#FBF6EE] p-1.5 text-left shadow-xl">
                              <button
                                type="button"
                                onClick={() => {
                                  onViewDish(dish);
                                  setOpenMenuId(null);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-[#2B1D1A] hover:bg-[#F3ECE2]"
                              >
                                <BookOpen className="h-3.5 w-3.5 text-[#7A6963]" />
                                View Recipe Details
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onDuplicateDish(dish);
                                  setOpenMenuId(null);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-[#2B1D1A] hover:bg-[#F3ECE2]"
                              >
                                <Copy className="h-3.5 w-3.5 text-[#7A6963]" />
                                Duplicate Recipe
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteDish(dish.id);
                                  setOpenMenuId(null);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-[#A11D2E] hover:bg-[#FDF2F3]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Remove from Catalog
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-[#EFE9E2] bg-[#FBF6EE] px-5 py-3.5 sm:flex-row">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#6E5D57]">
          <span>Showing</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            aria-label="Items per page"
            className="h-8 rounded-lg border border-[#E3D9CE] bg-[#F3ECE2] px-2.5 text-[13px] font-semibold text-[#231512] focus:border-[#8C211A] focus:outline-none"
          >
            <option value={10}>10 per page</option>
            <option value={25}>25 per page</option>
            <option value={50}>50 per page</option>
          </select>
          <span>
            of {totalFilteredCount} Total Dishes
            {totalFilteredCount !== totalCatalogCount
              ? ` (${totalCatalogCount} in catalog)`
              : ''}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => onPageChange(1)}
            aria-label="First page"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6DDD3] bg-[#F3ECE2] text-[#7D6C66] transition hover:bg-[#EFE7DF] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronsLeft className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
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
                  currentPage === p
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
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6DDD3] bg-[#FBF6EE] px-2.5 font-semibold text-[#2B1D1A] transition hover:bg-[#F4ECE3] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(totalPages)}
            aria-label="Last page"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6DDD3] bg-[#FBF6EE] text-[#5E4E48] transition hover:bg-[#F4ECE3] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronsRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
