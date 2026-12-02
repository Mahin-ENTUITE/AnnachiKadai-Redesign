import React, { useState, useRef, useEffect } from 'react';
import { SlidersHorizontal, Columns3, Download, Check } from 'lucide-react';

export default function TableToolbar({
  dietaryFilter,
  onDietaryChange,
  spiceFilter,
  onSpiceChange,
  statusFilter,
  onStatusFilterChange,
  visibleColumns,
  onToggleColumn,
  onExportCsv,
}) {
  const [advOpen, setAdvOpen] = useState(false);
  const [colsOpen, setColsOpen] = useState(false);
  const advRef = useRef(null);
  const colsRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (advRef.current && !advRef.current.contains(e.target)) setAdvOpen(false);
      if (colsRef.current && !colsRef.current.contains(e.target)) setColsOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const hasAdvancedActive =
    dietaryFilter !== 'All' || spiceFilter !== 'All' || statusFilter !== 'All';

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Advanced Filters */}
      <div className="relative" ref={advRef}>
        <button
          type="button"
          onClick={() => setAdvOpen((p) => !p)}
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[13.5px] font-medium transition ${
            hasAdvancedActive
              ? 'border-[#8C211A] bg-[#FDF5F4] text-[#8C211A]'
              : 'border-[#E3D9CE] bg-[#FBF6EE] text-[#2F211D] hover:bg-[#F6F0E9]'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Advanced Filters</span>
          {hasAdvancedActive && (
            <span className="h-1.5 w-1.5 rounded-full bg-[#8C211A]" />
          )}
        </button>

        {advOpen && (
          <div className="absolute left-0 z-30 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#E6DDD3] bg-[#FBF6EE] p-4 shadow-xl space-y-3.5">
            <div>
              <div className="mb-1.5 text-[12px] font-semibold tracking-wider text-[#7A6963] uppercase">
                Dietary Preference
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {['All', 'Veg', 'Non-Veg', 'Unstated'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onDietaryChange(opt)}
                    className={`rounded-lg border py-1.5 text-[13px] font-medium transition ${
                      dietaryFilter === opt
                        ? 'border-[#8C211A] bg-[#8C211A] text-[#FAF4EB]'
                        : 'border-[#E6DDD3] bg-[#F3ECE2] text-[#352622] hover:bg-[#F2EAE0]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-[12px] font-semibold tracking-wider text-[#7A6963] uppercase">
                Catalog State
              </div>
              <div className="flex flex-col gap-1">
                {['All', 'Active on Menu', 'Out of Stock'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onStatusFilterChange(opt)}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] ${
                      statusFilter === opt
                        ? 'bg-[#FAF0EE] font-semibold text-[#8C211A]'
                        : 'text-[#352622] hover:bg-[#F3ECE2]'
                    }`}
                  >
                    <span>{opt}</span>
                    {statusFilter === opt && <Check className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-[12px] font-semibold tracking-wider text-[#7A6963] uppercase">
                Spice Profile
              </div>
              <div className="flex gap-1.5">
                {['All', 'Mild', 'Medium', 'Hot'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onSpiceChange(opt)}
                    className={`flex-1 rounded-lg border py-1.5 text-[12.5px] font-medium transition ${
                      spiceFilter === opt
                        ? 'border-[#8C211A] bg-[#8C211A] text-[#FAF4EB]'
                        : 'border-[#E6DDD3] bg-[#F3ECE2] text-[#352622] hover:bg-[#F2EAE0]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filter Columns */}
      <div className="relative" ref={colsRef}>
        <button
          type="button"
          onClick={() => setColsOpen((p) => !p)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E3D9CE] bg-[#FBF6EE] px-3.5 py-2 text-[13.5px] font-medium text-[#2F211D] transition hover:bg-[#F6F0E9]"
        >
          <Columns3 className="h-3.5 w-3.5 text-[#7A6963]" />
          <span>Filter Columns</span>
        </button>

        {colsOpen && (
          <div className="absolute right-0 z-30 mt-2 w-56 rounded-2xl border border-[#E6DDD3] bg-[#FBF6EE] p-2 shadow-xl sm:right-auto sm:left-0">
            <div className="px-2.5 py-1.5 text-[11.5px] font-semibold tracking-wider text-[#7E6D67] uppercase">
              Toggle Table Columns
            </div>
            {[
              { key: 'section', label: 'Section' },
              { key: 'portion', label: 'Portion' },
              { key: 'dietary', label: 'Dietary' },
              { key: 'price', label: 'Base Price' },
              { key: 'status', label: 'Catalog State' },
            ].map((col) => (
              <label
                key={col.key}
                className="flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-[13.5px] text-[#2B1D1A] hover:bg-[#F3ECE2]"
              >
                <span>{col.label}</span>
                <input
                  type="checkbox"
                  checked={visibleColumns[col.key]}
                  onChange={() => onToggleColumn(col.key)}
                  className="h-4 w-4 rounded accent-[#8C211A]"
                />
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Export CSV */}
      <button
        type="button"
        onClick={onExportCsv}
        className="inline-flex items-center gap-2 rounded-xl border border-[#E3D9CE] bg-[#FBF6EE] px-3.5 py-2 text-[13.5px] font-medium text-[#2F211D] transition hover:bg-[#F6F0E9]"
      >
        <Download className="h-3.5 w-3.5 text-[#7A6963]" />
        <span>Export CSV</span>
      </button>
    </div>
  );
}
