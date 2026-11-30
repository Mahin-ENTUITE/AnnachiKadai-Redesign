import React, { useState } from 'react';
import {
  Search,
  Plus,
  User,
  Phone,
  StickyNote,
  CheckCircle2,
  Type,
  ArrowUpRight,
} from 'lucide-react';

const PLAYFAIR_FONT_STACK = '"Playfair Display", Georgia, Cambria, "Times New Roman", serif';

const SAMPLE_METRICS = [
  {
    label: 'Live Catalog Items',
    value: '128 Dishes',
    meta: 'Chennai Central • Standard Sheet',
  },
  {
    label: "Today's Catering",
    value: '$645.00',
    meta: '4 Trays • Villa Montalvo Banquet',
  },
  {
    label: 'Avg Kitchen Prep',
    value: '38 Mins',
    meta: 'Dine-in & Event Pass Synced',
  },
];

const SAMPLE_DISHES = [
  {
    code: 'NVS-014',
    name: 'Chettinad Chicken 65',
    description: 'Marinated overnight in crushed peppercorns, Guntur red chilies & curry leaves.',
    category: 'Non-Veg Starters',
    portion: 'Full Tray (22–25 Guests)',
    price: 160,
    status: 'Active',
  },
  {
    code: 'BIR-002',
    name: 'Dindigul Mutton Biryani',
    description: 'Short grain Seeraga Samba rice slow dum-cooked with tender goat cuts.',
    category: 'Biryani & Pulao',
    portion: '1/2 Tray (10–12 Guests)',
    price: 105,
    status: 'Active',
  },
  {
    code: 'CHY-009',
    name: 'Paneer Tikka Makhani',
    description: 'Tandoor charred cottage cheese cubes folded in cashew-tomato satin gravy.',
    category: 'Chettinad Curries',
    portion: '1/4 Tray (5–7 Guests)',
    price: 38,
    status: 'Draft',
  },
];

/**
 * Sample page rendering both display headings and secondary UI text in Playfair Display
 * using the same compact Annachi Kadai layout for direct comparison against DM Sans.
 */
