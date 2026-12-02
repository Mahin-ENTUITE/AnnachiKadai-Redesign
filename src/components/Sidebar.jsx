import React, { useState } from 'react';
import {
  LayoutGrid,
  UtensilsCrossed,
  ClipboardList,
  Users,
  CalendarCheck,
  Banknote,
  BarChart2,
  ShieldCheck,
  Type,
  ChevronDown,
  X,
} from 'lucide-react';
import { NAV_SECTIONS } from '../data/catalogData';

const ICON_MAP = {
  overview: LayoutGrid,
  menu: UtensilsCrossed,
  orders: ClipboardList,
  employees: Users,
  leave: CalendarCheck,
  payroll: Banknote,
  reports: BarChart2,
  admin: ShieldCheck,
  font: Type,
};

export default function Sidebar({ activeNav, onSelectNav, mobileOpen, onCloseMobile }) {
  const [expandedGroups, setExpandedGroups] = useState({ orders: true });

  const toggleGroup = (group) => {
    const nextOpen = !expandedGroups[group.id];
    setExpandedGroups((prev) => ({ ...prev, [group.id]: nextOpen }));
    if (nextOpen && group.children?.length && !activeNav.startsWith(`${group.id}-`)) {
      onSelectNav(group.children[0].id);
    }
  };

  const sidebarContent = (
    <aside className="flex h-full w-[248px] shrink-0 flex-col bg-[#1D0D0C] text-[#E6DAD5] select-none">
      {/* Brand Logo Area */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C43C29] to-[#8C2019] shadow-[0_2px_10px_rgba(196,60,41,0.35)] ring-1 ring-[#F5C58B]/25">
            <span className="font-display text-[15px] font-bold tracking-tight text-[#FDE8CA]">
              AK
            </span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-[17px] font-bold tracking-tight text-[#FAF3EC]">
              Annachi Kadai
            </div>
            <div className="mt-0.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#B79579] uppercase">
              Billing Console
            </div>
          </div>
        </div>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-[#B79579] hover:bg-white/10 hover:text-[#FAF4EB] lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation Sections */}
      <nav className="warm-scroll flex-1 overflow-y-auto px-3.5 py-2 space-y-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <div className="mb-1.5 px-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#8A706B] uppercase">
              {section.label}
            </div>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = ICON_MAP[item.icon];
                const hasChildren = Array.isArray(item.children) && item.children.length > 0;
                const isBranchActive =
                  hasChildren && item.children.some((c) => c.id === activeNav);
                const isActive = activeNav === item.id;
                const isExpanded = Boolean(expandedGroups[item.id]);

                if (hasChildren) {
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleGroup(item)}
                        aria-expanded={isExpanded}
                        className={`group flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[14.5px] font-medium transition-all ${
                          isBranchActive
                            ? 'bg-white/[0.08] font-semibold text-[#FAF3EC]'
                            : 'text-[#D6C7C2] hover:bg-white/[0.06] hover:text-[#FAF4EB]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <Icon
                            className={`h-[17px] w-[17px] shrink-0 transition-colors ${
                              isBranchActive
                                ? 'text-[#F4B89B]'
                                : 'text-[#9E8580] group-hover:text-[#E8DAD4]'
                            }`}
                            strokeWidth={isBranchActive ? 2.1 : 1.8}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#9E8580] transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <ul className="mt-1 ml-5 space-y-1 border-l border-white/12 pl-3">
                          {item.children.map((sub) => {
                            const subActive = activeNav === sub.id;
                            return (
                              <li key={sub.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectNav(sub.id);
                                    if (onCloseMobile) onCloseMobile();
                                  }}
                                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-left text-[14px] transition-all ${
                                    subActive
                                      ? 'bg-gradient-to-r from-[#99251E] to-[#861E18] font-semibold text-[#FAF4EB] shadow-[0_3px_10px_rgba(147,35,29,0.42)]'
                                      : 'text-[#CBBAB4] hover:bg-white/[0.06] hover:text-[#FAF4EB]'
                                  }`}
                                >
                                  <span
                                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                      subActive ? 'bg-[#FBF6EE]' : 'bg-[#8A706B]'
                                    }`}
                                  />
                                  <span className="truncate">{sub.label}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectNav(item.id);
                        if (onCloseMobile) onCloseMobile();
                      }}
                      className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[14.5px] font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-[#99251E] to-[#861E18] font-semibold text-[#FAF4EB] shadow-[0_3px_12px_rgba(147,35,29,0.45)]'
                          : 'text-[#D6C7C2] hover:bg-white/[0.06] hover:text-[#FAF4EB]'
                      }`}
                    >
                      <Icon
                        className={`h-[17px] w-[17px] shrink-0 transition-colors ${
                          isActive
                            ? 'text-[#FAF4EB]'
                            : 'text-[#9E8580] group-hover:text-[#E8DAD4]'
                        }`}
                        strokeWidth={isActive ? 2.1 : 1.8}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Engine Status Bar */}
      <div className="border-t border-white/[0.08] bg-[#160908] px-4 py-3.5">
        <div className="flex items-center justify-between text-[12.5px]">
          <div className="flex items-center gap-2 text-[#D3C4BF]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-medium tracking-tight">Chettinad Cloud Engine</span>
          </div>
          <span className="font-medium text-[#8C7570]">v3.4</span>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <div className="hidden lg:block lg:h-screen lg:sticky lg:top-0">
        {sidebarContent}
      </div>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full shadow-2xl">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
