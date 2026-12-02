import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  ChevronsUpDown,
  ExternalLink,
  Filter,
  RotateCcw,
  X,
  Plus,
  Lock,
  CheckCircle2,
  ClipboardList,
  XCircle,
  Banknote,
  Ban,
  CreditCard,
} from 'lucide-react';
import {
  ORDER_STATUS_OPTIONS,
  ORDER_CARD_OPTIONS,
  ORDER_BRANCH_OPTIONS,
} from '../data/ordersData';
import TablePagination from './TablePagination';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AK';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function StatusBadge({ status, compact = false }) {
  const paddingClass = compact ? 'px-2.5 py-0.5 text-[11.5px]' : 'px-3 py-1 text-[12.5px]';
  if (status === 'Confirmed') {
    return (
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#D8F5E5] font-semibold text-[#116944] ${paddingClass}`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A]" />
        Confirmed
      </span>
    );
  }
  if (status === 'Withdrawn') {
    return (
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FCE4E6] font-semibold text-[#A11D2E] ${paddingClass}`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" />
        Withdrawn
      </span>
    );
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#EFEAE4] font-semibold text-[#5C4D48] ${paddingClass}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E7D77]" />
      Draft
    </span>
  );
}

function PaymentBadge({ paymentStatus, compact = false }) {
  const sizeClass = compact ? 'px-2.5 py-0.5 text-[11.5px]' : 'px-2.5 py-0.5 text-[12.5px]';
  if (paymentStatus === 'Paid') {
    return (
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#D8F5E5] font-semibold text-[#116944] ${sizeClass}`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A]" />
        Paid
      </span>
    );
  }
  if (paymentStatus === 'Unpaid') {
    return (
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FCE4E6] font-semibold text-[#A11D2E] ${sizeClass}`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" />
        Unpaid
      </span>
    );
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#EFEAE4] font-semibold text-[#5C4D48] ${sizeClass}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E7D77]" />
      Not billed
    </span>
  );
}