export default function PlayfairPreviewPage({ onOpenMenu }) {
  const [sampleSearch, setSampleSearch] = useState('');
  const [customerName, setCustomerName] = useState('Priya Sundaram');
  const [customerPhone, setCustomerPhone] = useState('+1 (408) 789-2140');
  const [kitchenNote, setKitchenNote] = useState('Extra curry leaves & medium spice');

  const visibleDishes = SAMPLE_DISHES.filter((dish) => {
    const q = sampleSearch.trim().toLowerCase();
    if (!q) return true;
    return `${dish.name} ${dish.category} ${dish.code}`.toLowerCase().includes(q);
  });

  return (
    <div
      style={{
        fontFamily: PLAYFAIR_FONT_STACK,
        '--font-sans': PLAYFAIR_FONT_STACK,
      }}
      className="space-y-5"
    >
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.11em] uppercase">
            <span className="text-[#8E7B74]">Typography Preview</span>
            <span className="text-[#B9A79E]">/</span>
            <span className="text-[#8C211A]">All-Playfair Display Sample</span>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[29px] leading-none font-bold tracking-tight text-[#1D120F] sm:text-[32px]">
              Dishes &amp; Catalog
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2BFB0] bg-[#FEF1EA] px-3 py-1 text-[11.5px] font-semibold text-[#8C211A]">
              <Type className="h-3.5 w-3.5" />
              <span>Title: Playfair Display + Body: Playfair Display</span>
            </span>
          </div>

          <p className="mt-2 text-[13px] text-[#6E5D57]">
            Manage Annachi Kadai dining dishes, live branch pricing, and catering ticket workflows. (Playfair Display • Weights 400, 500, 600, 700)
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenMenu}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#DFD5CA] bg-[#FBF6EE] px-3.5 py-2 text-[12px] font-semibold text-[#2C1E1B] shadow-[0_1px_2px_rgba(31,20,17,0.03)] transition hover:border-[#8C211A] hover:text-[#8C211A] lg:self-auto"
        >
          <span>Compare with Dishes &amp; Catalog (DM Sans)</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {SAMPLE_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-4 shadow-[0_1px_3px_rgba(31,20,17,0.03)]"
          >
            <div className="text-[10.5px] font-bold tracking-[0.09em] text-[#7D6C66] uppercase">
              {metric.label}
            </div>
            <div className="font-display mt-1.5 text-[24px] leading-tight font-bold tabular-nums text-[#1D120F]">
              {metric.value}
            </div>
            <div className="mt-1 text-[12px] font-medium text-[#6E5D57]">{metric.meta}</div>
          </div>
        ))}
      </div>

      {/* Main 2-Column Preview */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 xl:items-start">
        {/* Left: Compact Catalog Table Sample */}
        <section className="overflow-hidden rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] shadow-[0_1px_3px_rgba(31,20,17,0.03)] xl:col-span-7">
          <div className="flex flex-col justify-between gap-3 border-b border-[#EFE9E2] px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-[19px] font-bold text-[#1D120F]">
                Signature Menu Sample
              </h2>
              <p className="text-[12px] text-[#7D6C66]">
                Showing 3 sample items across table headers, dish copy, and tabular pricing.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8C7A74]" />
                <input
                  type="text"
                  value={sampleSearch}
                  onChange={(e) => setSampleSearch(e.target.value)}
                  placeholder="Filter 3 dishes..."
                  className="h-9 w-40 rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] pr-2.5 pl-8 text-[12px] font-medium text-[#1D120F] placeholder-[#8E7D77] focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none sm:w-44"
                />
              </div>
              <button
                type="button"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#8C211A] px-3.5 py-2 text-[12px] font-semibold text-[#FAF4EB] shadow-sm transition hover:bg-[#761913]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Dish</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-[#EFE9E2] bg-[#F3ECE2] text-[10.5px] font-bold tracking-[0.08em] text-[#6E5D57] uppercase">
                <tr>
                  <th className="px-5 py-3">Dish &amp; Description</th>
                  <th className="px-4 py-3">Section</th>
                  <th className="px-4 py-3 text-right">Tray Rate</th>
                  <th className="px-5 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9E2] text-[12.5px]">
                {visibleDishes.map((dish) => (
                  <tr key={dish.code} className="transition hover:bg-[#F7F0E7]">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#F3ECE2] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#7D6C66]">
                          {dish.code}
                        </span>
                        <span className="font-bold text-[#1D120F]">{dish.name}</span>
                      </div>
                      <p className="mt-1 text-[11.5px] leading-snug text-[#6E5D57]">
                        {dish.description}
                      </p>
                      <div className="mt-1 text-[11px] font-medium text-[#8E7B74]">
                        {dish.portion}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top font-medium text-[#4E3F3A]">
                      {dish.category}
                    </td>
                    <td className="px-4 py-3.5 align-top text-right font-bold tabular-nums text-[#1D120F]">
                      ${dish.price.toFixed(2)}
                    </td>
                    <td className="px-5 py-3.5 align-top text-right">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          dish.status === 'Active'
                            ? 'bg-[#D8F5E5] text-[#116944]'
                            : 'bg-[#FEF3C7] text-[#92400E]'
                        }`}
                      >
                        {dish.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {visibleDishes.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-6 text-center text-[12.5px] text-[#7D6C66]">
                      No sample dishes match &ldquo;{sampleSearch}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right: Mini Catering Ticket Form Sample */}
        <aside className="overflow-hidden rounded-2xl border border-[#E2BFB0] border-t-[3px] border-t-[#8C211A] bg-[#FEF1EA] shadow-[0_6px_22px_rgba(140,33,26,0.08)] xl:col-span-5">
          <div className="flex items-center justify-between border-b border-[#E7C6B6] bg-[#F9E1D5] px-5 py-3.5">
            <div>
              <div className="text-[10px] font-bold tracking-[0.11em] text-[#8C211A] uppercase">
                Catering Ticket Preview
              </div>
              <h2 className="font-display text-[20px] leading-tight font-bold text-[#1D120F]">
                Catering Order
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D8F5E5] px-2.5 py-0.5 text-[10.5px] font-bold text-[#116944]">
              <CheckCircle2 className="h-3 w-3" />
              Ready
            </span>
          </div>

          <div className="space-y-3.5 bg-[#F8E4D9] p-4">
            <div className="space-y-2.5 rounded-xl border border-[#E5C3B3] bg-[#FEF1EA] p-3.5">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-[#1D120F] uppercase">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8C211A] text-[10px] font-bold text-[#FAF4EB]">
                  01
                </span>
                <span>Customer &amp; Note Sample</span>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#73564E]">
                  Customer Name *
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#85645B]" />
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] pr-3 pl-9 text-[12.5px] font-medium text-[#1D120F] focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#73564E]">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#85645B]" />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] pr-3 pl-9 text-[12.5px] font-medium text-[#1D120F] focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#73564E]">
                  Kitchen Preparation Note
                </label>
                <div className="relative">
                  <StickyNote className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#85645B]" />
                  <input
                    type="text"
                    value={kitchenNote}
                    onChange={(e) => setKitchenNote(e.target.value)}
                    className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] pr-3 pl-9 text-[12px] font-medium text-[#1D120F] focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2.5 rounded-xl border border-[#E2B5A1] bg-[#FBD9C9] p-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-[12px] font-bold tracking-[0.06em] text-[#8C211A] uppercase">
                  Estimated Total
                </span>
                <span className="font-display text-[22px] leading-none font-bold tabular-nums text-[#8C211A]">
                  $303.00
                </span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[#7A2E25]">
                Estimated catering total for 3 sample trays. Compare letter legibility across body copy, numerals, and button weights.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className="rounded-xl border border-[#D8A894] bg-[#FEF1EA] px-3 py-2 text-[12px] font-semibold text-[#2C1E1B] transition hover:border-[#8C211A] hover:bg-[#F9E1D5]"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  className="rounded-xl bg-[#8C211A] px-3 py-2 text-[12px] font-semibold text-[#FAF4EB] shadow-sm transition hover:bg-[#761913]"
                >
                  Send to Kitchen
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Weight Specimen Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] px-5 py-3 text-[12.5px] text-[#352622]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-normal">400 Regular • Fresh masala</span>
          <span className="font-medium">500 Medium • Villa Montalvo</span>
          <span className="font-semibold">600 Semibold • Catering Ticket</span>
          <span className="font-bold">700 Bold • $160.00 Full Tray</span>
        </div>
        <span className="text-[11.5px] font-semibold tabular-nums text-[#8C211A]">
          0123456789 • $303.00
        </span>
      </div>
    </div>
  );
}
