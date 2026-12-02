import React, { useRef, useState, useEffect, useMemo } from 'react';
import {
  Search,
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ListFilter,
  Filter,
  X,
  RotateCcw,
  Check,
  BookOpen,
  Store,
} from 'lucide-react';
import { MENU_OPTIONS, CHANNEL_OPTIONS } from '../data/catalogData';

export default function FilterPanel({
  searchQuery,
  onSearchChange,
  menuType,
  onMenuTypeChange,
  channel,
  onChannelChange,
  visibleOnly,
  onVisibleOnlyChange,
  selectedCategories,
  onSelectSingleCategory,
  onToggleCategory,
  onSelectAllCategories,
  onClearCategories,
  categoryMultiSelect,
  onToggleCategoryMultiSelect,
  categoriesWithCounts,
  totalDishCount,
  filteredCount,
  dietaryFilter,
  onClearDietary,
  spiceFilter,
  onClearSpiceFilter,
  statusFilter,
  onClearStatusFilter,
  onClearAllFilters,
}) {
  const scrollRef = useRef(null);
  const catDropdownRef = useRef(null);
  const searchInputRef = useRef(null);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [catSearch, setCatSearch] = useState('');

  useEffect(() => {
    function handleOutside(e) {
      if (catDropdownRef.current && !catDropdownRef.current.contains(e.target)) {
        setCatDropdownOpen(false);
      }
    }
    function handleSlashShortcut(e) {
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleSlashShortcut);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleSlashShortcut);
    };
  }, []);

  const scrollCategories = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };

  const totalCatCount = categoriesWithCounts.length;
  const isAllItemsActive =
    selectedCategories.length === 0 || selectedCategories.length === totalCatCount;

  // Smart exclusion analysis for "select 20 and avoid 1" UX
  const excludedCategories = useMemo(() => {
    if (isAllItemsActive) return [];
    const selectedSet = new Set(selectedCategories);
    return categoriesWithCounts
      .filter((c) => !selectedSet.has(c.name))
      .map((c) => c.name);
  }, [categoriesWithCounts, selectedCategories, isAllItemsActive]);

  const isExclusionSummary =
    !isAllItemsActive &&
    excludedCategories.length > 0 &&
    excludedCategories.length <= 3 &&
    selectedCategories.length > excludedCategories.length;

  const filteredDropdownCategories = useMemo(() => {
    const q = catSearch.trim().toLowerCase();
    if (!q) return categoriesWithCounts;
    return categoriesWithCounts.filter((c) => c.name.toLowerCase().includes(q));
  }, [categoriesWithCounts, catSearch]);

  const handleCategoryPillClick = (catName) => {
    if (categoryMultiSelect) {
      onToggleCategory(catName);
    } else {
      onSelectSingleCategory(catName);
    }
  };

  const handleDropdownRowClick = (catName) => {
    if (categoryMultiSelect) {
      onToggleCategory(catName);
    } else {
      onSelectSingleCategory(catName);
      setCatDropdownOpen(false);
    }
  };

  const dropdownButtonLabel = useMemo(() => {
    if (isAllItemsActive) return `All ${totalCatCount} Categories`;
    if (isExclusionSummary) {
      return `${selectedCategories.length}/${totalCatCount} (Excl. ${excludedCategories.length})`;
    }
    if (selectedCategories.length === 1) return selectedCategories[0];
    return `${selectedCategories.length} of ${totalCatCount} Categories`;
  }, [
    isAllItemsActive,
    isExclusionSummary,
    totalCatCount,
    selectedCategories,
    excludedCategories.length,
  ]);

  return (
    <section className="rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-4 shadow-[0_1px_3px_rgba(31,20,17,0.03)] space-y-3.5">
      {/* Row 1: Search, Menu Select, Channel Select, Visible Toggle */}
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C7A74]" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search dish name, section, or ingredient..."
            className="h-10 w-full rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-10 pl-10 text-[14px] text-[#221512] placeholder-[#8E7D77] transition focus:border-[#93231D] focus:bg-[#FBF6EE] focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#8C7A74] hover:bg-[#EFE7DF] hover:text-[#221512]"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd
              title="Press / to search"
              className="pointer-events-none absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md border border-[#E2D8CE] bg-[#F3EDE6] font-mono text-[12px] font-semibold text-[#7A6963]"
            >
              /
            </kbd>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
          {/* Dining Menu select */}
          <div className="relative min-w-0">
            <BookOpen className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8C211A] sm:left-3" />
            <select
              value={menuType}
              onChange={(e) => onMenuTypeChange(e.target.value)}
              aria-label="Filter by menu type"
              className="h-10 w-full appearance-none rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-6 pl-8 text-[13px] font-semibold text-[#2A1C18] transition hover:border-[#D4C5B6] focus:border-[#93231D] focus:outline-none sm:w-auto sm:pr-8 sm:pl-8.5 sm:text-[13.5px]"
            >
              {MENU_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronsUpDown className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-[#8A7872] sm:right-2.5" />
          </div>

          {/* Channel select */}
          <div className="relative min-w-0">
            <Store className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8C211A] sm:left-3" />
            <select
              value={channel}
              onChange={(e) => onChannelChange(e.target.value)}
              aria-label="Filter by sales channel"
              className="h-10 w-full appearance-none rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-6 pl-8 text-[13px] font-semibold text-[#2A1C18] transition hover:border-[#D4C5B6] focus:border-[#93231D] focus:outline-none sm:w-auto sm:pr-8 sm:pl-8.5 sm:text-[13.5px]"
            >
              {CHANNEL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronsUpDown className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-[#8A7872] sm:right-2.5" />
          </div>

          {/* Vertical divider */}
          <div className="hidden h-7 w-px bg-[#EAE1D7] sm:block" />

          {/* Visible on Menu Only Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={visibleOnly}
            onClick={() => onVisibleOnlyChange(!visibleOnly)}
            className="col-span-2 flex items-center gap-2.5 pr-1 text-left sm:col-span-1"
          >
            <span
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                visibleOnly ? 'bg-[#7F1D17]' : 'bg-[#D7CBC0]'
              }`}
            >
              <span
                className={`inline-block h-4.5 w-4.5 transform rounded-full bg-[#FBF6EE] shadow transition-transform ${
                  visibleOnly ? 'translate-x-[22px]' : 'translate-x-[3px]'
                }`}
              />
            </span>
            <span className="leading-tight">
              <span className="block text-[13.5px] font-semibold text-[#241613]">
                Visible on Menu Only
              </span>
              <span className="block text-[11.5px] text-[#85746E]">
                Active on POS &amp; Dining
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Row 2: Horizontal Category Pill Strip (hidden on mobile) + Categories Dropdown & Multi-select */}
      <div className="flex flex-wrap items-center justify-between gap-2 md:flex-nowrap">
        <div className="hidden min-w-0 flex-1 items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => scrollCategories(-1)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] text-[#6D5D56] transition hover:bg-[#F1E9E0]"
            aria-label="Scroll categories left"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={scrollRef}
            className="no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-0.5"
          >
            <button
              type="button"
              onClick={onClearCategories}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-1.5 text-[13.5px] font-medium transition ${
                isAllItemsActive
                  ? 'bg-[#8C211A] text-[#FAF4EB] shadow-sm'
                  : 'border border-[#E6DDD3] bg-[#F3ECE2] text-[#352622] hover:bg-[#F3ECE4]'
              }`}
            >
              <span>All Items</span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[12px] font-semibold ${
                  isAllItemsActive
                    ? 'bg-black/25 text-[#FAF4EB]'
                    : 'bg-[#ECE4DA] text-[#5F4E49]'
                }`}
              >
                {totalDishCount}
              </span>
            </button>

            {categoriesWithCounts.map((cat) => {
              const active =
                !isAllItemsActive && selectedCategories.includes(cat.name);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryPillClick(cat.name)}
                  aria-pressed={active}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-[13.5px] font-medium transition ${
                    active
                      ? 'bg-[#8C211A] text-[#FAF4EB] shadow-sm'
                      : 'border border-[#E6DDD3] bg-[#F3ECE2] text-[#352622] hover:bg-[#F3ECE4]'
                  }`}
                >
                  {categoryMultiSelect && active && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#FAF4EB]" strokeWidth={2.5} />
                  )}
                  <span>{cat.name}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[12px] font-semibold ${
                      active
                        ? 'bg-black/25 text-[#FAF4EB]'
                        : 'bg-[#ECE4DA] text-[#5F4E49]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollCategories(1)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] text-[#6D5D56] transition hover:bg-[#F1E9E0]"
            aria-label="Scroll categories right"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* All 21 Categories Dropdown + Category Multi-select */}
        <div className="flex w-full items-center justify-between gap-2 md:w-auto md:justify-end">
          <div className="relative" ref={catDropdownRef}>
            <button
              type="button"
              onClick={() => setCatDropdownOpen((prev) => !prev)}
              className={`inline-flex h-8.5 items-center gap-2 rounded-xl border px-3 text-[13px] font-medium transition ${
                !isAllItemsActive
                  ? 'border-[#8C211A]/50 bg-[#FDF5F4] text-[#8C211A]'
                  : 'border-[#E6DDD3] bg-[#F3ECE2] text-[#2E201C] hover:bg-[#F2EAE0]'
              }`}
            >
              <ListFilter className="h-3.5 w-3.5 shrink-0" />
              <span className="max-w-[165px] truncate">{dropdownButtonLabel}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-75" />
            </button>

            {catDropdownOpen && (
              <div className="absolute left-0 z-30 mt-2 w-[min(20rem,calc(100vw-3rem))] overflow-hidden rounded-2xl border border-[#E6DDD3] bg-[#FBF6EE] shadow-xl md:right-0 md:left-auto md:w-80">
              {/* Sticky header inside dropdown: Search + Multi-select checkbox */}
              <div className="border-b border-[#EFE9E2] bg-[#FAF7F4] p-2.5 space-y-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8C7A74]" />
                  <input
                    type="text"
                    value={catSearch}
                    onChange={(e) => setCatSearch(e.target.value)}
                    placeholder={`Search ${totalCatCount} categories...`}
                    className="h-8 w-full rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] pr-7 pl-8 text-[13px] text-[#221512] placeholder-[#94837D] focus:border-[#8C211A] focus:outline-none"
                  />
                  {catSearch && (
                    <button
                      type="button"
                      onClick={() => setCatSearch('')}
                      className="absolute top-1/2 right-2 -translate-y-1/2 text-[#8C7A74] hover:text-[#221512]"
                      aria-label="Clear category search"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 px-0.5">
                  <label className="flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-[#2E201C] select-none">
                    <input
                      type="checkbox"
                      checked={categoryMultiSelect}
                      onChange={(e) => onToggleCategoryMultiSelect(e.target.checked)}
                      className="h-3.5 w-3.5 rounded accent-[#8C211A]"
                    />
                    <span>Multi-select</span>
                  </label>

                  {categoryMultiSelect && (
                    <div className="flex items-center gap-2 text-[12px] font-semibold">
                      <button
                        type="button"
                        onClick={onSelectAllCategories}
                        className="text-[#8C211A] hover:underline"
                      >
                        Select All ({totalCatCount})
                      </button>
                      <span className="text-[#D4C7BA]">|</span>
                      <button
                        type="button"
                        onClick={onClearCategories}
                        className="text-[#6E5D57] hover:text-[#1F1411] hover:underline"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>

                {categoryMultiSelect && (
                  <div className="rounded-lg bg-[#F3ECE4] px-2.5 py-1 text-[12px] font-medium text-[#5A4A44]">
                    {selectedCategories.length === totalCatCount
                      ? `All ${totalCatCount} selected — uncheck any to adjust`
                      : isAllItemsActive
                        ? 'Select categories below or click Select All'
                        : isExclusionSummary
                          ? `Showing ${selectedCategories.length} of ${totalCatCount} (excluding ${excludedCategories.join(', ')})`
                          : `${selectedCategories.length} of ${totalCatCount} categories selected`}
                  </div>
                )}
              </div>

              {/* Category List */}
              <div className="warm-scroll max-h-72 overflow-y-auto p-1.5 space-y-0.5">
                {!catSearch && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearCategories();
                      if (!categoryMultiSelect) setCatDropdownOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-[13.5px] ${
                      isAllItemsActive
                        ? 'bg-[#FAF0EE] font-semibold text-[#8C211A]'
                        : 'text-[#2D1F1B] hover:bg-[#F3ECE2]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {categoryMultiSelect && (
                        <input
                          type="checkbox"
                          readOnly
                          checked={isAllItemsActive}
                          className="pointer-events-none h-3.5 w-3.5 rounded accent-[#8C211A]"
                        />
                      )}
                      <span>All Items</span>
                    </div>
                    <span className="rounded-md bg-[#EFE7DF] px-1.5 py-0.5 text-[12px] font-semibold text-[#5E4E48]">
                      {totalDishCount}
                    </span>
                  </button>
                )}

                {filteredDropdownCategories.map((cat) => {
                  const isChecked =
                    selectedCategories.length === totalCatCount ||
                    selectedCategories.includes(cat.name);
                  const isSingleSelected =
                    !isAllItemsActive && selectedCategories.includes(cat.name);

                  return (
                    <div
                      key={cat.id}
                      className={`group flex items-center justify-between rounded-xl px-2.5 py-1.5 text-[13.5px] transition ${
                        isSingleSelected
                          ? 'bg-[#FAF0EE] font-semibold text-[#8C211A]'
                          : 'text-[#2D1F1B] hover:bg-[#F3ECE2]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleDropdownRowClick(cat.name)}
                        className="flex min-w-0 flex-1 items-center gap-2.5 py-0.5 text-left"
                      >
                        {categoryMultiSelect && (
                          <input
                            type="checkbox"
                            readOnly
                            checked={isChecked}
                            className="pointer-events-none h-3.5 w-3.5 shrink-0 rounded accent-[#8C211A]"
                          />
                        )}
                        <span className="truncate">{cat.name}</span>
                      </button>

                      <span className="ml-2 shrink-0 rounded-md bg-[#EFE7DF] px-1.5 py-0.5 text-[12px] font-semibold text-[#5E4E48]">
                        {cat.count}
                      </span>
                    </div>
                  );
                })}

                {filteredDropdownCategories.length === 0 && (
                  <div className="py-6 text-center text-[13px] text-[#8E7D77]">
                    No categories match "{catSearch}"
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

          {/* Category Multi-select checkbox toggle */}
          <label
            title="Enable selecting multiple categories"
            className={`inline-flex h-8.5 shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3 text-[13px] font-medium transition select-none ${
              categoryMultiSelect
                ? 'border-[#8C211A] bg-[#FDF5F4] text-[#8C211A]'
                : 'border-[#E6DDD3] bg-[#F3ECE2] text-[#2E201C] hover:bg-[#F2EAE0]'
            }`}
          >
            <input
              type="checkbox"
              checked={categoryMultiSelect}
              onChange={(e) => onToggleCategoryMultiSelect(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-[#C8B9AA] accent-[#8C211A]"
            />
            <span>Multi-select</span>
          </label>
        </div>
      </div>

      {/* Row 3: Active Filter Summary Bar with Clear All Filters centered on right */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#EDE5DC] bg-[#F3ECE2] px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2 text-[13px]">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[#33231F]">
            <Filter className="h-3.5 w-3.5 shrink-0 text-[#7A6963]" />
            <span className="font-semibold whitespace-nowrap">
              Showing {filteredCount} dishes
            </span>
            <span className="text-[#7E6D67] whitespace-nowrap">
              (Filtered from {totalDishCount} total)
            </span>
          </div>

          {/* Smart Category Filter Chips: individual (1-3), grouped (4-17), or Exclusion chip (18-20) */}
          {!isAllItemsActive &&
            (isExclusionSummary ? (
              excludedCategories.map((excludedName) => (
                <span
                  key={`excl-${excludedName}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7C8C6] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]"
                >
                  <span className="text-[#7D6C66]">Excluding:</span>
                  <span className="font-semibold text-[#8C211A]">{excludedName}</span>
                  <button
                    type="button"
                    onClick={() => onToggleCategory(excludedName)}
                    className="text-[#8E7D77] hover:text-[#1F1411]"
                    aria-label={`Include ${excludedName} back`}
                    title={`Include ${excludedName} back`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))
            ) : selectedCategories.length <= 3 ? (
              selectedCategories.map((catName) => (
                <span
                  key={`cat-${catName}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]"
                >
                  <span className="text-[#7D6C66]">Category:</span>
                  <span className="font-semibold text-[#8C211A]">{catName}</span>
                  <button
                    type="button"
                    onClick={() =>
                      categoryMultiSelect
                        ? onToggleCategory(catName)
                        : onClearCategories()
                    }
                    className="text-[#8E7D77] hover:text-[#1F1411]"
                    aria-label={`Remove ${catName} filter`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
                <span className="text-[#7D6C66]">Categories:</span>
                <span className="font-semibold text-[#8C211A]">
                  {selectedCategories.length} selected
                </span>
                <button
                  type="button"
                  onClick={onClearCategories}
                  className="text-[#8E7D77] hover:text-[#1F1411]"
                  aria-label="Clear selected categories"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}

          {visibleOnly && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
              <span className="text-[#7D6C66]">Status:</span>
              <span className="font-semibold text-[#137447]">Visible on Menu</span>
              <button
                type="button"
                onClick={() => onVisibleOnlyChange(false)}
                className="text-[#8E7D77] hover:text-[#1F1411]"
                aria-label="Remove visibility filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {statusFilter !== 'All' && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
              <span className="text-[#7D6C66]">State:</span>
              <span className="font-semibold text-[#8C211A]">{statusFilter}</span>
              <button
                type="button"
                onClick={onClearStatusFilter}
                className="text-[#8E7D77] hover:text-[#1F1411]"
                aria-label="Remove status filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {menuType !== 'All Menus' && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
              <span className="text-[#7D6C66]">Menu:</span>
              <span className="font-semibold text-[#2E201C]">{menuType}</span>
              <button
                type="button"
                onClick={() => onMenuTypeChange('All Menus')}
                className="text-[#8E7D77] hover:text-[#1F1411]"
                aria-label="Remove menu type filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {channel !== 'All Channels' && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
              <span className="text-[#7D6C66]">Channel:</span>
              <span className="font-semibold text-[#2E201C]">{channel}</span>
              <button
                type="button"
                onClick={() => onChannelChange('All Channels')}
                className="text-[#8E7D77] hover:text-[#1F1411]"
                aria-label="Remove channel filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {dietaryFilter !== 'All' && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
              <span className="text-[#7D6C66]">Dietary:</span>
              <span className="font-semibold text-[#2E201C]">{dietaryFilter}</span>
              <button
                type="button"
                onClick={onClearDietary}
                className="text-[#8E7D77] hover:text-[#1F1411]"
                aria-label="Remove dietary filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {spiceFilter !== 'All' && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
              <span className="text-[#7D6C66]">Spice:</span>
              <span className="font-semibold text-[#2E201C]">{spiceFilter}</span>
              <button
                type="button"
                onClick={onClearSpiceFilter}
                className="text-[#8E7D77] hover:text-[#1F1411]"
                aria-label="Remove spice filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {searchQuery.trim() !== '' && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px] shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
              <span className="text-[#7D6C66]">Search:</span>
              <span className="font-semibold text-[#2E201C]">"{searchQuery.trim()}"</span>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-[#8E7D77] hover:text-[#1F1411]"
                aria-label="Clear search query"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>

        {/* Right-aligned, vertically centered Clear All Filters */}
        <div className="flex shrink-0 items-center justify-end sm:self-center">
          <button
            type="button"
            onClick={onClearAllFilters}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#E8C8C5] bg-[#F9ECEB] px-3 py-1.5 text-[13px] font-semibold text-[#8B2620] transition hover:bg-[#F3DFDD] sm:w-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Clear All Filters</span>
          </button>
        </div>
      </div>
    </section>
  );
}