function OrderDetailModal({
  order,
  onClose,
  onConfirmOrder,
  onWithdrawOrder,
  onMarkPaid,
  onUpdateDraftCustomer,
}) {
  const [customerInput, setCustomerInput] = useState('');
  const [confirmWithdraw, setConfirmWithdraw] = useState(false);

  useEffect(() => {
    if (order) {
      setCustomerInput(order.customer || '');
      setConfirmWithdraw(false);
    }
  }, [order]);

  useEffect(() => {
    if (!order) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [order, onClose]);

  if (!order) return null;

  const isDraft = order.status === 'Draft';
  const isConfirmed = order.status === 'Confirmed';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Order ${order.id} details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
    >
      <div onClick={onClose} className="fixed inset-0" />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#E6DDD3] bg-[#FBF6EE] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EFE9E2] bg-[#F3ECE2] px-6 py-4">
          <div>
            <div className="text-[11.5px] font-bold tracking-wider text-[#8C211A] uppercase">
              {order.brand} — {order.branch}
            </div>
            <div className="mt-0.5 flex items-center gap-2.5">
              <h2 className="font-display text-xl font-bold text-[#1D120F]">
                {order.id}
              </h2>
              <StatusBadge status={order.status} />
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order details"
            className="rounded-xl p-2 text-[#7D6C66] hover:bg-[#EFE7DF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="warm-scroll max-h-[75vh] overflow-y-auto p-6 space-y-4 text-[14px]">
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#EDE5DC] bg-[#F3ECE2] p-3.5 sm:grid-cols-4">
            <div>
              <div className="text-[11.5px] font-semibold text-[#7D6C66] uppercase">
                Card
              </div>
              <div className="mt-0.5 font-semibold text-[#1F1411]">{order.card}</div>
            </div>
            <div>
              <div className="text-[11.5px] font-semibold text-[#7D6C66] uppercase">
                Customer
              </div>
              <div className="mt-0.5 font-semibold text-[#1F1411]">{order.customer}</div>
            </div>
            <div>
              <div className="text-[11.5px] font-semibold text-[#7D6C66] uppercase">
                Payment
              </div>
              <div className="mt-0.5">
                <PaymentBadge paymentStatus={order.paymentStatus} />
              </div>
            </div>
            <div>
              <div className="text-[11.5px] font-semibold text-[#7D6C66] uppercase">
                Taken
              </div>
              <div className="mt-0.5 text-[13px] font-medium text-[#352622]">
                {order.takenLabel}
              </div>
            </div>
          </div>

          {isDraft && (
            <div className="flex flex-col gap-2 rounded-xl border border-[#E5DCD2] bg-[#FBF6EE] p-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className="mb-1 block text-[12px] font-semibold text-[#5C4D48]">
                  Customer Name (Draft editable)
                </label>
                <input
                  value={customerInput}
                  onChange={(e) => setCustomerInput(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#E3D9CE] bg-[#F3ECE2] px-3 text-[13.5px] focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => onUpdateDraftCustomer(order.id, customerInput)}
                className="h-9 rounded-lg border border-[#DFD5CA] bg-[#F5EFE8] px-3.5 text-[13px] font-semibold text-[#2C1E1B] hover:bg-[#ECE3D8]"
              >
                Update Draft
              </button>
            </div>
          )}

          {isConfirmed && (
            <div className="flex items-center gap-2 rounded-xl border border-[#D3EAD9] bg-[#F3FBF6] px-3.5 py-2.5 text-[13px] font-medium text-[#116944]">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>
                This order is confirmed and frozen from the card pricing sheet. It can only be withdrawn.
              </span>
            </div>
          )}

          {/* Ordered Items */}
          <div className="overflow-hidden rounded-xl border border-[#E2D7CA]">
            <div className="bg-[#EAE4DD] px-4 py-2 text-[11.5px] font-bold tracking-wider text-[#6A5A54] uppercase">
              Ordered Items ({order.orderedItems})
            </div>
            <div className="divide-y divide-[#EFE9E2]">
              {order.items.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex items-center justify-between gap-3 px-4 py-2.5"
                >
                  <div>
                    <div className="font-semibold text-[#1F1411]">{item.name}</div>
                    <div className="text-[12.5px] text-[#7D6C66]">
                      {item.unit} • Qty {item.qty}
                    </div>
                    {item.note && (
                      <div className="mt-0.5 text-[12px] font-medium text-[#8C211A]">
                        Note: {item.note}
                      </div>
                    )}
                  </div>
                  <div className="font-semibold tabular-nums text-[#1F1411]">
                    ${(item.qty * item.unitPrice).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-[#E2D7CA] bg-[#F3ECE2] px-4 py-3">
              <span className="text-[13px] font-semibold text-[#5C4D48] uppercase">
                Subtotal
              </span>
              <span className="text-[16px] font-bold tabular-nums text-[#1D120F]">
                ${Number(order.subtotal).toFixed(2)}
              </span>
            </div>
          </div>

          {order.paymentStatus === 'Paid' && order.paidBy && (
            <div className="text-right text-[13px] text-[#6E5D57]">
              Paid ${Number(order.paidAmount).toFixed(2)} • collected by{' '}
              <span className="font-semibold text-[#2C1E1B]">{order.paidBy}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#EFE9E2] bg-[#F3ECE2] px-6 py-3.5">
          {isDraft && (
            <button
              type="button"
              onClick={() => onConfirmOrder(order.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#8C211A] px-4 py-2 text-[13.5px] font-semibold text-[#FAF4EB] shadow-sm hover:bg-[#751913]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Confirm Order
            </button>
          )}
          {isConfirmed && order.paymentStatus === 'Unpaid' && (
            <button
              type="button"
              onClick={() => onMarkPaid(order.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#116944] px-4 py-2 text-[13.5px] font-semibold text-[#FAF4EB] shadow-sm hover:bg-[#0D5436]"
            >
              <CreditCard className="h-3.5 w-3.5" />
              Mark Paid
            </button>
          )}
          {isConfirmed && !confirmWithdraw && (
            <button
              type="button"
              onClick={() => setConfirmWithdraw(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8C8C5] bg-[#FDF5F6] px-4 py-2 text-[13.5px] font-semibold text-[#A11D2E] hover:bg-[#FCE4E6]"
            >
              <Ban className="h-3.5 w-3.5" />
              Withdraw Order
            </button>
          )}
          {isConfirmed && confirmWithdraw && (
            <div className="flex items-center gap-2 rounded-xl border border-[#E8C8C5] bg-[#FDF5F6] px-3 py-1.5">
              <span className="text-[13px] font-semibold text-[#8C1D2B]">
                Withdraw frozen order?
              </span>
              <button
                type="button"
                onClick={() => {
                  onWithdrawOrder(order.id);
                  setConfirmWithdraw(false);
                }}
                className="rounded-lg bg-[#A11D2E] px-2.5 py-1 text-[12.5px] font-semibold text-[#FAF4EB] hover:bg-[#861524]"
              >
                Confirm Withdraw
              </button>
              <button
                type="button"
                onClick={() => setConfirmWithdraw(false)}
                className="rounded-lg border border-[#DFD5CA] bg-[#FBF6EE] px-2 py-1 text-[12.5px] font-medium text-[#4E3F3A]"
              >
                Keep
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#DFD5CA] bg-[#FBF6EE] px-4 py-2 text-[13.5px] font-semibold text-[#2C1E1B] hover:bg-[#F2EAE0]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function OrdersPage({
  orders,
  onOpenCateringOrder,
  onConfirmOrder,
  onWithdrawOrder,
  onMarkPaid,
  onUpdateDraftCustomer,
}) {
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [paymentFilter, setPaymentFilter] = useState('All Payments');
  const [cardFilter, setCardFilter] = useState('All Cards');
  const [branchFilter, setBranchFilter] = useState('All Branches');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortDesc, setSortDesc] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) || null,
    [orders, selectedOrderId]
  );

  const orderMetrics = useMemo(() => {
    let confirmed = 0;
    let draft = 0;
    let cancelled = 0;
    let confirmedRevenue = 0;
    for (const o of orders) {
      if (o.status === 'Confirmed') {
        confirmed += 1;
        confirmedRevenue += Number(o.subtotal) || 0;
      } else if (o.status === 'Draft') {
        draft += 1;
      } else if (o.status === 'Withdrawn' || o.status === 'Cancelled') {
        cancelled += 1;
      }
    }
    return {
      confirmed,
      draft,
      cancelled,
      confirmedRevenueFormatted: confirmedRevenue.toLocaleString('en-US', {
        minimumFractionDigits: Number.isInteger(confirmedRevenue) ? 0 : 2,
        maximumFractionDigits: 2,
      }),
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = orders.filter((order) => {
      if (statusFilter !== 'All Statuses' && order.status !== statusFilter) {
        return false;
      }
      if (paymentFilter !== 'All Payments' && order.paymentStatus !== paymentFilter) {
        return false;
      }
      if (cardFilter !== 'All Cards' && order.card !== cardFilter) {
        return false;
      }
      if (branchFilter !== 'All Branches' && order.branch !== branchFilter) {
        return false;
      }
      if (q) {
        const haystack = `${order.id} ${order.card} ${order.branch} ${order.customer} ${order.status} ${order.paymentStatus}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const diff = new Date(a.takenAt).getTime() - new Date(b.takenAt).getTime();
      return sortDesc ? -diff : diff;
    });
  }, [orders, statusFilter, paymentFilter, cardFilter, branchFilter, searchQuery, sortDesc]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedOrders = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }, [filteredOrders, safeCurrentPage, pageSize]);

  const handleClearAll = () => {
    setStatusFilter('All Statuses');
    setPaymentFilter('All Payments');
    setCardFilter('All Cards');
    setBranchFilter('All Branches');
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <div className="space-y-5">
      {/* Page Header Row (Aligned with Menu Page Theme) */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.11em] uppercase">
            <span className="text-[#8E7B74]">Order Management</span>
            <span className="text-[#B9A79E]">/</span>
            <span className="text-[#8C211A]">Kitchen Orders</span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[29px] leading-none font-bold tracking-tight text-[#1D120F] sm:text-[32px]">
              Orders
            </h1>
            <span className="inline-flex items-center rounded-full bg-[#EFE7DF] px-3 py-1 text-[12.5px] font-semibold text-[#5E4E48]">
              {orders.length} Total Orders
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#6E5D57]">
            Orders are priced from the card, at the branch they are taken. A draft can still be changed; a confirmed order is frozen, and can only be withdrawn.
          </p>
        </div>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onOpenCateringOrder}
            className="inline-flex items-center gap-2 rounded-xl bg-[#8C211A] px-4 py-2.5 text-[14px] font-semibold text-[#FAF4EB] shadow-[0_3px_10px_rgba(140,33,26,0.28)] transition hover:bg-[#761913]"
          >
            <Plus className="h-4 w-4" />
            <span>New catering order</span>
          </button>
        </div>
      </div>

      {/* Summary Metric Cards (Above Filter) */}
      <section
        aria-label="Order summary metrics"
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
      >
        <button
          type="button"
          onClick={() => {
            setStatusFilter((prev) => (prev === 'Confirmed' ? 'All Statuses' : 'Confirmed'));
            setCurrentPage(1);
          }}
          className={`flex items-center gap-3.5 rounded-2xl border bg-[#FBF6EE] px-5 py-4 text-left shadow-[0_1px_3px_rgba(31,20,17,0.03)] transition ${
            statusFilter === 'Confirmed'
              ? 'border-[#117A4B]/50 ring-1 ring-[#117A4B]/20'
              : 'border-[#E2D7CA] hover:border-[#D4C5B6]'
          }`}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAFBF1] text-[#117A4B]">
            <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="text-[20px] font-bold tabular-nums text-[#1D120F]">
              {orderMetrics.confirmed}
            </div>
            <div className="mt-0.5 text-[13.5px] font-medium text-[#7D6C66]">
              Confirmed Orders
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter((prev) => (prev === 'Draft' ? 'All Statuses' : 'Draft'));
            setPaymentFilter('All Payments');
            setCurrentPage(1);
          }}
          className={`flex items-center gap-3.5 rounded-2xl border bg-[#FBF6EE] px-5 py-4 text-left shadow-[0_1px_3px_rgba(31,20,17,0.03)] transition ${
            statusFilter === 'Draft'
              ? 'border-[#8C7A74] ring-1 ring-[#8C7A74]/25'
              : 'border-[#E2D7CA] hover:border-[#D4C5B6]'
          }`}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3EFEA] text-[#5C4D48]">
            <ClipboardList className="h-5 w-5" strokeWidth={1.9} />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="text-[20px] font-bold tabular-nums text-[#1D120F]">
              {orderMetrics.draft}
            </div>
            <div className="mt-0.5 text-[13.5px] font-medium text-[#7D6C66]">
              Draft Orders
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter((prev) => (prev === 'Withdrawn' ? 'All Statuses' : 'Withdrawn'));
            setPaymentFilter('All Payments');
            setCurrentPage(1);
          }}
          className={`flex items-center gap-3.5 rounded-2xl border bg-[#FBF6EE] px-5 py-4 text-left shadow-[0_1px_3px_rgba(31,20,17,0.03)] transition ${
            statusFilter === 'Withdrawn'
              ? 'border-[#A11D2E]/50 ring-1 ring-[#A11D2E]/20'
              : 'border-[#E2D7CA] hover:border-[#D4C5B6]'
          }`}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDE8E8] text-[#A11D2E]">
            <XCircle className="h-5 w-5" strokeWidth={2} />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="text-[20px] font-bold tabular-nums text-[#1D120F]">
              {orderMetrics.cancelled}
            </div>
            <div className="mt-0.5 text-[13.5px] font-medium text-[#7D6C66]">
              Cancelled Orders
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            const next = paymentFilter === 'Paid' ? 'All Payments' : 'Paid';
            setPaymentFilter(next);
            if (next === 'Paid' && (statusFilter === 'Draft' || statusFilter === 'Withdrawn')) {
              setStatusFilter('All Statuses');
            }
            setCurrentPage(1);
          }}
          className={`flex items-center gap-3.5 rounded-2xl border bg-[#FBF6EE] px-5 py-4 text-left shadow-[0_1px_3px_rgba(31,20,17,0.03)] transition ${
            paymentFilter === 'Paid'
              ? 'border-[#9A4D1A]/55 ring-1 ring-[#9A4D1A]/20'
              : 'border-[#E2D7CA] hover:border-[#D4C5B6]'
          }`}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEADB] text-[#9A4D1A]">
            <Banknote className="h-5 w-5" strokeWidth={1.9} />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="text-[20px] font-bold tabular-nums text-[#1D120F]">
              ${orderMetrics.confirmedRevenueFormatted}
            </div>
            <div className="mt-0.5 text-[13.5px] font-medium text-[#7D6C66]">
              Confirmed Revenue
            </div>
          </div>
        </button>
      </section>

      {/* Filter Bar Card (Aligned with Menu FilterPanel) */}
      <section className="rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-4 shadow-[0_1px_3px_rgba(31,20,17,0.03)] space-y-3.5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* Status Select */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by order status"
              className="h-10 w-full appearance-none rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-8 pl-3.5 text-[13.5px] font-medium text-[#2A1C18] transition hover:border-[#D4C5B6] focus:border-[#93231D] focus:outline-none"
            >
              {ORDER_STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All Statuses' ? 'Status: All' : opt}
                </option>
              ))}
            </select>
            <ChevronsUpDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8A7872]" />
          </div>

          {/* Card Select */}
          <div className="relative">
            <select
              value={cardFilter}
              onChange={(e) => {
                setCardFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by menu card"
              className="h-10 w-full appearance-none rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-8 pl-3.5 text-[13.5px] font-medium text-[#2A1C18] transition hover:border-[#D4C5B6] focus:border-[#93231D] focus:outline-none"
            >
              {ORDER_CARD_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All Cards' ? 'Card: All' : opt}
                </option>
              ))}
            </select>
            <ChevronsUpDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8A7872]" />
          </div>

          {/* Branch Select */}
          <div className="relative">
            <select
              value={branchFilter}
              onChange={(e) => {
                setBranchFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by branch"
              className="h-10 w-full appearance-none rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-8 pl-3.5 text-[13.5px] font-medium text-[#2A1C18] transition hover:border-[#D4C5B6] focus:border-[#93231D] focus:outline-none"
            >
              {ORDER_BRANCH_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All Branches' ? 'Branch: All' : opt}
                </option>
              ))}
            </select>
            <ChevronsUpDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8A7872]" />
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C7A74]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search order, customer..."
              className="h-10 w-full rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-9 pl-10 text-[14px] text-[#221512] placeholder-[#8E7D77] transition focus:border-[#93231D] focus:bg-[#FBF6EE] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#8C7A74] hover:bg-[#EFE7DF] hover:text-[#221512]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <ArrowRight className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8C7A74]" />
            )}
          </div>
        </div>

        {/* Active Filter Summary Bar */}
        <div className="flex flex-col gap-3 rounded-xl border border-[#EDE5DC] bg-[#F3ECE2] px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2 text-[13px]">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[#33231F]">
              <Filter className="h-3.5 w-3.5 shrink-0 text-[#7A6963]" />
              <span className="font-semibold whitespace-nowrap">
                Showing {filteredOrders.length} orders
              </span>
              <span className="text-[#7E6D67] whitespace-nowrap">
                (Filtered from {orders.length} total)
              </span>
            </div>

            {statusFilter !== 'All Statuses' && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px]">
                <span className="text-[#7D6C66]">Status:</span>
                <span className="font-semibold text-[#8C211A]">{statusFilter}</span>
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('All Statuses');
                    setCurrentPage(1);
                  }}
                  aria-label="Clear status filter"
                  className="text-[#8E7D77] hover:text-[#1F1411]"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {paymentFilter !== 'All Payments' && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px]">
                <span className="text-[#7D6C66]">Payment:</span>
                <span className="font-semibold text-[#116944]">{paymentFilter}</span>
                <button
                  type="button"
                  onClick={() => {
                    setPaymentFilter('All Payments');
                    setCurrentPage(1);
                  }}
                  aria-label="Clear payment filter"
                  className="text-[#8E7D77] hover:text-[#1F1411]"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {cardFilter !== 'All Cards' && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px]">
                <span className="text-[#7D6C66]">Card:</span>
                <span className="font-semibold text-[#2E201C]">{cardFilter}</span>
                <button
                  type="button"
                  onClick={() => {
                    setCardFilter('All Cards');
                    setCurrentPage(1);
                  }}
                  aria-label="Clear card filter"
                  className="text-[#8E7D77] hover:text-[#1F1411]"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {branchFilter !== 'All Branches' && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px]">
                <span className="text-[#7D6C66]">Branch:</span>
                <span className="font-semibold text-[#2E201C]">{branchFilter}</span>
                <button
                  type="button"
                  onClick={() => {
                    setBranchFilter('All Branches');
                    setCurrentPage(1);
                  }}
                  aria-label="Clear branch filter"
                  className="text-[#8E7D77] hover:text-[#1F1411]"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {searchQuery.trim() !== '' && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DCD2] bg-[#FBF6EE] px-2.5 py-0.5 text-[12.5px]">
                <span className="text-[#7D6C66]">Search:</span>
                <span className="font-semibold text-[#2E201C]">
                  "{searchQuery.trim()}"
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  aria-label="Clear search query"
                  className="text-[#8E7D77] hover:text-[#1F1411]"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-end sm:self-center">
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8C8C5] bg-[#F9ECEB] px-3 py-1.5 text-[13px] font-semibold text-[#8B2620] transition hover:bg-[#F3DFDD]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear All Filters</span>
            </button>
          </div>
        </div>
      </section>

      {/* MOBILE & TABLET ORDERS CARD VIEW (< xl) */}
      <div className="space-y-3.5 xl:hidden">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="text-[13px] font-medium text-[#6E5D57]">
            <span className="font-bold tabular-nums text-[#1F1411]">
              {filteredOrders.length}
            </span>{' '}
            {filteredOrders.length === 1 ? 'order' : 'orders'} matched
          </div>

          <button
            type="button"
            onClick={() => setSortDesc((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DCD2] bg-[#FBF6EE] px-3 py-1.5 text-[12.5px] font-semibold text-[#2B1D1A] shadow-[0_1px_2px_rgba(31,20,17,0.03)] transition hover:border-[#8C211A] hover:text-[#8C211A]"
          >
            {sortDesc ? (
              <ArrowDown className="h-3.5 w-3.5 text-[#8C211A]" />
            ) : (
              <ArrowUp className="h-3.5 w-3.5 text-[#8C211A]" />
            )}
            <span>Taken: {sortDesc ? 'Newest' : 'Oldest'}</span>
          </button>
        </div>

        {paginatedOrders.length === 0 ? (
          <div className="rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] px-5 py-12 text-center shadow-[0_1px_3px_rgba(31,20,17,0.03)]">
            <div className="mx-auto max-w-sm space-y-1.5">
              <div className="font-display text-lg font-bold text-[#2B1D1A]">
                No orders match these filters
              </div>
              <p className="text-[13.5px] text-[#7D6C66]">
                Adjust the status, card, branch, or search filter to view matching kitchen orders.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {paginatedOrders.map((order) => (
              <article
                key={order.id}
                className="flex flex-col justify-between gap-3.5 rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-4 shadow-[0_1px_3px_rgba(31,20,17,0.03)]"
              >
                {/* Row 1: Order ID Pill & Status / Payment Pills */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedOrderId(order.id)}
                    className="inline-flex items-center rounded-lg border border-[#E5DCD2] bg-[#F3ECE2] px-2.5 py-1 font-mono text-[12px] font-bold text-[#8C211A] transition hover:border-[#8C211A]"
                  >
                    {order.id}
                  </button>

                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    <StatusBadge status={order.status} compact />
                    <PaymentBadge paymentStatus={order.paymentStatus} compact />
                  </div>
                </div>

                {/* Row 2: Customer Initials Avatar, Name, Card Subtitle & Open Button */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedOrderId(order.id)}
                    aria-label={`Inspect order ${order.id}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] text-[13.5px] font-bold text-[#8C211A] transition hover:border-[#8C211A]"
                  >
                    {getInitials(order.customer)}
                  </button>

                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => setSelectedOrderId(order.id)}
                      className="block w-full truncate text-left text-[15px] font-bold text-[#1F1411] hover:text-[#8C211A]"
                    >
                      {order.customer}
                    </button>
                    <div className="mt-0.5 truncate text-[12.5px] text-[#7D6C66]">
                      {order.card} • {order.brand}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedOrderId(order.id)}
                    aria-label={`Open ${order.id}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] text-[#5C4D48] transition hover:border-[#8C211A] hover:text-[#8C211A]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>

                {/* Row 3: Key Order Details 2-Column Grid */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#EFE9E2] pt-3">
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold tracking-[0.06em] text-[#8E7B74] uppercase">
                      Branch
                    </div>
                    <div className="mt-0.5 truncate text-[13.5px] font-semibold text-[#1F1411]">
                      {order.branch}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="text-[11px] font-bold tracking-[0.06em] text-[#8E7B74] uppercase">
                      Ordered Items
                    </div>
                    <div className="mt-0.5 truncate text-[13.5px] font-semibold text-[#1F1411] tabular-nums">
                      {order.orderedItems}{' '}
                      {order.orderedItems === 1 ? 'Item' : 'Items'}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="text-[11px] font-bold tracking-[0.06em] text-[#8E7B74] uppercase">
                      Taken Date
                    </div>
                    <div className="mt-0.5 truncate text-[13px] font-medium text-[#352622]">
                      {order.takenLabel}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="text-[11px] font-bold tracking-[0.06em] text-[#8E7B74] uppercase">
                      Subtotal
                    </div>
                    <div className="mt-0.5 text-[14px] font-bold tabular-nums text-[#1D120F]">
                      ${Number(order.subtotal).toFixed(2)}
                    </div>
                    {order.paymentStatus === 'Paid' && order.paidBy && (
                      <div className="truncate text-[11.5px] text-[#7D6C66]">
                        by {order.paidBy}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <TablePagination
          variant="mobile"
          currentPage={safeCurrentPage}
          pageSize={pageSize}
          totalFilteredCount={filteredOrders.length}
          totalOverallCount={orders.length}
          entityLabel="orders"
          summarySuffix="in history"
          selectAriaLabel="Orders per page"
          onPageChange={setCurrentPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* DESKTOP ORDERS TABLE VIEW (xl+) */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] shadow-[0_1px_3px_rgba(31,20,17,0.03)] xl:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E2D9CE] bg-[#EAE4DD] text-[11.5px] font-bold tracking-[0.07em] text-[#6A5A54] uppercase">
                <th className="py-3.5 pl-5 pr-3">Order</th>
                <th className="py-3.5 px-3">Branch</th>
                <th className="py-3.5 px-3">Customer</th>
                <th className="py-3.5 px-3 text-center">Ordered Items</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Payment</th>
                <th className="py-3.5 px-3 text-right">Subtotal</th>
                <th className="py-3.5 px-3">
                  <button
                    type="button"
                    onClick={() => setSortDesc((p) => !p)}
                    className="inline-flex items-center gap-1 font-bold tracking-[0.07em] text-[#6A5A54] uppercase hover:text-[#1F1411]"
                  >
                    {sortDesc ? (
                      <ArrowDown className="h-3 w-3 text-[#8C211A]" />
                    ) : (
                      <ArrowUp className="h-3 w-3 text-[#8C211A]" />
                    )}
                    <span>Taken</span>
                  </button>
                </th>
                <th className="w-12 py-3.5 pr-5 pl-2 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#EFE9E2] text-[14px]">
              {paginatedOrders.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-14 text-center">
                    <div className="mx-auto max-w-sm space-y-1.5">
                      <div className="font-display text-lg font-bold text-[#2B1D1A]">
                        No orders match these filters
                      </div>
                      <p className="text-[13.5px] text-[#7D6C66]">
                        Adjust the status, card, branch, or search filter to view matching kitchen orders.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="group transition-colors hover:bg-[#FCF9F6]"
                  >
                    {/* ORDER */}
                    <td className="py-4 pl-5 pr-3 align-top">
                      <button
                        type="button"
                        onClick={() => setSelectedOrderId(order.id)}
                        className="whitespace-nowrap font-semibold text-[#8C211A] underline-offset-2 hover:underline"
                      >
                        {order.id}
                      </button>
                      <div className="mt-0.5 text-[12.5px] text-[#7D6C66]">
                        {order.card}
                      </div>
                    </td>

                    {/* BRANCH */}
                    <td className="py-4 px-3 align-top">
                      <div className="text-[12px] font-semibold tracking-wide text-[#5C4D48] uppercase">
                        {order.brand}
                      </div>
                      <div className="mt-0.5 text-[13.5px] text-[#2B1D1A]">
                        &mdash; {order.branch}
                      </div>
                    </td>

                    {/* CUSTOMER */}
                    <td className="py-4 px-3 align-top font-medium text-[#2B1D1A]">
                      {order.customer}
                    </td>

                    {/* ORDERED ITEMS */}
                    <td className="py-4 px-3 text-center align-top font-semibold tabular-nums text-[#352622]">
                      {order.orderedItems}
                    </td>

                    {/* STATUS */}
                    <td className="py-4 px-3 align-top">
                      <StatusBadge status={order.status} />
                    </td>

                    {/* PAYMENT */}
                    <td className="py-4 px-3 align-top">
                      <PaymentBadge paymentStatus={order.paymentStatus} />
                      {order.paymentStatus === 'Paid' && (
                        <div className="mt-1 space-y-0.5 text-[12.5px]">
                          <div className="font-semibold tabular-nums text-[#2B1D1A]">
                            ${Number(order.paidAmount).toFixed(2)}
                          </div>
                          {order.paidBy && (
                            <div className="text-[#7D6C66]">by {order.paidBy}</div>
                          )}
                        </div>
                      )}
                    </td>

                    {/* SUBTOTAL */}
                    <td className="py-4 px-3 text-right align-top font-bold tabular-nums text-[#1F1411]">
                      ${Number(order.subtotal).toFixed(2)}
                    </td>

                    {/* TAKEN */}
                    <td className="py-4 px-3 align-top text-[13.5px] text-[#4E3F3A] whitespace-nowrap">
                      {order.takenLabel}
                    </td>

                    {/* OPEN ACTION */}
                    <td className="py-4 pr-5 pl-2 text-right align-top">
                      <button
                        type="button"
                        onClick={() => setSelectedOrderId(order.id)}
                        title={`Open ${order.id}`}
                        aria-label={`Open ${order.id}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6E5D57] transition hover:bg-[#F3ECE4] hover:text-[#1F1411]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <TablePagination
          variant="desktop"
          currentPage={safeCurrentPage}
          pageSize={pageSize}
          totalFilteredCount={filteredOrders.length}
          totalOverallCount={orders.length}
          entityLabel="orders"
          summarySuffix="in history"
          selectAriaLabel="Orders per page"
          onPageChange={setCurrentPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Order Detail Modal */}
      <OrderDetailModal
        order={selectedOrder}
        onClose={() => setSelectedOrderId(null)}
        onConfirmOrder={onConfirmOrder}
        onWithdrawOrder={onWithdrawOrder}
        onMarkPaid={onMarkPaid}
        onUpdateDraftCustomer={onUpdateDraftCustomer}
      />
    </div>
  );
}
