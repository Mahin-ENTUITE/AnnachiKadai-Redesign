import React, { useState, useRef, useEffect } from 'react';
import {
  Pencil,
  Eye,
  EyeOff,
  MoreVertical,
  Copy,
  Trash2,
  BookOpen,
} from 'lucide-react';
import TablePagination from './TablePagination';

function DietaryBadge({ dietary, compact = false }) {
  const paddingClass = compact ? 'px-2 py-0.5 text-[11.5px]' : 'px-2.5 py-1 text-[12.5px]';
  if (dietary === 'Veg') {
    return (
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#D8F5E5] font-semibold text-[#0F6B43] ${paddingClass}`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A]" />
        Veg
      </span>
    );
  }
  if (dietary === 'Non-Veg') {
    return (
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FCE4E6] font-semibold text-[#A11D2E] ${paddingClass}`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" />
        Non-Veg
      </span>
    );
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#EFEAE4] font-semibold text-[#5C4D48] ${paddingClass}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E7D77]" />
      Unstated
    </span>
  );
}

function CatalogStateBadge({ isActive, compact = false }) {
  const paddingClass = compact ? 'px-2 py-0.5 text-[11.5px]' : 'px-3 py-1 text-[12.5px]';
  if (isActive) {
    return (
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#D8F5E5] font-semibold text-[#116944] ${paddingClass}`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A]" />
        {compact ? 'Active' : 'Active on Menu'}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FEF3C7] font-semibold text-[#92400E] ring-1 ring-[#F59E0B]/25 ${paddingClass}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]" />
      Out of Stock
    </span>
  );
}

function DishActionsDropdown({ dish, onViewDish, onDuplicateDish, onDeleteDish, onClose }) {
  return (
    <div className="absolute right-0 z-30 mt-1 w-48 rounded-xl border border-[#E6DDD3] bg-[#FBF6EE] p-1.5 text-left shadow-xl">
      <button
        type="button"
        onClick={() => {
          onViewDish(dish);
          onClose();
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
          onClose();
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
          onClose();
        }}
        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-[#A11D2E] hover:bg-[#FDF2F3]"
      >
        <Trash2 className="h-3.5 w-3.5" />
        Remove from Catalog
      </button>
    </div>
  );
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
  const [openMenu, setOpenMenu] = useState(null); // { id, scope: 'mobile' | 'desktop' }
  const desktopMenuRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      const targetRef =
        openMenu?.scope === 'mobile' ? mobileMenuRef.current : desktopMenuRef.current;
      if (targetRef && !targetRef.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [openMenu]);

  const startIndex = (currentPage - 1) * pageSize;

  const isMenuOpen = (id, scope) => openMenu?.id === id && openMenu?.scope === scope;
  const toggleMenu = (id, scope) =>
    setOpenMenu((prev) =>
      prev?.id === id && prev?.scope === scope ? null : { id, scope }
    );

  return (
    <>
      {/* MOBILE & TABLET CARD VIEW (< xl) */}
      <div className="space-y-3.5 xl:hidden">
        {dishes.length === 0 ? (
          <div className="rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] px-5 py-12 text-center shadow-[0_1px_3px_rgba(31,20,17,0.03)]">
            <div className="mx-auto max-w-sm space-y-1.5">
              <div className="font-display text-lg font-bold text-[#2B1D1A]">
                No dishes match these filters
              </div>
              <p className="text-[13.5px] text-[#7D6C66]">
                Try clearing a category pill, search keyword, or visibility switch to restore catalog items.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {dishes.map((dish) => {
              const isActive = dish.status === 'Active on Menu';

              return (
                <article
                  key={dish.id}
                  className="flex flex-col justify-between gap-3.5 rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-4 shadow-[0_1px_3px_rgba(31,20,17,0.03)]"
                >
                  {/* Row 1: Active & Dietary Chips on Left + Icon-Only Action Buttons on Right */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {visibleColumns.status ? (
                        <CatalogStateBadge isActive={isActive} compact />
                      ) : (
                        dish.outOfStock && <CatalogStateBadge isActive={false} compact />
                      )}
                      {visibleColumns.dietary && (
                        <DietaryBadge dietary={dish.dietary} compact />
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEditDish(dish)}
                        title="Edit dish"
                        aria-label={`Edit ${dish.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DCD2] bg-[#F3ECE2] text-[#6E5D57] transition hover:bg-[#E9DFD3] hover:text-[#1F1411]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleVisibility(dish.id)}
                        title={isActive ? 'Mark Out of Stock' : 'Restore to Menu'}
                        aria-label={
                          isActive
                            ? `Mark ${dish.name} Out of Stock`
                            : `Restore ${dish.name} to menu`
                        }
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                          isActive
                            ? 'border-[#E5DCD2] bg-[#F3ECE2] text-[#6E5D57] hover:bg-[#E9DFD3] hover:text-[#1F1411]'
                            : 'border-[#E2B5AE] bg-[#F8EBE9] text-[#8C211A] hover:bg-[#F1DDD9]'
                        }`}
                      >
                        {isActive ? (
                          <Eye className="h-3.5 w-3.5" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5" />
                        )}
                      </button>

                      <div
                        className="relative"
                        ref={isMenuOpen(dish.id, 'mobile') ? mobileMenuRef : null}
                      >
                        <button
                          type="button"
                          onClick={() => toggleMenu(dish.id, 'mobile')}
                          aria-label={`More actions for ${dish.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DCD2] bg-[#F3ECE2] text-[#6E5D57] transition hover:bg-[#E9DFD3] hover:text-[#1F1411]"
                        >
                          <MoreVertical className="h-3.5 w-3.5" />
                        </button>

                        {isMenuOpen(dish.id, 'mobile') && (
                          <DishActionsDropdown
                            dish={dish}
                            onViewDish={onViewDish}
                            onDuplicateDish={onDuplicateDish}
                            onDeleteDish={onDeleteDish}
                            onClose={() => setOpenMenu(null)}
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Thumbnail, Title & Subtitle */}
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onViewDish(dish)}
                      className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E6DDD3] bg-[#F5EFE8] focus:outline-none"
                    >
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className={`h-full w-full object-cover ${
                          !isActive ? 'opacity-75 grayscale-[25%]' : ''
                        }`}
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onViewDish(dish)}
                        className="line-clamp-2 text-left text-[15px] leading-snug font-bold text-[#1F1411] hover:text-[#8C211A]"
                      >
                        {dish.name}
                      </button>
                      <div className="mt-0.5 truncate text-[12.5px] text-[#7D6C66]">
                        {dish.subtitle || `${dish.spiceLevel || 'Medium'} Spice`}
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Key Metadata 2-Column Grid */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#EFE9E2] pt-3">
                    {visibleColumns.section && (
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold tracking-[0.06em] text-[#8E7B74] uppercase">
                          Section
                        </div>
                        <div className="mt-0.5 truncate text-[13.5px] font-semibold text-[#1F1411]">
                          {dish.section}
                        </div>
                      </div>
                    )}

                    {visibleColumns.portion && (
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold tracking-[0.06em] text-[#8E7B74] uppercase">
                          Portion
                        </div>
                        <div className="mt-0.5 truncate text-[13.5px] font-semibold text-[#1F1411]">
                          {dish.portion}
                        </div>
                      </div>
                    )}

                    {visibleColumns.price && (
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold tracking-[0.06em] text-[#8E7B74] uppercase">
                          Base Price
                        </div>
                        <div className="mt-0.5 text-[14px] font-bold tabular-nums text-[#1D120F]">
                          ${Number(dish.priceUsd).toFixed(2)}{' '}
                          <span className="text-[11.5px] font-medium text-[#8B7A74]">
                            USD
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="min-w-0">
                      <div className="text-[11px] font-bold tracking-[0.06em] text-[#8E7B74] uppercase">
                        Channels
                      </div>
                      <div className="mt-0.5 truncate text-[13px] font-medium text-[#352622]">
                        {dish.channels?.length
                          ? `${dish.channels[0]}${
                              dish.channels.length > 1
                                ? ` +${dish.channels.length - 1}`
                                : ''
                            }`
                          : 'POS Counter'}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <TablePagination
          variant="mobile"
          currentPage={currentPage}
          pageSize={pageSize}
          totalFilteredCount={totalFilteredCount}
          totalOverallCount={totalCatalogCount}
          entityLabel="dishes"
          summarySuffix="in catalog"
          selectAriaLabel="Dishes per page"
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      </div>

      {/* DESKTOP TABLE VIEW (xl+) */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] shadow-[0_1px_3px_rgba(31,20,17,0.03)] xl:block">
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
                              {!visibleColumns.status && dish.outOfStock && (
                                <span className="inline-flex shrink-0 items-center rounded-md bg-[#FEF3C7] px-1.5 py-0.5 text-[10.5px] font-bold tracking-wide text-[#92400E] uppercase ring-1 ring-[#F59E0B]/25">
                                  Out of Stock
                                </span>
                              )}
                            </div>
                            {dish.subtitle && (
                              <div className="mt-0.5 text-[12.5px] text-[#7D6C66]">
                                {dish.subtitle}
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
                          <DietaryBadge dietary={dish.dietary} />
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
                          <CatalogStateBadge isActive={isActive} />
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
                            title={isActive ? 'Mark Out of Stock' : 'Restore to Menu'}
                            aria-label={
                              isActive
                                ? `Mark ${dish.name} Out of Stock`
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
                            ref={isMenuOpen(dish.id, 'desktop') ? desktopMenuRef : null}
                          >
                            <button
                              type="button"
                              onClick={() => toggleMenu(dish.id, 'desktop')}
                              aria-label={`More actions for ${dish.name}`}
                              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6E5D57] transition hover:bg-[#F3ECE4] hover:text-[#1F1411]"
                            >
                              <MoreVertical className="h-[15px] w-[15px]" />
                            </button>

                            {isMenuOpen(dish.id, 'desktop') && (
                              <DishActionsDropdown
                                dish={dish}
                                onViewDish={onViewDish}
                                onDuplicateDish={onDuplicateDish}
                                onDeleteDish={onDeleteDish}
                                onClose={() => setOpenMenu(null)}
                              />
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

        <TablePagination
          variant="desktop"
          currentPage={currentPage}
          pageSize={pageSize}
          totalFilteredCount={totalFilteredCount}
          totalOverallCount={totalCatalogCount}
          entityLabel="dishes"
          summarySuffix="in catalog"
          selectAriaLabel="Items per page"
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      </div>
    </>
  );
}
