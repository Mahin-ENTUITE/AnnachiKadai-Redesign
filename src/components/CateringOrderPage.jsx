import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search,
  Store,
  ChevronsUpDown,
  Check,
  X,
  Plus,
  Minus,
  RotateCcw,
  User,
  UserPlus,
  Users,
  Phone,
  Mail,
  Pencil,
  Truck,
  MapPin,
  ArrowDown,
  UtensilsCrossed,
  CheckCircle2,
  AlertCircle,
  StickyNote,
  Trash2,
} from 'lucide-react';
import {
  CATERING_LOCATIONS,
  CATERING_CATEGORIES,
  CATERING_CLIENTS,
  CATERING_DISHES,
} from '../data/cateringData';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CU';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function validateCustomerDraft({ name, phone, email }) {
  const trimmedName = name.trim();
  const trimmedPhone = phone.trim();
  const trimmedEmail = email.trim();
  if (!trimmedName && !trimmedPhone) {
    return 'Customer name and phone number are required.';
  }
  if (!trimmedName) {
    return 'Customer name is required.';
  }
  if (!trimmedPhone) {
    return 'Phone number is required.';
  }
  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

function CustomerFormFields({
  draft,
  error,
  onChange,
  onSave,
  onCancel,
  saveLabel,
  nameInputRef,
  namePlaceholder = 'Enter customer full name...',
}) {
  const inputClass =
    'h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] pr-3 pl-9 text-[13.5px] font-medium text-[#1D120F] placeholder-[#8A6C64] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave();
      }}
      className="space-y-2.5"
    >
      <div>
        <label className="mb-1 block text-[12px] font-medium text-[#73564E]">
          Customer Name *
        </label>
        <div className="relative">
          <User className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#85645B]" />
          <input
            ref={nameInputRef}
            type="text"
            value={draft.name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder={namePlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-[12px] font-medium text-[#73564E]">
          Phone Number *
        </label>
        <div className="relative">
          <Phone className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#85645B]" />
          <input
            type="tel"
            value={draft.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="+1 (408) 000-0000"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-[12px] font-medium text-[#73564E]">
          Email Address
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#85645B]" />
          <input
            type="email"
            value={draft.email}
            onChange={(e) => onChange('email', e.target.value)}
            placeholder="customer@example.com"
            className={inputClass}
          />
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-1.5 rounded-lg border border-[#F1C4C0] bg-[#FDF1F0] px-2.5 py-1.5 text-[12px] font-medium text-[#9F1D18]">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex items-center gap-2 pt-0.5">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#8C211A] px-3 py-2 text-[13px] font-semibold text-[#FAF4EB] shadow-sm transition hover:bg-[#761913]"
        >
          <Check className="h-3.5 w-3.5" />
          <span>{saveLabel}</span>
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center justify-center rounded-xl border border-[#DFBCAB] bg-[#F6DFD3] px-3 py-2 text-[13px] font-semibold text-[#2C1E1B] transition hover:bg-[#EED1C2]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function CurrentOrderSummaryCard({
  variant = 'desktop',
  barAnimState,
  selectedItemsCount,
  totalTrays,
  subtotal,
  addedFeedback,
  onScrollToItems,
}) {
  const animClass =
    barAnimState.mode === 'first'
      ? variant === 'mobile'
        ? 'animate-catering-mobile-first'
        : 'animate-catering-first'
      : barAnimState.mode === 'added'
        ? 'animate-catering-added'
        : '';

  return (
    <div
      className={`rounded-2xl bg-[#1D0D0C] px-4 py-3 text-[#FAF3EC] ring-1 ring-[#FAF4EB]/15 ${
        variant === 'mobile'
          ? 'shadow-[0_12px_32px_rgba(29,13,12,0.34)]'
          : 'shadow-lg'
      } ${animClass}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl bg-[#8C211A] text-[#FAF4EB]">
              <UtensilsCrossed className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[14px] font-bold">
                Current Catering Order
              </div>
              <div className="mt-0.5 text-[12.5px] text-[#CBBAB4] tabular-nums">
                {selectedItemsCount}{' '}
                {selectedItemsCount === 1 ? 'Item' : 'Items'} • {totalTrays}{' '}
                {totalTrays === 1 ? 'Tray' : 'Trays'} • Total: $
                {subtotal.toFixed(2)}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onScrollToItems}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#FEF1EA] px-3 py-1.5 text-[12.5px] font-semibold text-[#1D0D0C] shadow-sm transition hover:bg-[#F9E1D5]"
          >
            <span>Items</span>
            <ArrowDown className="h-3 w-3" />
          </button>
        </div>

        {addedFeedback && (
          <div
            key={`chip-${variant}-${barAnimState.key}`}
            className="animate-added-chip mt-2 flex items-center gap-1.5 rounded-lg bg-emerald-500/20 px-2.5 py-1 text-[12px] font-semibold text-emerald-200 ring-1 ring-emerald-400/25"
          >
            <Plus className="h-3 w-3 shrink-0 text-emerald-300" />
            <span className="truncate">Added: {addedFeedback.label}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function formatTraySummary(trays, cartMap) {
  const entries = trays
    .map((t) => ({ tray: t, qty: cartMap[`${t._dishId}::${t.id}`] || 0 }))
    .filter((e) => e.qty > 0);
  if (entries.length === 0) return null;
  if (entries.length === 1) {
    const { tray, qty } = entries[0];
    const shortName =
      tray.id === 'f'
        ? 'Full Tray'
        : tray.id === 'h'
          ? '1/2 Tray'
          : tray.id === 'q'
            ? '1/4 Tray'
            : '3/4 Tray';
    return `${qty} ${shortName}`;
  }
  const totalTrays = entries.reduce((sum, e) => sum + e.qty, 0);
  return `${totalTrays} Trays`;
}

export default function CateringOrderPage({
  clients = CATERING_CLIENTS,
  onAddClient,
  onUpdateClient,
  onCreateOrder,
  onDiscard,
}) {
  const searchInputRef = useRef(null);
  const orderItemsRef = useRef(null);
  const feedbackTimerRef = useRef(null);
  const customerSectionRef = useRef(null);
  const customerNameInputRef = useRef(null);
  const clientSearchInputRef = useRef(null);

  // Catalog filter state
  const [location, setLocation] = useState(CATERING_LOCATIONS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Dishes');

  // Cart starts empty so first tray triggers entrance animation and next triggers item-added animation
  const [cart, setCart] = useState({});
  const [itemNotes, setItemNotes] = useState({});
  const [barAnimState, setBarAnimState] = useState({ mode: null, key: 0 });
  const [addedFeedback, setAddedFeedback] = useState(null);

  // Customer info state (01): neither new nor existing selected by default
  const [customerMode, setCustomerMode] = useState('choose'); // 'choose' | 'new' | 'existing' | 'selected'
  const [selectedClientId, setSelectedClientId] = useState('');
  const [clientSearchQuery, setClientSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(true);
  const [isEditingCustomer, setIsEditingCustomer] = useState(false);
  const [customerDraft, setCustomerDraft] = useState({ name: '', phone: '', email: '' });
  const [customerFormError, setCustomerFormError] = useState('');

  const [eventName, setEventName] = useState("Priya's 40th Birthday Celebration");
  const [eventDate, setEventDate] = useState('2026-12-18');
  const [startTime, setStartTime] = useState('18:30');
  const [guests, setGuests] = useState('65');

  const [fulfillmentMethod, setFulfillmentMethod] = useState('Delivery');
  const [venueAddress, setVenueAddress] = useState(
    'Villa Montalvo Banquet Hall, Saratoga, CA'
  );
  const [kitchenReadyTime, setKitchenReadyTime] = useState('16:45');
  const [readyByDate, setReadyByDate] = useState('2026-12-18');

  // Keyboard shortcut Cmd/Ctrl+K or '/' focuses search
  useEffect(() => {
    function handleKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Category counts
  const categoriesWithCounts = useMemo(() => {
    return CATERING_CATEGORIES.map((cat) => ({
      ...cat,
      count:
        cat.name === 'All Dishes'
          ? CATERING_DISHES.length
          : CATERING_DISHES.filter((d) => d.category === cat.name).length,
    }));
  }, []);

  // Filtered catering dishes
  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATERING_DISHES.filter((dish) => {
      if (selectedCategory !== 'All Dishes' && dish.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = `${dish.name} ${dish.category} ${dish.description} ${dish.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  // Cart derived line items & totals
  const selectedItems = useMemo(() => {
    const rows = [];
    for (const dish of CATERING_DISHES) {
      for (const tray of dish.trays) {
        const key = `${dish.id}::${tray.id}`;
        const qty = cart[key] || 0;
        if (qty > 0) {
          rows.push({
            key,
            dishId: dish.id,
            trayId: tray.id,
            name: dish.name,
            unit: `${tray.unitName} (${tray.label})`,
            trayLabel: tray.label,
            qty,
            unitPrice: tray.price,
            lineTotal: qty * tray.price,
            note: itemNotes[key] || '',
          });
        }
      }
    }
    return rows;
  }, [cart, itemNotes]);

  const totalTrays = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.qty, 0),
    [selectedItems]
  );
  const subtotal = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [selectedItems]
  );

  const selectedClient = useMemo(
    () => clients.find((c) => c.id === selectedClientId) || null,
    [clients, selectedClientId]
  );

  const filteredClients = useMemo(() => {
    const q = clientSearchQuery.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter((c) =>
      `${c.name} ${c.phone} ${c.email || ''}`.toLowerCase().includes(q)
    );
  }, [clients, clientSearchQuery]);

  const isNewCustomerFocused = customerMode === 'new';

  // 5 configuration readiness checks
  const sectionChecks = useMemo(() => {
    const hasCustomer = Boolean(
      customerMode === 'selected' && selectedClient && !isEditingCustomer
    );
    const hasOccasion = Boolean(
      eventName.trim() && eventDate && startTime && Number(guests) > 0
    );
    const hasFulfillment = Boolean(
      (fulfillmentMethod === 'Pickup' || venueAddress.trim()) &&
        kitchenReadyTime &&
        readyByDate
    );
    const hasItems = selectedItems.length > 0;
    const hasPrepSchedule = Boolean(location && hasFulfillment && hasItems);
    const completed = [
      hasCustomer,
      hasOccasion,
      hasFulfillment,
      hasItems,
      hasPrepSchedule,
    ].filter(Boolean).length;
    return {
      hasCustomer,
      hasOccasion,
      hasFulfillment,
      hasItems,
      completed,
      isReady: completed === 5,
    };
  }, [
    customerMode,
    selectedClient,
    isEditingCustomer,
    eventName,
    eventDate,
    startTime,
    guests,
    fulfillmentMethod,
    venueAddress,
    kitchenReadyTime,
    readyByDate,
    location,
    selectedItems.length,
  ]);

  const updateCartQty = (dishId, trayId, delta) => {
    const key = `${dishId}::${trayId}`;
    const prevTotal = Object.values(cart).reduce((sum, n) => sum + n, 0);

    if (delta > 0) {
      if (prevTotal === 0) {
        setBarAnimState((prev) => ({ mode: 'first', key: prev.key + 1 }));
        setAddedFeedback(null);
      } else {
        const dish = CATERING_DISHES.find((d) => d.id === dishId);
        const tray = dish?.trays.find((t) => t.id === trayId);
        setBarAnimState((prev) => ({ mode: 'added', key: prev.key + 1 }));
        if (dish && tray) {
          setAddedFeedback({
            key,
            label: `+1 ${dish.name} (${tray.label})`,
          });
          if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
          feedbackTimerRef.current = setTimeout(() => {
            setAddedFeedback(null);
          }, 1800);
        }
      }
    }

    setCart((prev) => {
      const nextQty = (prev[key] || 0) + delta;
      if (nextQty <= 0) {
        const { [key]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [key]: nextQty };
    });

    if ((cart[key] || 0) + delta <= 0) {
      setItemNotes((prev) => {
        if (!(key in prev)) return prev;
        const { [key]: _removedNote, ...rest } = prev;
        return rest;
      });
    }
  };

  const handleItemNoteChange = (key, note) => {
    setItemNotes((prev) => ({ ...prev, [key]: note }));
  };

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const deEmphasizedClass = isNewCustomerFocused
    ? 'blur-[2px] opacity-40 pointer-events-none select-none transition-all duration-200'
    : 'transition-all duration-200';

  const handleChooseNewCustomer = () => {
    setCustomerDraft({ name: '', phone: '', email: '' });
    setCustomerFormError('');
    setIsEditingCustomer(false);
    setCustomerMode('new');
    setTimeout(() => {
      customerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      customerNameInputRef.current?.focus();
    }, 40);
  };

  const handleChooseExistingCustomer = () => {
    setCustomerFormError('');
    setIsEditingCustomer(false);
    setClientSearchQuery('');
    setIsDropdownOpen(true);
    setCustomerMode('existing');
    setTimeout(() => {
      clientSearchInputRef.current?.focus();
    }, 40);
  };

  const handleDraftChange = (field, value) => {
    setCustomerDraft((prev) => ({ ...prev, [field]: value }));
    if (customerFormError) setCustomerFormError('');
  };

  const handleSaveNewCustomer = () => {
    const error = validateCustomerDraft(customerDraft);
    if (error) {
      setCustomerFormError(error);
      return;
    }
    const created = onAddClient?.(customerDraft);
    if (created) {
      setSelectedClientId(created.id);
    }
    setCustomerDraft({ name: '', phone: '', email: '' });
    setCustomerFormError('');
    setIsEditingCustomer(false);
    setCustomerMode('selected');
  };

  const handleCancelNewCustomer = () => {
    setCustomerDraft({ name: '', phone: '', email: '' });
    setCustomerFormError('');
    setCustomerMode(selectedClient ? 'selected' : 'choose');
  };

  const handleClientSelect = (clientId) => {
    const found = clients.find((c) => c.id === clientId);
    if (!found) return;
    setSelectedClientId(found.id);
    setClientSearchQuery('');
    setIsDropdownOpen(false);
    setIsEditingCustomer(false);
    setCustomerFormError('');
    setCustomerMode('selected');
    if (
      fulfillmentMethod === 'Delivery' &&
      found.defaultAddress &&
      found.defaultAddress !== 'Counter Pickup'
    ) {
      setVenueAddress(found.defaultAddress);
    }
  };

  const handleStartEditCustomer = () => {
    if (!selectedClient) return;
    setCustomerDraft({
      name: selectedClient.name,
      phone: selectedClient.phone,
      email: selectedClient.email || '',
    });
    setCustomerFormError('');
    setIsEditingCustomer(true);
  };

  const handleSaveEditCustomer = () => {
    if (!selectedClient) return;
    const error = validateCustomerDraft(customerDraft);
    if (error) {
      setCustomerFormError(error);
      return;
    }
    onUpdateClient?.(selectedClient.id, customerDraft);
    setCustomerFormError('');
    setIsEditingCustomer(false);
  };

  const handleCancelEditCustomer = () => {
    setCustomerFormError('');
    setIsEditingCustomer(false);
  };

  const handleClearTicket = () => {
    setCart({});
    setItemNotes({});
    setAddedFeedback(null);
    setBarAnimState({ mode: null, key: 0 });
    setCustomerMode('choose');
    setSelectedClientId('');
    setClientSearchQuery('');
    setIsDropdownOpen(true);
    setIsEditingCustomer(false);
    setCustomerDraft({ name: '', phone: '', email: '' });
    setCustomerFormError('');
    setEventName('');
    setGuests('');
    setVenueAddress('');
  };

  const canSaveDraft = sectionChecks.hasCustomer && selectedItems.length > 0;
  const orderGuidanceMessage = !sectionChecks.hasCustomer
    ? 'Attach a customer before saving a draft.'
    : selectedItems.length === 0
      ? 'Add at least 1 catering tray to save a draft.'
      : !sectionChecks.isReady
        ? 'Complete occasion and fulfillment details to send to kitchen.'
        : 'All required sections configured — ready to save or send.';

  const handleSubmitOrder = (status) => {
    if (selectedItems.length === 0) return;
    if (!sectionChecks.hasCustomer) return;
    if (status === 'Confirmed' && !sectionChecks.isReady) return;

    const branchName = location.replace(/^ANNACHIKADAI\s*—\s*/i, '').trim();
    const resolvedCustomerName = selectedClient?.name?.trim() || 'Walk-in Client';
    onCreateOrder({
      card: 'Catering',
      brand: 'ANNACHIKADAI',
      branch: branchName || 'Fremont',
      customer: resolvedCustomerName,
      customerPhone: selectedClient?.phone || '',
      customerEmail: selectedClient?.email || '',
      orderedItems: selectedItems.length,
      status,
      paymentStatus: status === 'Confirmed' ? 'Unpaid' : 'Not billed',
      paidAmount: null,
      paidBy: null,
      subtotal,
      eventName: eventName.trim() || 'Catering Event',
      fulfillmentMethod,
      items: selectedItems.map((item) => ({
        name: item.name,
        unit: item.unit,
        qty: item.qty,
        unitPrice: item.unitPrice,
        note: item.note.trim(),
      })),
    });
  };

  const handleScrollToOrderItems = () => {
    orderItemsRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  return (
    <div className="space-y-5">
      {/* Page Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.11em] uppercase">
            <span className="text-[#8E7B74]">Order Management</span>
            <span className="text-[#B9A79E]">/</span>
            <span className="text-[#8C211A]">Catering &amp; Event Orders</span>
          </div>
          <h1 className="font-display mt-1 text-[29px] leading-none font-bold tracking-tight text-[#1D120F] sm:text-[32px]">
            Create Catering Order
          </h1>
          <p className="mt-2 text-[14px] text-[#6E5D57]">
            Configure client occasion parameters, tray portion allocations, and kitchen prep schedules.
          </p>
        </div>

        <button
          type="button"
          onClick={onDiscard}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#DFD5CA] bg-[#F5EFE8] px-4 py-2 text-[14px] font-semibold text-[#2C1E1B] shadow-[0_1px_2px_rgba(31,20,17,0.03)] transition hover:bg-[#ECE3D8] sm:self-auto"
        >
          <X className="h-3.5 w-3.5" />
          <span>Discard</span>
        </button>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 xl:items-start">
        {/* LEFT COLUMN: Filter Bar + Catering Dish Cards */}
        <div className={`space-y-4 xl:col-span-8 ${deEmphasizedClass}`}>
          {/* Catering Filter Card */}
          <section className="rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-4 shadow-[0_1px_3px_rgba(31,20,17,0.03)] space-y-3.5">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              {/* Kitchen Location */}
              <div className="md:col-span-5">
                <div className="mb-1 text-[11px] font-bold tracking-[0.09em] text-[#7D6C66] uppercase">
                  Kitchen Location
                </div>
                <div className="relative">
                  <Store className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8C211A]" />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    aria-label="Kitchen location"
                    className="h-10 w-full appearance-none rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-6 pl-8 text-[13px] font-semibold text-[#2A1C18] transition hover:border-[#D4C5B6] focus:border-[#8C211A] focus:outline-none"
                  >
                    {CATERING_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <ChevronsUpDown className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-[#8A7872]" />
                </div>
              </div>

              {/* Search Catering Catalog */}
              <div className="md:col-span-4">
                <div className="mb-1 text-[11px] font-bold tracking-[0.09em] text-[#7D6C66] uppercase">
                  Search Catering Catalog
                </div>
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8C7A74]" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search dishes, spices..."
                    className="h-10 w-full rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-11 pl-9 text-[13px] text-[#221512] placeholder-[#8E7D77] transition focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#8C7A74] hover:bg-[#EFE7DF]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <kbd className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md border border-[#E2D8CE] bg-[#F3EDE6] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#7A6963]">
                      ⌘K
                    </kbd>
                  )}
                </div>
              </div>

              {/* Category */}
              <div className="md:col-span-3">
                <div className="mb-1 text-[11px] font-bold tracking-[0.09em] text-[#7D6C66] uppercase">
                  Category
                </div>
                <div className="relative">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    aria-label="Filter by category"
                    className="h-10 w-full appearance-none rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-7 pl-3 text-[13px] font-medium text-[#2A1C18] transition hover:border-[#D4C5B6] focus:border-[#8C211A] focus:outline-none"
                  >
                    {categoriesWithCounts.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name} ({cat.count})
                      </option>
                    ))}
                  </select>
                  <ChevronsUpDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8A7872]" />
                </div>
              </div>
            </div>
          </section>

          {/* Dish Tray Allocation Cards */}
          <div className="space-y-4">
            {filteredDishes.map((dish) => {
              const enrichedTrays = dish.trays.map((t) => ({ ...t, _dishId: dish.id }));
              const inOrderSummary = formatTraySummary(enrichedTrays, cart);

              return (
                <article
                  key={dish.id}
                  className="rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-4 shadow-[0_1px_3px_rgba(31,20,17,0.03)] sm:p-5"
                >
                  {/* Dish Header */}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#E6DDD3] bg-[#F5EFE8]">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="h-full w-full object-cover"
                        />
                        <span
                          title={dish.dietary}
                          className="absolute right-1 bottom-1 flex h-4 w-4 items-center justify-center rounded bg-[#FBF6EE]/95 shadow-sm ring-1 ring-black/10"
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              dish.dietary === 'Veg' ? 'bg-[#16A34A]' : 'bg-[#B91C1C]'
                            }`}
                          />
                        </span>
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-[17px] font-bold text-[#1D120F]">
                          {dish.name}
                        </h2>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[#6E5D57]">
                          {dish.description}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {inOrderSummary ? (
                        <button
                          type="button"
                          onClick={handleScrollToOrderItems}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#8C211A] px-3.5 py-2 text-[13px] font-semibold text-[#FAF4EB] shadow-sm transition hover:bg-[#761913]"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          <span>In Order: {inOrderSummary}</span>
                          <ArrowDown className="h-3 w-3 opacity-85" />
                        </button>
                      ) : (
                        <span className="inline-block px-2 py-1 text-[13px] font-medium text-[#8E7D77]">
                          No trays added
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 4 Tray Portion Cards */}
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {dish.trays.map((tray) => {
                      const key = `${dish.id}::${tray.id}`;
                      const qty = cart[key] || 0;
                      const isSelected = qty > 0;

                      return (
                        <div
                          key={tray.id}
                          className={`flex min-h-[108px] flex-col justify-between rounded-xl p-3.5 transition ${
                            isSelected
                              ? 'bg-[#8C211A] text-[#FAF4EB] shadow-[0_4px_12px_rgba(140,33,26,0.28)]'
                              : 'border border-[#E2D7CA] bg-[#F3ECE2] text-[#1D120F]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`text-[11.5px] font-bold tracking-wider uppercase ${
                                isSelected ? 'text-white/90' : 'text-[#6E5D57]'
                              }`}
                            >
                              {tray.label}
                            </span>
                            <span className="text-[16px] font-bold tabular-nums">
                              ${tray.price.toFixed(2)}
                            </span>
                          </div>

                          {isSelected ? (
                            <div className="mt-2 space-y-2">
                              <div className="text-[12px] text-white/85">
                                {tray.capacity}
                              </div>
                              <div className="flex items-center justify-between rounded-lg bg-black/25 px-2 py-1">
                                <span className="text-[11.5px] font-medium text-white/85">
                                  Qty
                                </span>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(dish.id, tray.id, -1)}
                                    aria-label={`Decrease ${dish.name} ${tray.label}`}
                                    className="flex h-5 w-5 items-center justify-center rounded bg-white/15 text-[#FAF4EB] transition hover:bg-white/25"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="min-w-[16px] text-center text-[14px] font-bold tabular-nums">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(dish.id, tray.id, 1)}
                                    aria-label={`Increase ${dish.name} ${tray.label}`}
                                    className="flex h-5 w-5 items-center justify-center rounded bg-white/15 text-[#FAF4EB] transition hover:bg-white/25"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="mt-3 flex items-end justify-between gap-2">
                              <span className="text-[12.5px] leading-tight text-[#7D6C66]">
                                {tray.capacity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(dish.id, tray.id, 1)}
                                className="shrink-0 rounded-lg border border-[#DFD5CA] bg-[#FBF6EE] px-3 py-1 text-[13px] font-semibold text-[#2C1E1B] shadow-[0_1px_1px_rgba(0,0,0,0.03)] transition hover:border-[#8C211A] hover:text-[#8C211A]"
                              >
                                Add
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}

            {filteredDishes.length === 0 && (
              <div className="rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-12 text-center">
                <div className="font-display text-lg font-bold text-[#2B1D1A]">
                  No catering dishes match your filters
                </div>
                <p className="mt-1 text-[13.5px] text-[#7D6C66]">
                  Try clearing your search or selecting All Dishes above.
                </p>
              </div>
            )}
          </div>

          {totalTrays > 0 && (
            <div className="sticky bottom-3 z-20 xl:hidden">
              <CurrentOrderSummaryCard
                key={`mobile-bar-${barAnimState.mode || 'steady'}-${barAnimState.key}`}
                variant="mobile"
                barAnimState={barAnimState}
                selectedItemsCount={selectedItems.length}
                totalTrays={totalTrays}
                subtotal={subtotal}
                addedFeedback={addedFeedback}
                onScrollToItems={handleScrollToOrderItems}
              />
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Current Catering Order Bar (Desktop) + Independent Scrollable Catering Ticket */}
        <div className="flex flex-col gap-3 xl:sticky xl:top-[78px] xl:col-span-4 xl:h-[calc(100vh-100px)]">
          {totalTrays > 0 && (
            <div className={`hidden shrink-0 xl:block ${deEmphasizedClass}`}>
              <CurrentOrderSummaryCard
                key={`desktop-bar-${barAnimState.mode || 'steady'}-${barAnimState.key}`}
                variant="desktop"
                barAnimState={barAnimState}
                selectedItemsCount={selectedItems.length}
                totalTrays={totalTrays}
                subtotal={subtotal}
                addedFeedback={addedFeedback}
                onScrollToItems={handleScrollToOrderItems}
              />
            </div>
          )}

          <aside className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-[#E2BFB0] border-t-[3px] border-t-[#8C211A] bg-[#FEF1EA] shadow-[0_6px_22px_rgba(140,33,26,0.08)]">
          {/* Ticket Header (Pinned) */}
          <div className={`shrink-0 space-y-2 border-b border-[#E7C6B6] bg-[#F9E1D5] px-4 pt-4 pb-3.5 sm:px-5 sm:pt-4 ${deEmphasizedClass}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold tracking-[0.11em] text-[#8C211A] uppercase">
                  Catering Ticket
                </div>
                <h2 className="font-display text-[21px] leading-tight font-bold text-[#1D120F]">
                  Catering Order
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClearTicket}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[12.5px] font-medium text-[#6E4F46] transition hover:bg-[#F1D3C3] hover:text-[#1D120F]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Clear</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
              <div className="flex items-center gap-1.5 font-medium text-[#352622]">
                {sectionChecks.isReady ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5 text-[#B45309]" />
                )}
                <span>
                  {sectionChecks.isReady
                    ? 'All 5 Sections Configured'
                    : `${sectionChecks.completed} of 5 Sections Configured`}
                </span>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-bold ${
                  sectionChecks.isReady
                    ? 'bg-[#D8F5E5] text-[#116944]'
                    : 'bg-[#FEF3C7] text-[#92400E]'
                }`}
              >
                {sectionChecks.completed} of 5 Complete
              </span>
            </div>
          </div>

          {/* Independent Scrollable Ticket Sections */}
          <div className="ticket-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#F8E4D9] px-4 py-4 space-y-3.5 sm:px-5">
          {/* 01 CUSTOMER INFO */}
          <div
            ref={customerSectionRef}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && isNewCustomerFocused) {
                handleCancelNewCustomer();
              }
            }}
            className={`rounded-xl border p-3.5 space-y-3 transition-all duration-200 ${
              isNewCustomerFocused
                ? 'relative z-20 border-[#8C211A] bg-[#FEF1EA] ring-2 ring-[#8C211A]/25 shadow-[0_10px_28px_rgba(140,33,26,0.16)]'
                : 'border-[#E5C3B3] bg-[#FEF1EA] shadow-[0_1px_3px_rgba(140,33,26,0.05)]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[12px] font-bold tracking-wider text-[#1D120F] uppercase">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8C211A] text-[11px] font-bold text-[#FAF4EB]">
                  01
                </span>
                <span>Customer Info *</span>
              </div>

              {customerMode === 'new' && (
                <span className="rounded-full bg-[#F9D6D0] px-2 py-0.5 text-[11px] font-bold text-[#8C211A]">
                  Focused Entry
                </span>
              )}

              {customerMode === 'selected' && !isEditingCustomer && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomerFormError('');
                    setCustomerMode('choose');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E3C2B2] bg-[#F6DFD3] px-2 py-0.5 text-[12px] font-semibold text-[#2C1E1B] transition hover:bg-[#EED1C2]"
                >
                  <ChevronsUpDown className="h-3 w-3 text-[#8C211A]" />
                  <span>Change</span>
                </button>
              )}
            </div>

            {customerMode === 'choose' && (
              <div className="space-y-2">
                <p className="text-[12.5px] text-[#73564E]">
                  Choose how to assign a customer to this catering order:
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={handleChooseNewCustomer}
                    className="group flex items-center gap-3 rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] px-3 py-2.5 text-left transition hover:border-[#8C211A] hover:bg-[#F3D5C6]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FEF1EA] text-[#8C211A] ring-1 ring-[#E3C2B2] transition group-hover:bg-[#8C211A] group-hover:text-[#FAF4EB] group-hover:ring-[#8C211A]">
                      <UserPlus className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13.5px] font-bold text-[#1D120F]">
                        Attach a New Customer
                      </div>
                      <div className="text-[12px] text-[#73564E]">
                        Enter name, phone &amp; email inline
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={handleChooseExistingCustomer}
                    className="group flex items-center gap-3 rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] px-3 py-2.5 text-left transition hover:border-[#8C211A] hover:bg-[#F3D5C6]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FEF1EA] text-[#8C211A] ring-1 ring-[#E3C2B2] transition group-hover:bg-[#8C211A] group-hover:text-[#FAF4EB] group-hover:ring-[#8C211A]">
                      <Users className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13.5px] font-bold text-[#1D120F]">
                        Select an Existing Customer
                      </div>
                      <div className="text-[12px] text-[#73564E]">
                        Search saved directory ({clients.length})
                      </div>
                    </div>
                  </button>
                </div>

                {selectedClient && (
                  <button
                    type="button"
                    onClick={() => setCustomerMode('selected')}
                    className="w-full rounded-lg py-1 text-center text-[12px] font-semibold text-[#8C211A] hover:bg-[#F6DFD3]"
                  >
                    Keep selected: {selectedClient.name}
                  </button>
                )}
              </div>
            )}

            {customerMode === 'new' && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E7C6B6] bg-[#F6DFD3] px-2.5 py-1.5">
                  <span className="text-[12px] font-semibold text-[#352622]">
                    Attach a New Customer
                  </span>
                  <button
                    type="button"
                    onClick={handleChooseExistingCustomer}
                    className="text-[12px] font-semibold text-[#8C211A] hover:underline"
                  >
                    Select Existing Instead
                  </button>
                </div>

                <CustomerFormFields
                  draft={customerDraft}
                  error={customerFormError}
                  onChange={handleDraftChange}
                  onSave={handleSaveNewCustomer}
                  onCancel={handleCancelNewCustomer}
                  saveLabel="Save Customer"
                  nameInputRef={customerNameInputRef}
                />
              </div>
            )}

            {customerMode === 'existing' && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E7C6B6] bg-[#F6DFD3] px-2.5 py-1.5">
                  <span className="text-[12px] font-semibold text-[#352622]">
                    Select an Existing Customer
                  </span>
                  <button
                    type="button"
                    onClick={handleChooseNewCustomer}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#8C211A] hover:underline"
                  >
                    <UserPlus className="h-3 w-3" />
                    <span>Attach New</span>
                  </button>
                </div>

                {/* Searchable Customer Dropdown */}
                <div className="space-y-1.5">
                  <div className="relative flex items-center">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#85645B]" />
                    <input
                      ref={clientSearchInputRef}
                      type="text"
                      role="combobox"
                      aria-expanded={isDropdownOpen}
                      aria-label="Search existing customers"
                      value={clientSearchQuery}
                      onFocus={() => setIsDropdownOpen(true)}
                      onChange={(e) => {
                        setClientSearchQuery(e.target.value);
                        setIsDropdownOpen(true);
                      }}
                      placeholder="Search by name, phone, or email..."
                      className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] pr-14 pl-9 text-[13px] font-medium text-[#1D120F] placeholder-[#8A6C64] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                    />
                    <div className="absolute right-2 flex items-center gap-0.5">
                      {clientSearchQuery && (
                        <button
                          type="button"
                          onClick={() => {
                            setClientSearchQuery('');
                            clientSearchInputRef.current?.focus();
                          }}
                          aria-label="Clear customer search"
                          className="rounded p-1 text-[#85645B] hover:bg-[#EAD0C2]"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen((prev) => !prev)}
                        aria-label="Toggle customer list"
                        className="rounded p-1 text-[#85645B] hover:bg-[#EAD0C2]"
                      >
                        <ChevronsUpDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {isDropdownOpen && (
                    <div
                      role="listbox"
                      aria-label="Available customers"
                      className="ticket-scroll max-h-48 overflow-y-auto rounded-xl border border-[#DFBEAE] bg-[#FEF1EA] p-1 shadow-[0_8px_22px_rgba(140,33,26,0.12)]"
                    >
                      {filteredClients.length === 0 ? (
                        <div className="space-y-2 px-3 py-3 text-center">
                          <div className="text-[12.5px] font-medium text-[#73564E]">
                            No customers match &ldquo;{clientSearchQuery}&rdquo;
                          </div>
                          <button
                            type="button"
                            onClick={handleChooseNewCustomer}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#8C211A] px-2.5 py-1 text-[12px] font-semibold text-[#FAF4EB] hover:bg-[#761913]"
                          >
                            <UserPlus className="h-3 w-3" />
                            <span>Attach a New Customer</span>
                          </button>
                        </div>
                      ) : (
                        filteredClients.map((client) => {
                          const isCurrent = client.id === selectedClientId;
                          return (
                            <button
                              key={client.id}
                              type="button"
                              role="option"
                              aria-selected={isCurrent}
                              onClick={() => handleClientSelect(client.id)}
                              className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition ${
                                isCurrent
                                  ? 'bg-[#EED1C2] text-[#1D120F]'
                                  : 'hover:bg-[#F6DFD3]'
                              }`}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="truncate text-[13px] font-bold text-[#1D120F]">
                                  {client.name}
                                </div>
                                <div className="mt-0.5 truncate text-[12px] text-[#6B4E46]">
                                  {client.phone}
                                  {client.email ? ` • ${client.email}` : ''}
                                </div>
                              </div>
                              {isCurrent && (
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C211A]" />
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      setCustomerMode(selectedClient ? 'selected' : 'choose')
                    }
                    className="text-[12px] font-semibold text-[#73564E] hover:text-[#1D120F]"
                  >
                    {selectedClient ? `← Back to ${selectedClient.name}` : '← Back to options'}
                  </button>
                </div>
              </div>
            )}

            {customerMode === 'selected' && selectedClient && (
              <div className="rounded-xl border border-[#E0BCA9] bg-[#F6DFD3] p-3">
                {isEditingCustomer ? (
                  <div className="space-y-2">
                    <div className="text-[12px] font-bold tracking-wide text-[#8C211A] uppercase">
                      Edit Customer Details
                    </div>
                    <CustomerFormFields
                      draft={customerDraft}
                      error={customerFormError}
                      onChange={handleDraftChange}
                      onSave={handleSaveEditCustomer}
                      onCancel={handleCancelEditCustomer}
                      saveLabel="Save Changes"
                    />
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8C211A] text-[12px] font-bold text-[#FAF4EB]">
                          {getInitials(selectedClient.name)}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="truncate text-[14px] font-bold text-[#1D120F]">
                              {selectedClient.name}
                            </span>
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#D8F5E5] px-1.5 py-0.5 text-[10.5px] font-bold text-[#116944]">
                              <Check className="h-2.5 w-2.5" />
                              Selected
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleStartEditCustomer}
                        aria-label="Edit selected customer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#DFBCAB] bg-[#FEF1EA] px-2 py-1 text-[12px] font-semibold text-[#2C1E1B] shadow-[0_1px_1px_rgba(140,33,26,0.04)] transition hover:border-[#8C211A] hover:text-[#8C211A]"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="space-y-1 border-t border-[#E7C6B6] pt-2 text-[12.5px] text-[#4E3832]">
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#85645B]" />
                        <span className="font-medium tabular-nums">
                          {selectedClient.phone}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#85645B]" />
                        <span
                          className={`truncate ${
                            selectedClient.email
                              ? 'font-medium text-[#4E3832]'
                              : 'italic text-[#8A6C64]'
                          }`}
                        >
                          {selectedClient.email || 'No email address provided'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 02 OCCASION DETAILS */}
          <div className={`rounded-xl border border-[#E5C3B3] bg-[#FEF1EA] p-3.5 space-y-2.5 shadow-[0_1px_3px_rgba(140,33,26,0.05)] ${deEmphasizedClass}`}>
            <div className="flex items-center gap-2 text-[12px] font-bold tracking-wider text-[#1D120F] uppercase">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8C211A] text-[11px] font-bold text-[#FAF4EB]">
                02
              </span>
              <span>Occasion Details *</span>
            </div>

            <div>
              <label className="mb-1 block text-[12px] font-medium text-[#73564E]">
                Event Name *
              </label>
              <input
                type="text"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="e.g. Priya's 40th Birthday Celebration"
                className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] px-3 text-[13.5px] font-medium text-[#1D120F] placeholder-[#8A6C64] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-[11.5px] font-medium text-[#73564E]">
                  Event Date *
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] px-2 text-[12px] font-medium text-[#1D120F] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11.5px] font-medium text-[#73564E]">
                  Start Time *
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] px-2 text-[12px] font-medium text-[#1D120F] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                />
              </div>
              <div className="col-span-2">
                <label className="mb-1 block text-[11.5px] font-medium text-[#73564E]">
                  Guests *
                </label>
                <input
                  type="number"
                  min={1}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  placeholder="50"
                  className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] px-2.5 text-[13px] font-semibold text-[#1D120F] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 03 FULFILLMENT & TIMING */}
          <div className={`rounded-xl border border-[#E5C3B3] bg-[#FEF1EA] p-3.5 space-y-2.5 shadow-[0_1px_3px_rgba(140,33,26,0.05)] ${deEmphasizedClass}`}>
            <div className="flex items-center gap-2 text-[12px] font-bold tracking-wider text-[#1D120F] uppercase">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8C211A] text-[11px] font-bold text-[#FAF4EB]">
                03
              </span>
              <span>Fulfillment &amp; Timing *</span>
            </div>

            <div>
              <label className="mb-1 block text-[12px] font-medium text-[#73564E]">
                Fulfillment Method *
              </label>
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] p-1">
                <button
                  type="button"
                  onClick={() => setFulfillmentMethod('Delivery')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[13px] font-semibold transition ${
                    fulfillmentMethod === 'Delivery'
                      ? 'bg-[#FEF1EA] text-[#1D120F] shadow-sm ring-1 ring-[#E0BAA8]'
                      : 'text-[#6B4E46] hover:text-[#1D120F]'
                  }`}
                >
                  <Truck className="h-3.5 w-3.5 text-[#8C211A]" />
                  <span>Delivery</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillmentMethod('Pickup')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[13px] font-semibold transition ${
                    fulfillmentMethod === 'Pickup'
                      ? 'bg-[#FEF1EA] text-[#1D120F] shadow-sm ring-1 ring-[#E0BAA8]'
                      : 'text-[#6B4E46] hover:text-[#1D120F]'
                  }`}
                >
                  <Store className="h-3.5 w-3.5 text-[#8C211A]" />
                  <span>Pickup</span>
                </button>
              </div>
            </div>

            {fulfillmentMethod === 'Delivery' && (
              <div>
                <label className="mb-1 block text-[12px] font-medium text-[#73564E]">
                  Venue / Delivery Address *
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#85645B]" />
                  <input
                    type="text"
                    value={venueAddress}
                    onChange={(e) => setVenueAddress(e.target.value)}
                    placeholder="Street address, banquet hall..."
                    className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] pr-3 pl-9 text-[13.5px] font-medium text-[#1D120F] placeholder-[#8A6C64] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-[11.5px] font-medium text-[#73564E]">
                  Kitchen Ready By *
                </label>
                <input
                  type="time"
                  value={kitchenReadyTime}
                  onChange={(e) => setKitchenReadyTime(e.target.value)}
                  className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] px-2.5 text-[13px] font-medium text-[#1D120F] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11.5px] font-medium text-[#73564E]">
                  Ready by Date *
                </label>
                <input
                  type="date"
                  value={readyByDate}
                  onChange={(e) => setReadyByDate(e.target.value)}
                  className="h-9 w-full rounded-xl border border-[#E3C2B2] bg-[#F6DFD3] px-2.5 text-[13px] font-medium text-[#1D120F] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 04 ORDER ITEMS */}
          <div
            ref={orderItemsRef}
            className={`scroll-mt-24 rounded-xl border border-[#E5C3B3] bg-[#FEF1EA] p-3.5 space-y-2.5 shadow-[0_1px_3px_rgba(140,33,26,0.05)] ${deEmphasizedClass}`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[12px] font-bold tracking-wider text-[#1D120F] uppercase">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8C211A] text-[11px] font-bold text-[#FAF4EB]">
                  04
                </span>
                <span>Order Items</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F9D6D0] px-2.5 py-0.5 text-[12px] font-bold text-[#8C211A]">
                {selectedItems.length} {selectedItems.length === 1 ? 'Item' : 'Items'} •{' '}
                {totalTrays} {totalTrays === 1 ? 'Tray' : 'Trays'}
              </span>
            </div>

            {selectedItems.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[#DFBDAC] bg-[#F6DFD3] py-4 text-center text-[13px] text-[#7D5E55]">
                Select tray sizes from the left catalog to build this order.
              </div>
            ) : (
              <div className="divide-y divide-[#EDD2C5]">
                {selectedItems.map((item) => {
                  const isRecentlyAdded = addedFeedback?.key === item.key;
                  return (
                    <div
                      key={item.key}
                      className={`space-y-2 rounded-lg px-1.5 py-2.5 text-[13px] transition-colors duration-300 ${
                        isRecentlyAdded ? 'bg-[#EAFBF1]' : ''
                      }`}
                    >
                      {/* Row 1: Item information, count, price */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-semibold text-[#1D120F]">
                            {item.name}
                          </div>
                          <div className="text-[12px] text-[#73564E]">
                            {item.trayLabel} • ${item.unitPrice.toFixed(2)} each
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 pt-0.5">
                          <div className="flex items-center gap-1 rounded-lg border border-[#E3C2B2] bg-[#F6DFD3] px-1.5 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.dishId, item.trayId, -1)}
                              className="text-[#6B4E46] hover:text-[#8C211A]"
                              aria-label={`Remove one ${item.name}`}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[14px] text-center font-bold tabular-nums text-[#1D120F]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.dishId, item.trayId, 1)}
                              className="text-[#6B4E46] hover:text-[#8C211A]"
                              aria-label={`Add one ${item.name}`}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="min-w-[54px] text-right font-bold tabular-nums text-[#1D120F]">
                            ${item.lineTotal.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Row 2: Note field and delete button */}
                      <div className="flex items-center gap-2">
                        <div className="relative min-w-0 flex-1">
                          <StickyNote className="pointer-events-none absolute top-1/2 left-2.5 h-3 w-3 -translate-y-1/2 text-[#85645B]" />
                          <input
                            type="text"
                            value={item.note}
                            onChange={(e) => handleItemNoteChange(item.key, e.target.value)}
                            placeholder="Add note (spice, garnish, prep)..."
                            aria-label={`Note for ${item.name} (${item.trayLabel})`}
                            className="h-8 w-full rounded-lg border border-[#E3C2B2] bg-[#F6DFD3] pr-2.5 pl-7.5 text-[12.5px] font-medium text-[#1D120F] placeholder-[#8A6C64] transition focus:border-[#8C211A] focus:bg-[#FEF1EA] focus:outline-none"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.dishId, item.trayId, -item.qty)}
                          aria-label={`Delete ${item.name} (${item.trayLabel})`}
                          title="Remove item"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E3C2B2] bg-[#F6DFD3] text-[#96736A] transition hover:border-[#E2B5B8] hover:bg-[#FDF1F2] hover:text-[#A11D2E]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ESTIMATED TOTAL & ORDER ACTIONS */}
          <div
            className={`rounded-xl border border-[#E2B5A1] bg-[#FBD9C9] p-3.5 space-y-2.5 shadow-[0_2px_8px_rgba(140,33,26,0.06)] ${deEmphasizedClass}`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-[12px] font-bold tracking-[0.06em] text-[#8C211A] uppercase">
                Estimated Total
              </span>
              <span className="font-display text-[22px] leading-none font-bold tabular-nums text-[#8C211A]">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <p className="text-[12.5px] leading-relaxed text-[#7A2E25]">
              Estimated catering total based on your current tray allocations. Saving or sending confirms final pricing for this ticket.
            </p>

            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <button
                type="button"
                disabled={!canSaveDraft}
                onClick={() => handleSubmitOrder('Draft')}
                className="whitespace-nowrap rounded-xl border border-[#D8A894] bg-[#FEF1EA] px-2 py-2.5 text-[13px] font-semibold text-[#2C1E1B] shadow-xs transition hover:border-[#8C211A] hover:bg-[#F9E1D5] disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[#E7BFB0]/65 disabled:text-[#9E786D] disabled:shadow-none"
              >
                Save Draft
              </button>

              <button
                type="button"
                disabled={!sectionChecks.isReady}
                onClick={() => handleSubmitOrder('Confirmed')}
                className="whitespace-nowrap rounded-xl bg-[#8C211A] px-2 py-2.5 text-[13px] font-semibold text-[#FAF4EB] shadow-[0_3px_10px_rgba(140,33,26,0.25)] transition hover:bg-[#761913] disabled:cursor-not-allowed disabled:bg-[#E7BFB0]/65 disabled:text-[#9E786D] disabled:shadow-none"
              >
                Send to Kitchen
              </button>
            </div>

            <p
              className={`text-[12px] font-medium ${
                sectionChecks.isReady ? 'text-[#116944]' : 'text-[#8C211A]'
              }`}
            >
              {orderGuidanceMessage}
            </p>
          </div>
          </div>

          {/* Readiness Information Text (Pinned) */}
          <div className={`shrink-0 border-t border-[#E7C6B6] bg-[#F9E1D5] px-4 py-2.5 sm:px-5 ${deEmphasizedClass}`}>
            {sectionChecks.isReady ? (
              <div className="flex items-center gap-2 rounded-xl border border-[#C6EDD8] bg-[#EAFBF1] px-3 py-2 text-[12.5px] font-semibold text-[#116944]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span>Ready to fire • All 5 sections configured</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-[#FDE68A] bg-[#FEF3C7] px-3 py-2 text-[12.5px] font-medium text-[#92400E]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Complete required fields and add at least 1 tray to send.</span>
              </div>
            )}
          </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
