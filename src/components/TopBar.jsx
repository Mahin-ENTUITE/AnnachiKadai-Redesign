import React, { useState, useRef, useEffect } from 'react';
import { Bell, ChevronDown, Store, Menu as MenuIcon, Check } from 'lucide-react';
import { BRANCHES } from '../data/catalogData';

export default function TopBar({
  selectedBranch,
  onSelectBranch,
  notifications,
  onMarkAllRead,
  onOpenMobileMenu,
}) {
  const [branchOpen, setBranchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const branchRef = useRef(null);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    function handleOutside(e) {
      if (branchRef.current && !branchRef.current.contains(e.target)) {
        setBranchOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-[62px] w-full items-center justify-between gap-2 border-b border-[#E2D7CA] bg-[#FBF6EE]/95 px-3 backdrop-blur-sm sm:px-7">
      {/* Left: Mobile toggle + POS Terminal Active Pill */}
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DFD3C5] bg-[#F3ECE2] text-[#3B2A26] hover:bg-[#EAE1D6] lg:hidden"
          aria-label="Open navigation menu"
        >
          <MenuIcon className="h-4 w-4" />
        </button>

        <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#DFD3C5] bg-[#F4EDE3] px-3.5 py-1.5 text-[13px] font-medium text-[#3A2B27] shadow-[0_1px_2px_rgba(31,20,17,0.03)] md:inline-flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <Store className="h-3.5 w-3.5 text-[#6D5B55]" />
          <span>POS Terminal Active</span>
        </div>
      </div>

      {/* Right: Branch Switcher + Notifications + User Profile */}
      <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-4">
        {/* Branch selector */}
        <div className="relative" ref={branchRef}>
          <button
            type="button"
            onClick={() => setBranchOpen((prev) => !prev)}
            className="inline-flex max-w-[185px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] px-2.5 py-1.5 text-[13.5px] transition hover:border-[#D4C5B6] hover:bg-[#F5EFE8] sm:max-w-none sm:gap-2 sm:px-3"
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 md:hidden"
              title="POS Terminal Active"
            />
            <Store className="hidden h-3.5 w-3.5 shrink-0 text-[#8C211A] sm:inline-block" />
            <span className="hidden font-semibold text-[#231512] sm:inline">
              {selectedBranch.brand}
            </span>
            <span className="truncate text-[#5F4F4A]">{selectedBranch.location}</span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#7E6E68]" />
          </button>

          {branchOpen && (
            <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-[#DFD3C5] bg-[#FBF6EE] p-1.5 shadow-xl">
              <div className="px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#8C7A74] uppercase">
                Switch Outlet Terminal
              </div>
              {BRANCHES.map((branch) => {
                const active = branch.id === selectedBranch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => {
                      onSelectBranch(branch);
                      setBranchOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13.5px] transition ${
                      active
                        ? 'bg-[#FAF2EE] font-semibold text-[#8C211A]'
                        : 'text-[#33231F] hover:bg-[#F3ECE2]'
                    }`}
                  >
                    <div>
                      <div className="font-semibold">{branch.location}</div>
                      <div className="text-[12px] text-[#8A7872]">
                        {branch.brand} • {branch.code}
                      </div>
                    </div>
                    {active && <Check className="h-4 w-4 text-[#8C211A]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD3C5] bg-[#F3ECE2] text-[#4C3B36] transition hover:bg-[#EAE1D6]"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8C211A] px-1 text-[11px] font-bold text-[#FAF4EB] ring-2 ring-[#FBF6EE]">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute -right-11 mt-2 w-80 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-[#DFD3C5] bg-[#FBF6EE] p-3 shadow-xl sm:right-0">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-[13.5px] font-bold text-[#221512]">
                  Kitchen &amp; POS Alerts
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-[12px] font-semibold text-[#8C211A] hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="space-y-1.5">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-xl border p-2.5 text-[13px] ${
                      n.unread
                        ? 'border-[#EEDBD8] bg-[#FDF7F6]'
                        : 'border-[#EFE9E2] bg-[#FAF7F4]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-[#231512]">{n.title}</span>
                      <span className="shrink-0 text-[11.5px] text-[#8E7B74]">{n.time}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#6E5C56]">{n.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2.5 pl-1">
          <div className="hidden text-right leading-tight sm:block">
            <div className="text-[14px] font-semibold text-[#1F1411]">Mahin</div>
            <div className="text-[10.5px] font-semibold tracking-[0.08em] text-[#8B7872] uppercase">
              Super Admin
            </div>
          </div>
          <img
            src="/images/mahin-avatar.jpg"
            alt="Mahin"
            className="h-9 w-9 rounded-full border border-[#E3D7CB] object-cover shadow-sm"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      </div>
    </header>
  );
}
