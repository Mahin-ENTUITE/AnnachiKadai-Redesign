import React, { useState, useMemo } from 'react';
import { FolderTree, PlusCircle, CheckCircle2, UtensilsCrossed } from 'lucide-react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import FilterPanel from './components/FilterPanel';
import TableToolbar from './components/TableToolbar';
import DishTable from './components/DishTable';
import OrdersPage from './components/OrdersPage';
import CateringOrderPage from './components/CateringOrderPage';
import PlayfairPreviewPage from './components/PlayfairPreviewPage';
import {
  DishFormModal,
  CategoriesModal,
  DishDetailModal,
  ConfirmDeleteModal,
} from './components/CatalogModals';
import {
  BRANCHES,
  INITIAL_CATEGORIES,
  INITIAL_DISHES,
  INITIAL_NOTIFICATIONS,
  NAV_SECTIONS,
} from './data/catalogData';
import { INITIAL_ORDERS } from './data/ordersData';
import { CATERING_CLIENTS } from './data/cateringData';

export default function App() {
  // Shell navigation & outlet state
  const [activeNav, setActiveNav] = useState('menu');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0]);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // Catalog & Orders data state
  const [dishes, setDishes] = useState(INITIAL_DISHES);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [cateringClients, setCateringClients] = useState(CATERING_CLIENTS);

  // Filter & pagination state
  const [searchQuery, setSearchQuery] = useState('');
  const [menuType, setMenuType] = useState('Dining Menu');
  const [channel, setChannel] = useState('All Channels');
  const [visibleOnly, setVisibleOnly] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [categoryMultiSelect, setCategoryMultiSelect] = useState(false);
  const [dietaryFilter, setDietaryFilter] = useState('All');
  const [spiceFilter, setSpiceFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Column visibility
  const [visibleColumns, setVisibleColumns] = useState({
    section: true,
    portion: true,
    dietary: true,
    price: true,
    status: true,
  });

  // Modals & toast
  const [dishModalOpen, setDishModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  const [categoriesModalOpen, setCategoriesModalOpen] = useState(false);
  const [viewingDish, setViewingDish] = useState(null);
  const [dishToDelete, setDishToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  // Category counts derived dynamically, sorted by Order on card
  const categoriesWithCounts = useMemo(() => {
    return [...categories]
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((cat) => ({
        ...cat,
        count: dishes.filter((d) => d.section === cat.name).length,
      }));
  }, [categories, dishes]);

  const printedCategoriesWithCounts = useMemo(
    () => categoriesWithCounts.filter((c) => c.printed !== false),
    [categoriesWithCounts]
  );

  // Filtered dishes
  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const isAllCategories =
      selectedCategories.length === 0 ||
      selectedCategories.length >= printedCategoriesWithCounts.length;
    const categorySet = new Set(selectedCategories);

    return dishes.filter((dish) => {
      if (!isAllCategories && !categorySet.has(dish.section)) {
        return false;
      }
      if (menuType !== 'All Menus' && !dish.menus.includes(menuType)) {
        return false;
      }
      if (channel !== 'All Channels' && !dish.channels.includes(channel)) {
        return false;
      }
      if (visibleOnly && dish.status !== 'Active on Menu') {
        return false;
      }
      if (statusFilter !== 'All' && dish.status !== statusFilter) {
        return false;
      }
      if (dietaryFilter !== 'All' && dish.dietary !== dietaryFilter) {
        return false;
      }
      if (spiceFilter !== 'All' && (dish.spiceLevel || 'Medium') !== spiceFilter) {
        return false;
      }
      if (q) {
        const haystack = `${dish.name} ${dish.subtitle} ${dish.section} ${dish.ingredients}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    dishes,
    printedCategoriesWithCounts.length,
    searchQuery,
    selectedCategories,
    menuType,
    channel,
    visibleOnly,
    statusFilter,
    dietaryFilter,
    spiceFilter,
  ]);

  // Paginated slice (clamped cleanly if deletions shrink total pages)
  const totalPages = Math.max(1, Math.ceil(filteredDishes.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedDishes = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filteredDishes.slice(start, start + pageSize);
  }, [filteredDishes, safeCurrentPage, pageSize]);

  // Filter helpers (always reset to page 1)
  const updateFilter = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  // Category selection handlers (single-select vs multi-select & exclude)
  const handleSelectSingleCategory = (catName) => {
    setSelectedCategories([catName]);
    setCurrentPage(1);
  };

  const handleToggleCategory = (catName) => {
    setSelectedCategories((prev) => {
      const next = prev.includes(catName)
        ? prev.filter((c) => c !== catName)
        : [...prev, catName];
      // Normalize selecting all printed categories back to empty array ("All Items")
      if (next.length >= printedCategoriesWithCounts.length) return [];
      return next;
    });
    setCurrentPage(1);
  };

  const handleSelectAllCategories = () => {
    setSelectedCategories(printedCategoriesWithCounts.map((c) => c.name));
    setCurrentPage(1);
  };

  const handleClearCategories = () => {
    setSelectedCategories([]);
    setCurrentPage(1);
  };

  const handleToggleCategoryMultiSelect = (enabled) => {
    setCategoryMultiSelect(enabled);
    if (!enabled) {
      setSelectedCategories((prev) => (prev.length > 1 ? [] : prev));
      setCurrentPage(1);
    }
  };

  const handleClearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setMenuType('All Menus');
    setChannel('All Channels');
    setVisibleOnly(false);
    setDietaryFilter('All');
    setSpiceFilter('All');
    setStatusFilter('All');
    setCurrentPage(1);
    showToast('All filters cleared');
  };

  // Dish CRUD actions
  const handleSaveDish = (dishPayload) => {
    if (editingDish) {
      setDishes((prev) =>
        prev.map((d) => (d.id === editingDish.id ? { ...d, ...dishPayload } : d))
      );
      showToast(`Updated "${dishPayload.name}"`);
    } else {
      const created = {
        ...dishPayload,
        id: `dish-${Date.now()}`,
      };
      setDishes((prev) => [created, ...prev]);
      setCurrentPage(1);
      showToast(`Added "${dishPayload.name}" to catalog`);
    }
    setEditingDish(null);
  };

  const handleToggleVisibility = (id) => {
    setDishes((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const nextActive = d.status !== 'Active on Menu';
        showToast(
          nextActive
            ? `"${d.name}" restored to Active on Menu`
            : `"${d.name}" marked Out of Stock`
        );
        return {
          ...d,
          status: nextActive ? 'Active on Menu' : 'Out of Stock',
          outOfStock: !nextActive,
        };
      })
    );
  };

  const handleDuplicateDish = (dish) => {
    const copy = {
      ...dish,
      id: `dish-${Date.now()}`,
      name: `${dish.name} (Copy)`,
    };
    setDishes((prev) => [copy, ...prev]);
    setCurrentPage(1);
    showToast(`Duplicated "${dish.name}"`);
  };

  const handleRequestDeleteDish = (id) => {
    const target = dishes.find((d) => d.id === id);
    if (target) setDishToDelete(target);
  };

  const handleConfirmDeleteDish = () => {
    if (!dishToDelete) return;
    setDishes((prev) => prev.filter((d) => d.id !== dishToDelete.id));
    showToast(`Removed "${dishToDelete.name}" from catalog`);
    setDishToDelete(null);
  };

  const handleAddCategory = ({ name, description, order, printed }) => {
    const prefix = name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'CAT';
    setCategories((prev) => [
      ...prev,
      {
        id: `cat-${Date.now()}`,
        name,
        codePrefix: prefix,
        targetCount: 0,
        order: order ?? prev.length,
        printed: printed !== false,
        description,
      },
    ]);
    showToast(`Added section "${name}"`);
  };

  const handleUpdateCategory = ({ id, name: nextName, description: nextDescription, order, printed }) => {
    const existing = categories.find((c) => c.id === id);
    if (!existing) return;
    const oldName = existing.name;
    setCategories((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              name: nextName,
              description: nextDescription,
              order,
              printed,
            }
          : c
      )
    );
    if (oldName !== nextName) {
      setDishes((prev) =>
        prev.map((d) => (d.section === oldName ? { ...d, section: nextName } : d))
      );
      setSelectedCategories((prev) =>
        prev.map((catName) => (catName === oldName ? nextName : catName))
      );
    }
    if (printed === false) {
      setSelectedCategories((prev) => prev.filter((catName) => catName !== nextName));
    }
    showToast(`Updated section "${nextName}"`);
  };

  const handleDeleteCategory = (catId) => {
    const target = categories.find((c) => c.id === catId);
    if (!target) return;
    setCategories((prev) => prev.filter((c) => c.id !== catId));
    setSelectedCategories((prev) => prev.filter((name) => name !== target.name));
    showToast(`Deleted category "${target.name}"`);
  };

  // Orders lifecycle handlers
  const handleConfirmOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'Confirmed',
              paymentStatus: o.paymentStatus === 'Not billed' ? 'Unpaid' : o.paymentStatus,
            }
          : o
      )
    );
    showToast(`Confirmed ${orderId} — pricing frozen`);
  };

  const handleWithdrawOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Withdrawn' } : o))
    );
    showToast(`Withdrew ${orderId}`);
  };

  const handleMarkOrderPaid = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              paymentStatus: 'Paid',
              paidAmount: o.subtotal,
              paidBy: 'Mahin',
            }
          : o
      )
    );
    showToast(`Marked ${orderId} as Paid`);
  };

  const handleUpdateDraftCustomer = (orderId, customerName) => {
    const trimmed = customerName.trim() || 'Walk-in';
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, customer: trimmed } : o))
    );
    showToast(`Updated customer on ${orderId}`);
  };

  const handleAddCateringClient = ({ name, phone, email }) => {
    const maxNum = cateringClients.reduce((max, c) => {
      const m = /^cli-(\d+)$/.exec(c.id);
      return m ? Math.max(max, parseInt(m[1], 10)) : max;
    }, 0);
    const created = {
      id: `cli-${maxNum + 1}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      defaultAddress: '',
    };
    setCateringClients((prev) => [created, ...prev]);
    showToast(`Saved customer "${created.name}"`);
    return created;
  };

  const handleUpdateCateringClient = (clientId, { name, phone, email }) => {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    setCateringClients((prev) =>
      prev.map((c) =>
        c.id === clientId
          ? {
              ...c,
              name: trimmedName,
              phone: trimmedPhone,
              email: trimmedEmail,
            }
          : c
      )
    );
    showToast(`Updated customer "${trimmedName}"`);
  };

  const handleCreateCateringOrder = (payload) => {
    const maxNum = orders.reduce((max, o) => {
      const m = /^ORD-(\d+)$/.exec(o.id);
      return m ? Math.max(max, parseInt(m[1], 10)) : max;
    }, 0);
    const newId = `ORD-${String(maxNum + 1).padStart(6, '0')}`;
    const now = new Date();
    const takenLabel = now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

    const created = {
      ...payload,
      id: newId,
      takenAt: now.toISOString(),
      takenLabel,
    };

    setOrders((prev) => [created, ...prev]);
    setActiveNav('orders-list');
    showToast(
      payload.status === 'Confirmed'
        ? `Sent ${newId} to kitchen ($${payload.subtotal.toFixed(2)})`
        : `Saved ${newId} as Draft`
    );
  };

  const handleExportCsv = () => {
    const headers = [
      'Dish Name',
      'Subtitle',
      'Section',
      'Portion',
      'Dietary',
      'Price USD',
      'Catalog State',
    ];
    const rows = filteredDishes.map((d) => [
      `"${d.name.replace(/"/g, '""')}"`,
      `"${d.subtitle.replace(/"/g, '""')}"`,
      `"${d.section}"`,
      `"${d.portion}"`,
      d.dietary,
      d.priceUsd.toFixed(2),
      `"${d.status}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'annachi-kadai-dishes-catalog.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredDishes.length} dishes to CSV`);
  };

  const activeNavMeta = useMemo(() => {
    for (const sec of NAV_SECTIONS) {
      for (const item of sec.items) {
        if (item.id === activeNav) return item;
        if (item.children) {
          const child = item.children.find((c) => c.id === activeNav);
          if (child) return { ...child, parentLabel: item.label };
        }
      }
    }
    return { id: 'menu', label: 'Menu' };
  }, [activeNav]);

  const isPlayfairPreview = activeNav === 'font-playfair';

  return (
    <div
      style={
        isPlayfairPreview
          ? {
              fontFamily: 'var(--font-serif)',
              '--font-sans': 'var(--font-serif)',
            }
          : undefined
      }
      className="flex min-h-screen bg-[#F2EAE0] text-[#1F1411]"
    >
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          selectedBranch={selectedBranch}
          onSelectBranch={(b) => {
            setSelectedBranch(b);
            showToast(`Switched POS terminal to ${b.location}`);
          }}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
          }
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-7">
          {activeNav === 'menu' ? (
            <div className="space-y-5">
              {/* Page Title & Primary CTAs */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.11em] uppercase">
                    <span className="text-[#8E7B74]">Menu Architecture</span>
                    <span className="text-[#B9A79E]">/</span>
                    <span className="text-[#8C211A]">Catalog &amp; Inventory</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <h1 className="font-display text-[29px] leading-none font-bold tracking-tight text-[#1D120F] sm:text-[32px]">
                      Dishes &amp; Catalog
                    </h1>
                    <span className="inline-flex items-center rounded-full bg-[#EFE7DF] px-3 py-1 text-[12.5px] font-semibold text-[#5E4E48]">
                      {dishes.length} Active Recipes
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCategoriesModalOpen(true)}
                    className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#DFD5CA] bg-[#F5EFE8] px-4 py-2.5 text-[14px] font-semibold text-[#2C1E1B] shadow-[0_1px_2px_rgba(31,20,17,0.03)] transition hover:bg-[#ECE3D8] sm:flex-initial"
                  >
                    <FolderTree className="h-4 w-4 text-[#6B5A53]" />
                    <span>Manage Categories ({categories.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingDish(null);
                      setDishModalOpen(true);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#8C211A] px-4 py-2.5 text-[14px] font-semibold text-[#FAF4EB] shadow-[0_3px_10px_rgba(140,33,26,0.28)] transition hover:bg-[#761913] sm:flex-initial"
                  >
                    <PlusCircle className="h-4 w-4" />
                    <span>Add Dish</span>
                  </button>
                </div>
              </div>

              {/* Unified Search & Category Filter Card */}
              <FilterPanel
                searchQuery={searchQuery}
                onSearchChange={updateFilter(setSearchQuery)}
                menuType={menuType}
                onMenuTypeChange={updateFilter(setMenuType)}
                channel={channel}
                onChannelChange={updateFilter(setChannel)}
                visibleOnly={visibleOnly}
                onVisibleOnlyChange={updateFilter(setVisibleOnly)}
                selectedCategories={selectedCategories}
                onSelectSingleCategory={handleSelectSingleCategory}
                onToggleCategory={handleToggleCategory}
                onSelectAllCategories={handleSelectAllCategories}
                onClearCategories={handleClearCategories}
                categoryMultiSelect={categoryMultiSelect}
                onToggleCategoryMultiSelect={handleToggleCategoryMultiSelect}
                categoriesWithCounts={printedCategoriesWithCounts}
                totalDishCount={dishes.length}
                filteredCount={filteredDishes.length}
                dietaryFilter={dietaryFilter}
                onClearDietary={() => updateFilter(setDietaryFilter)('All')}
                spiceFilter={spiceFilter}
                onClearSpiceFilter={() => updateFilter(setSpiceFilter)('All')}
                statusFilter={statusFilter}
                onClearStatusFilter={() => updateFilter(setStatusFilter)('All')}
                onClearAllFilters={handleClearAllFilters}
              />

              {/* Table Action Toolbar */}
              <TableToolbar
                dietaryFilter={dietaryFilter}
                onDietaryChange={updateFilter(setDietaryFilter)}
                spiceFilter={spiceFilter}
                onSpiceChange={updateFilter(setSpiceFilter)}
                statusFilter={statusFilter}
                onStatusFilterChange={updateFilter(setStatusFilter)}
                visibleColumns={visibleColumns}
                onToggleColumn={(key) =>
                  setVisibleColumns((prev) => ({ ...prev, [key]: !prev[key] }))
                }
                onExportCsv={handleExportCsv}
              />

              {/* Dishes Data Table + Pagination */}
              <DishTable
                dishes={paginatedDishes}
                totalFilteredCount={filteredDishes.length}
                totalCatalogCount={dishes.length}
                currentPage={safeCurrentPage}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={(size) => {
                  setPageSize(size);
                  setCurrentPage(1);
                }}
                visibleColumns={visibleColumns}
                onEditDish={(dish) => {
                  setEditingDish(dish);
                  setDishModalOpen(true);
                }}
                onToggleVisibility={handleToggleVisibility}
                onDuplicateDish={handleDuplicateDish}
                onDeleteDish={handleRequestDeleteDish}
                onViewDish={setViewingDish}
              />
            </div>
          ) : activeNav === 'orders-list' ? (
            <OrdersPage
              orders={orders}
              onOpenCateringOrder={() => setActiveNav('orders-catering')}
              onConfirmOrder={handleConfirmOrder}
              onWithdrawOrder={handleWithdrawOrder}
              onMarkPaid={handleMarkOrderPaid}
              onUpdateDraftCustomer={handleUpdateDraftCustomer}
            />
          ) : activeNav === 'orders-catering' ? (
            <CateringOrderPage
              clients={cateringClients}
              onAddClient={handleAddCateringClient}
              onUpdateClient={handleUpdateCateringClient}
              onCreateOrder={handleCreateCateringOrder}
              onDiscard={() => {
                setActiveNav('orders-list');
                showToast('Returned to Orders');
              }}
            />
          ) : isPlayfairPreview ? (
            <PlayfairPreviewPage onOpenMenu={() => setActiveNav('menu')} />
          ) : (
            <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-[#E2D7CA] bg-[#FBF6EE] p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3ECE2] text-[#8C211A]">
                <UtensilsCrossed className="h-6 w-6" />
              </div>
              {activeNavMeta.parentLabel && (
                <div className="mt-4 text-[11.5px] font-semibold tracking-[0.11em] text-[#8C211A] uppercase">
                  {activeNavMeta.parentLabel} / {activeNavMeta.label}
                </div>
              )}
              <h2 className="font-display mt-2 text-2xl font-bold text-[#1D120F]">
                {activeNavMeta.label}
              </h2>
              <p className="mt-2 text-[14.5px] text-[#7D6C66]">
                This module is queued next in the Annachi Kadai Console build for{' '}
                {selectedBranch.location}.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                {activeNav.startsWith('orders-') && (
                  <button
                    type="button"
                    onClick={() => setActiveNav('orders-list')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#8C211A] px-5 py-2.5 text-[14px] font-semibold text-[#FAF4EB] hover:bg-[#751913]"
                  >
                    Go to Orders
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveNav('menu')}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[14px] font-semibold transition ${
                    activeNav.startsWith('orders-')
                      ? 'border border-[#DFD5CA] bg-[#F3ECE2] text-[#2C1E1B] hover:bg-[#EAE1D6]'
                      : 'bg-[#8C211A] text-[#FAF4EB] hover:bg-[#751913]'
                  }`}
                >
                  Return to Dishes &amp; Catalog
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <DishFormModal
        isOpen={dishModalOpen}
        initialDish={editingDish}
        categories={categories}
        onClose={() => {
          setDishModalOpen(false);
          setEditingDish(null);
        }}
        onSave={handleSaveDish}
      />

      <CategoriesModal
        isOpen={categoriesModalOpen}
        categoriesWithCounts={categoriesWithCounts}
        activeMenuLabel={menuType}
        onClose={() => setCategoriesModalOpen(false)}
        onSelectCategory={(catName) => {
          if (categoryMultiSelect) {
            handleToggleCategory(catName);
          } else {
            handleSelectSingleCategory(catName);
          }
        }}
        onAddCategory={handleAddCategory}
        onUpdateCategory={handleUpdateCategory}
        onDeleteCategory={handleDeleteCategory}
      />

      <DishDetailModal
        dish={viewingDish}
        onClose={() => setViewingDish(null)}
        onEdit={(dish) => {
          setEditingDish(dish);
          setDishModalOpen(true);
        }}
        onToggleVisibility={handleToggleVisibility}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(dishToDelete)}
        title={`Remove "${dishToDelete?.name}"?`}
        message={`Are you sure you want to remove "${dishToDelete?.name}" from the dish catalog?`}
        detail={
          dishToDelete
            ? `Section: ${dishToDelete.section} • Base Price: $${Number(
                dishToDelete.priceUsd
              ).toFixed(2)} USD`
            : null
        }
        confirmLabel="Remove Dish"
        onCancel={() => setDishToDelete(null)}
        onConfirm={handleConfirmDeleteDish}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl bg-[#1D0D0C] px-4 py-3 text-[13.5px] font-medium text-[#FAF3EC] shadow-xl ring-1 ring-white/10">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
