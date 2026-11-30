import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Plus,
  Utensils,
  Flame,
  CheckCircle2,
  EyeOff,
  Search,
  FolderTree,
  Pencil,
  Trash2,
  Check,
  AlertTriangle,
  Upload,
  ChevronsUpDown,
} from 'lucide-react';

const PRICING_UNITS = [
  'Quarter tray',
  'Half tray',
  'Three quarter tray',
  'Full tray',
  'Plate',
  'Bowl',
  'Cup',
  'Parcel Pack',
  '250 grams',
  '500 grams',
  'Unlimited Feast',
];

const PRICING_STATES = ['Available', 'Sold out', 'Unavailable', 'Negotiated'];

const PRESET_DISH_IMAGES = [
  { label: 'Rasam', src: '/images/rasam.jpg' },
  { label: 'Starter', src: '/images/chilly-idly.jpg' },
  { label: 'Roast', src: '/images/kozhi-sukka.jpg' },
  { label: 'Parotta', src: '/images/kizhi-parotta.jpg' },
  { label: 'Thali', src: '/images/virundhu-thali.jpg' },
];

export function DishFormModal({ isOpen, initialDish, categories, onClose, onSave }) {
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    section: categories[0]?.name || 'Soup',
    portion: '1 Portion',
    dietary: 'Veg',
    priceUsd: '8.99',
    status: 'Active on Menu',
    spiceLevel: 'Medium',
    ingredients: '',
    image: '/images/kozhi-sukka.jpg',
    pricingOptions: [],
  });

  useEffect(() => {
    if (!isOpen) return;
    if (initialDish) {
      setForm({
        name: initialDish.name,
        section: initialDish.section,
        portion: initialDish.portion,
        dietary: initialDish.dietary || 'Unstated',
        priceUsd: String(initialDish.priceUsd),
        status: initialDish.status,
        spiceLevel: initialDish.spiceLevel || 'Medium',
        ingredients: initialDish.ingredients || '',
        image: initialDish.image,
        pricingOptions: Array.isArray(initialDish.pricingOptions)
          ? initialDish.pricingOptions.map((opt, idx) => ({
              id: opt.id || `opt-${idx}-${Date.now()}`,
              unit: opt.unit || PRICING_UNITS[0],
              state: opt.state || 'Available',
              price: opt.price ?? '',
              servingLabel: opt.servingLabel || '',
              order: opt.order ?? idx,
            }))
          : [],
      });
    } else {
      setForm({
        name: '',
        section: categories[0]?.name || 'Soup',
        portion: '250 grams',
        dietary: 'Non-Veg',
        priceUsd: '11.99',
        status: 'Active on Menu',
        spiceLevel: 'Medium',
        ingredients: 'Fresh ground Chettinad spices, shallots, curry leaves',
        image: '/images/kozhi-sukka.jpg',
        pricingOptions: [],
      });
    }
  }, [isOpen, initialDish, categories]);

  if (!isOpen) return null;

  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddPricingOption = () => {
    const usedUnits = new Set(form.pricingOptions.map((o) => o.unit));
    const nextUnit =
      PRICING_UNITS.find((u) => !usedUnits.has(u)) || PRICING_UNITS[0];
    const nextOrder = form.pricingOptions.length;
    setForm((prev) => ({
      ...prev,
      pricingOptions: [
        ...prev.pricingOptions,
        {
          id: `opt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          unit: nextUnit,
          state: 'Available',
          price: '',
          servingLabel: '',
          order: nextOrder,
        },
      ],
    }));
  };

  const handleUpdatePricingOption = (optId, field, value) => {
    setForm((prev) => ({
      ...prev,
      pricingOptions: prev.pricingOptions.map((opt) => {
        if (opt.id !== optId) return opt;
        if (field === 'state' && value === 'Negotiated') {
          return { ...opt, state: value, price: '' };
        }
        return { ...opt, [field]: value };
      }),
    }));
  };

  const handleRemovePricingOption = (optId) => {
    setForm((prev) => ({
      ...prev,
      pricingOptions: prev.pricingOptions.filter((opt) => opt.id !== optId),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const sortedPricing = [...form.pricingOptions]
      .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
      .map((opt) => ({
        ...opt,
        order: Math.max(0, parseInt(opt.order, 10) || 0),
        price: opt.price === '' ? '' : String(opt.price),
      }));

    onSave({
      ...initialDish,
      ...form,
      code: initialDish?.code || '',
      subtitle: initialDish?.subtitle || '',
      priceUsd: parseFloat(form.priceUsd) || 0,
      pricingOptions: sortedPricing,
      outOfStock: form.status === 'Hidden (Sold Out)',
      menus: initialDish?.menus || ['Dining Menu', 'Takeaway Menu', 'Delivery Menu'],
      channels: initialDish?.channels || ['POS Counter', 'Swiggy / Zomato', 'QR Table Order'],
    });
    onClose();
  };

  const usedUnitsByOthers = (currentId) =>
    new Set(
      form.pricingOptions.filter((o) => o.id !== currentId).map((o) => o.unit)
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]">
      <div className="warm-scroll max-h-[92vh] w-full max-w-[820px] overflow-y-auto rounded-2xl border border-[#E6DDD3] bg-[#FBF6EE] shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#EFE9E2] bg-[#FBF6EE] px-6 py-4">
          <div>
            <div className="text-[11.5px] font-bold tracking-wider text-[#8C211A] uppercase">
              Menu Architecture
            </div>
            <h2 className="font-display text-xl font-bold text-[#1D120F]">
              {initialDish ? 'Edit Dish Recipe' : 'Add New Dish to Catalog'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-[#7D6C66] hover:bg-[#F3ECE2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6 text-[14px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[12.5px] font-semibold text-[#4E3F3A]">
                Dish Name *
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Karaikudi Mutton Roast"
                className="h-10 w-full rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] px-3 focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[12.5px] font-semibold text-[#4E3F3A]">
                Menu Section
              </label>
              <select
                value={form.section}
                onChange={(e) => setForm({ ...form, section: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] px-3 focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[12.5px] font-semibold text-[#4E3F3A]">
                Portion Size
              </label>
              <input
                value={form.portion}
                onChange={(e) => setForm({ ...form, portion: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] px-3 focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[12.5px] font-semibold text-[#4E3F3A]">
                Base Price (USD $)
              </label>
              <input
                type="number"
                step="0.01"
                value={form.priceUsd}
                onChange={(e) => setForm({ ...form, priceUsd: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] px-3 focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[12.5px] font-semibold text-[#4E3F3A]">
                Dietary Classification
              </label>
              <div className="flex gap-2">
                {['Veg', 'Non-Veg', 'Unstated'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setForm({ ...form, dietary: opt })}
                    className={`flex-1 rounded-xl border py-2 text-[13.5px] font-semibold transition ${
                      form.dietary === opt
                        ? 'border-[#8C211A] bg-[#FAF0EE] text-[#8C211A]'
                        : 'border-[#E5DCD2] bg-[#F3ECE2] text-[#4E3F3A] hover:bg-[#F2EAE0]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[12.5px] font-semibold text-[#4E3F3A]">
                Catalog State
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] px-3 focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none"
              >
                <option value="Active on Menu">Active on Menu</option>
                <option value="Hidden (Sold Out)">Hidden (Sold Out)</option>
              </select>
            </div>
          </div>

          {/* Image Update Section */}
          <div>
            <label className="mb-1.5 block text-[12.5px] font-semibold text-[#4E3F3A]">
              Dish Image
            </label>
            <div className="flex flex-col gap-3 rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] p-3 sm:flex-row sm:items-center">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#DFD4C8] bg-[#FBF6EE]">
                <img
                  src={form.image}
                  alt={form.name || 'Dish preview'}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#8C211A] bg-[#FBF6EE] px-3 py-1.5 text-[13px] font-semibold text-[#8C211A] transition hover:bg-[#FDF5F4]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>{initialDish ? 'Update Image' : 'Upload Image'}</span>
                  </button>
                  <span className="text-[12px] text-[#7D6C66]">
                    Upload a custom dish photo or pick a preset below
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {PRESET_DISH_IMAGES.map((img) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setForm({ ...form, image: img.src })}
                      title={img.label}
                      className={`overflow-hidden rounded-lg border-2 p-0.5 transition ${
                        form.image === img.src
                          ? 'border-[#8C211A] bg-[#FBF6EE]'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.label}
                        className="h-10 w-full rounded-md object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[12.5px] font-semibold text-[#4E3F3A]">
              Key Ingredients &amp; Allergens
            </label>
            <textarea
              rows={2}
              value={form.ingredients}
              onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
              className="w-full rounded-xl border border-[#E5DCD2] bg-[#F3ECE2] p-3 text-[13.5px] focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none"
            />
          </div>

          {/* Pricing Section (Last Section) */}
          <div className="border-t border-[#EFE9E2] pt-4 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-[17px] font-bold text-[#1D120F]">
                  Pricing
                </h3>
                <p className="mt-0.5 text-[13px] text-[#6E5D57]">
                  One option per unit. A price that is negotiated or not offered carries no number.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddPricingOption}
                disabled={form.pricingOptions.length >= PRICING_UNITS.length}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#8C211A] bg-[#FBF6EE] px-4 py-1.5 text-[13.5px] font-semibold text-[#8C211A] transition hover:bg-[#FDF5F4] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add option</span>
              </button>
            </div>

            {form.pricingOptions.length > 0 && (
              <div className="space-y-3 pt-1">
                {form.pricingOptions.map((opt) => {
                  const takenUnits = usedUnitsByOthers(opt.id);
                  return (
                    <div
                      key={opt.id}
                      className="rounded-2xl border border-[#DFD4C8] bg-[#F3ECE2] p-3.5"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:flex md:items-start md:gap-2.5">
                        {/* Unit* */}
                        <div className="relative md:min-w-[148px] md:flex-[1.35]">
                          <span className="pointer-events-none absolute -top-2 left-2.5 z-10 bg-[#F3ECE2] px-1 text-[11.5px] font-medium text-[#5C4D48]">
                            Unit*
                          </span>
                          <select
                            value={opt.unit}
                            onChange={(e) =>
                              handleUpdatePricingOption(opt.id, 'unit', e.target.value)
                            }
                            aria-label="Unit"
                            className="h-11 w-full appearance-none rounded-xl border border-[#CFC4B9] bg-[#FBF6EE] pr-7 pl-3 text-[14px] font-medium text-[#1D120F] focus:border-[#8C211A] focus:outline-none"
                          >
                            {PRICING_UNITS.map((unit) => (
                              <option
                                key={unit}
                                value={unit}
                                disabled={takenUnits.has(unit)}
                              >
                                {unit}
                              </option>
                            ))}
                          </select>
                          <ChevronsUpDown className="pointer-events-none absolute top-3.5 right-2 h-3.5 w-3.5 text-[#7D6C66]" />
                        </div>

                        {/* State */}
                        <div className="relative md:min-w-[116px] md:flex-1">
                          <span className="pointer-events-none absolute -top-2 left-2.5 z-10 bg-[#F3ECE2] px-1 text-[11.5px] font-medium text-[#5C4D48]">
                            State
                          </span>
                          <select
                            value={opt.state}
                            onChange={(e) =>
                              handleUpdatePricingOption(opt.id, 'state', e.target.value)
                            }
                            aria-label="State"
                            className="h-11 w-full appearance-none rounded-xl border border-[#CFC4B9] bg-[#FBF6EE] pr-6 pl-2.5 text-[14px] font-medium text-[#1D120F] focus:border-[#8C211A] focus:outline-none"
                          >
                            {PRICING_STATES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                          <ChevronsUpDown className="pointer-events-none absolute top-3.5 right-2 h-3.5 w-3.5 text-[#7D6C66]" />
                        </div>

                        {/* Price* */}
                        <div className="relative md:min-w-[96px] md:flex-[0.9]">
                          <span className="pointer-events-none absolute -top-2 left-2.5 z-10 bg-[#F3ECE2] px-1 text-[11.5px] font-medium text-[#5C4D48]">
                            Price*
                          </span>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={opt.price}
                            disabled={opt.state === 'Negotiated'}
                            onChange={(e) =>
                              handleUpdatePricingOption(opt.id, 'price', e.target.value)
                            }
                            placeholder={opt.state === 'Negotiated' ? '—' : '0'}
                            aria-label="Price"
                            className="h-11 w-full rounded-xl border border-[#CFC4B9] bg-[#FBF6EE] px-3 text-[14px] font-medium text-[#1D120F] placeholder-[#9A8881] focus:border-[#8C211A] focus:outline-none disabled:bg-[#F3EDE6] disabled:text-[#8E7D77]"
                          />
                        </div>

                        {/* Serving label */}
                        <div className="md:min-w-[136px] md:flex-[1.2]">
                          <div className="relative">
                            <span className="pointer-events-none absolute -top-2 left-2.5 z-10 bg-[#F3ECE2] px-1 text-[11.5px] font-medium text-[#5C4D48]">
                              Serving label
                            </span>
                            <input
                              type="text"
                              value={opt.servingLabel}
                              onChange={(e) =>
                                handleUpdatePricingOption(
                                  opt.id,
                                  'servingLabel',
                                  e.target.value
                                )
                              }
                              placeholder="e.g. 1/4 TRAY"
                              aria-label="Serving label"
                              className="h-11 w-full rounded-xl border border-[#CFC4B9] bg-[#FBF6EE] px-3 text-[14px] font-medium text-[#1D120F] placeholder-[#A89890] focus:border-[#8C211A] focus:outline-none"
                            />
                          </div>
                          <div className="mt-1 pl-1 text-[11.5px] text-[#6E5D57]">
                            Optional.
                          </div>
                        </div>

                        {/* Order + Remove */}
                        <div className="flex h-11 shrink-0 items-center justify-end gap-2 sm:col-span-2 md:col-span-auto">
                          <label className="text-[12.5px] font-medium text-[#5C4D48]">
                            Order
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={opt.order}
                            onChange={(e) =>
                              handleUpdatePricingOption(opt.id, 'order', e.target.value)
                            }
                            aria-label="Order"
                            className="h-9 w-14 rounded-lg border border-[#CFC4B9] bg-[#FBF6EE] px-2 text-center text-[14px] font-medium text-[#1D120F] focus:border-[#8C211A] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemovePricingOption(opt.id)}
                            title="Remove option"
                            aria-label="Remove pricing option"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8B6A66] transition hover:bg-[#FCE4E6] hover:text-[#A11D2E]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[#EFE9E2] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E3D9CE] bg-[#F3ECE2] px-4 py-2 font-semibold text-[#4E3F3A] hover:bg-[#EFE7DF]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#8C211A] px-5 py-2 font-semibold text-[#FAF4EB] shadow-sm hover:bg-[#761913]"
            >
              {initialDish ? 'Save Changes' : 'Add to Catalog'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ConfirmDeleteModal({
  isOpen,
  title,
  message,
  detail,
  confirmLabel = 'Delete',
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCancel();
      }
    }
    document.addEventListener('keydown', handleKeyDown, true);
    return () => document.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
    >
      <div
        onClick={onCancel}
        className="fixed inset-0"
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#E6DDD3] bg-[#FBF6EE] p-6 shadow-2xl">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCE4E6] text-[#A11D2E]">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3
              id="confirm-delete-title"
              className="font-display text-lg font-bold text-[#1D120F]"
            >
              {title}
            </h3>
            <p className="mt-1 text-[14px] leading-relaxed text-[#4E3F3A]">
              {message}
            </p>
            {detail && (
              <div className="mt-2.5 rounded-xl border border-[#F3D2D6] bg-[#FDF5F6] px-3 py-2 text-[13px] font-medium text-[#8C1D2B]">
                {detail}
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-[#DFD5CA] bg-[#F3ECE2] px-4 py-2 text-[13.5px] font-semibold text-[#2C1E1B] transition hover:bg-[#EFE7DF]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-[#A11D2E] px-4 py-2 text-[13.5px] font-semibold text-[#FAF4EB] shadow-sm transition hover:bg-[#861524]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function CategoryFormModal({
  isOpen,
  initialCategory,
  activeMenuLabel = 'Dining Menu',
  defaultOrder = 0,
  onClose,
  onSave,
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [order, setOrder] = useState('0');
  const [printed, setPrinted] = useState(true);
  const [nameError, setNameError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialCategory) {
      setName(initialCategory.name || '');
      setDescription(initialCategory.description || '');
      setOrder(String(initialCategory.order ?? 0));
      setPrinted(initialCategory.printed !== false);
    } else {
      setName('');
      setDescription('');
      setOrder(String(defaultOrder));
      setPrinted(true);
    }
    setNameError(false);
  }, [isOpen, initialCategory, defaultOrder]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown, true);
    return () => document.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEditing = Boolean(initialCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setNameError(true);
      return;
    }
    onSave({
      id: initialCategory?.id,
      name: name.trim(),
      description: description.trim(),
      order: Math.max(0, parseInt(order, 10) || 0),
      printed,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-form-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
    >
      <div onClick={onClose} className="fixed inset-0" />

      <div className="relative z-10 w-full max-w-[500px] rounded-3xl border border-[#E5DCD2] bg-[#F3ECE2] p-7 shadow-2xl">
        <h3
          id="category-form-title"
          className="font-display text-[25px] leading-tight font-bold text-[#1D120F]"
        >
          {isEditing ? 'Edit section' : 'New section'}
        </h3>
        <p className="mt-1.5 text-[14px] text-[#4E3F3A]">
          On the <span className="font-bold text-[#1D120F]">{activeMenuLabel}</span> card.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          {/* Section name */}
          <div>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (e.target.value.trim()) setNameError(false);
              }}
              placeholder="Section name*"
              className={`h-12 w-full rounded-xl border bg-[#FBF6EE]/90 px-4 text-[15px] text-[#1D120F] transition focus:bg-[#FBF6EE] focus:outline-none ${
                nameError
                  ? 'border-[#B42318] placeholder-[#B42318] focus:border-[#B42318]'
                  : 'border-[#CFC4B9] placeholder-[#7A6963] focus:border-[#9F291E]'
              }`}
            />
            {nameError && (
              <p className="mt-1 pl-1 text-[13px] font-medium text-[#B42318]">
                Give the section a name.
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              className="w-full resize-y rounded-xl border border-[#CFC4B9] bg-[#FBF6EE]/90 px-4 py-3 text-[14.5px] text-[#1D120F] placeholder-[#6E5D57] transition focus:border-[#9F291E] focus:bg-[#FBF6EE] focus:outline-none"
            />
            <p className="mt-1 pl-1 text-[12.5px] text-[#5C4D48]">
              Optional. Left empty, the section prints without a blurb.
            </p>
          </div>

          {/* Order on card + Printed on the card */}
          <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2 sm:items-start">
            <div>
              <div className="relative">
                <span className="pointer-events-none absolute -top-2 left-3 bg-[#F3ECE2] px-1 text-[12px] font-medium text-[#5C4D48]">
                  Order on card
                </span>
                <input
                  type="number"
                  min={0}
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                  aria-label="Order on card"
                  className="h-12 w-full rounded-xl border border-[#CFC4B9] bg-[#FBF6EE]/90 px-4 text-[16px] font-medium text-[#1D120F] focus:border-[#9F291E] focus:bg-[#FBF6EE] focus:outline-none"
                />
              </div>
              <p className="mt-1.5 pl-1 text-[12.5px] text-[#5C4D48]">
                Lower appears first.
              </p>
            </div>

            <div className="pt-1">
              <button
                type="button"
                role="switch"
                aria-checked={printed}
                onClick={() => setPrinted((p) => !p)}
                className="flex items-center gap-3 text-left"
              >
                <span
                  className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors ${
                    printed ? 'bg-[#9F291E]' : 'bg-[#CFC4B9]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 transform items-center justify-center rounded-full bg-[#FBF6EE] shadow transition-transform ${
                      printed ? 'translate-x-[28px]' : 'translate-x-[4px]'
                    }`}
                  >
                    {printed && (
                      <Check className="h-3.5 w-3.5 text-[#9F291E]" strokeWidth={2.75} />
                    )}
                  </span>
                </span>
                <span className="text-[14.5px] font-medium text-[#1D120F]">
                  Printed on the card
                </span>
              </button>
              <p className="mt-2 text-[12.5px] leading-snug text-[#5C4D48]">
                Turn off to keep the section on file without printing it.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 text-[14.5px] font-semibold text-[#8C211A] transition hover:text-[#6D1611]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#9F291E] px-6 py-2.5 text-[14.5px] font-semibold text-[#FAF4EB] shadow-sm transition hover:bg-[#831E15]"
            >
              {isEditing ? 'Save changes' : 'Add section'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function CategoriesModal({
  isOpen,
  categoriesWithCounts,
  activeMenuLabel = 'Dining Menu',
  onClose,
  onSelectCategory,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
}) {
  const [catFilter, setCatFilter] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [confirmDeleteCat, setConfirmDeleteCat] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setFormOpen(false);
      setEditingCategory(null);
      setConfirmDeleteCat(null);
      return;
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape' && !confirmDeleteCat && !formOpen) onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, confirmDeleteCat, formOpen]);

  const openCreateModal = () => {
    setEditingCategory(null);
    setFormOpen(true);
  };

  const openEditModal = (cat) => {
    setEditingCategory(cat);
    setFormOpen(true);
  };

  const handleSaveCategoryForm = (payload) => {
    if (payload.id) {
      onUpdateCategory(payload);
    } else {
      onAddCategory(payload);
    }
  };

  const filteredCats = catFilter.trim()
    ? categoriesWithCounts.filter(
        (c) =>
          c.name.toLowerCase().includes(catFilter.trim().toLowerCase()) ||
          c.description.toLowerCase().includes(catFilter.trim().toLowerCase())
      )
    : categoriesWithCounts;

  const totalDishes = categoriesWithCounts.reduce((sum, c) => sum + c.count, 0);

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex justify-end transition-[visibility] duration-300 ${
        isOpen ? 'visible' : 'invisible pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/45 backdrop-blur-[1px] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Right Slide-over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Manage Categories"
        className={`relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E6DDD3] bg-[#FBF6EE] shadow-2xl transition-transform duration-300 ease-out sm:max-w-lg ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#EFE9E2] bg-[#F3ECE2] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3E7E4] text-[#8C211A]">
              <FolderTree className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="text-[11.5px] font-bold tracking-wider text-[#8C211A] uppercase">
                Catalog Architecture
              </div>
              <h2 className="font-display text-xl font-bold text-[#1D120F]">
                Manage Categories ({categoriesWithCounts.length})
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close categories panel"
            className="rounded-xl p-2 text-[#7D6C66] transition hover:bg-[#EFE7DF] hover:text-[#1D120F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Bar + "+ New Category" Button Row */}
        <div className="border-b border-[#EFE9E2] bg-[#FBF6EE] px-6 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8C7A74]" />
              <input
                type="text"
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                placeholder="Search categories..."
                className="h-9 w-full rounded-xl border border-[#E6DDD3] bg-[#F3ECE2] pr-8 pl-9 text-[13.5px] text-[#221512] placeholder-[#8E7D77] focus:border-[#8C211A] focus:bg-[#FBF6EE] focus:outline-none"
              />
              {catFilter && (
                <button
                  type="button"
                  onClick={() => setCatFilter('')}
                  aria-label="Clear category filter"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#8C7A74] hover:text-[#1D120F]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-[#8C211A] px-3.5 text-[13.5px] font-semibold text-[#FAF4EB] shadow-sm transition hover:bg-[#751913]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Category</span>
            </button>
          </div>
        </div>

        {/* Scrollable Category List */}
        <div className="warm-scroll flex-1 overflow-y-auto px-6 py-4 space-y-2.5">
          {filteredCats.map((cat) => (
            <div
              key={cat.id}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#E2D7CA] bg-[#FBF6EE] p-3.5 transition hover:border-[#8C211A]/45 hover:bg-[#FDF8F6]"
            >
              <button
                type="button"
                onClick={() => {
                  onSelectCategory(cat.name);
                  onClose();
                }}
                className="min-w-0 flex-1 text-left"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[14.5px] font-semibold text-[#1F1411]">
                    {cat.name}
                  </span>
                  <span className="rounded-md bg-[#F3ECE4] px-2 py-0.5 text-[12px] font-bold text-[#8C211A]">
                    {cat.count} {cat.count === 1 ? 'dish' : 'dishes'}
                  </span>
                  {cat.printed === false && (
                    <span className="rounded-md bg-[#ECE7E2] px-2 py-0.5 text-[11.5px] font-semibold text-[#5C4D48]">
                      Off card
                    </span>
                  )}
                </div>
                {cat.description && (
                  <div className="mt-0.5 line-clamp-1 text-[12.5px] text-[#7D6C66]">
                    {cat.description}
                  </div>
                )}
              </button>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => openEditModal(cat)}
                  title={`Edit ${cat.name}`}
                  aria-label={`Edit ${cat.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6E5D57] transition hover:bg-[#F3ECE4] hover:text-[#1F1411]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteCat(cat)}
                  title={`Delete ${cat.name}`}
                  aria-label={`Delete ${cat.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#8B6A66] transition hover:bg-[#FDF2F3] hover:text-[#A11D2E]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}

          {filteredCats.length === 0 && (
            <div className="py-10 text-center text-[13.5px] text-[#8E7D77]">
              No categories match "{catFilter}"
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="flex items-center justify-between border-t border-[#EFE9E2] bg-[#F3ECE2] px-6 py-3.5 text-[13px]">
          <span className="font-medium text-[#6E5D57]">
            {categoriesWithCounts.length} Categories • {totalDishes} Total Recipes
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#DFD5CA] bg-[#FBF6EE] px-4 py-1.5 font-semibold text-[#2C1E1B] transition hover:bg-[#F2EAE0]"
          >
            Done
          </button>
        </div>
      </aside>

      <CategoryFormModal
        isOpen={formOpen}
        initialCategory={editingCategory}
        activeMenuLabel={activeMenuLabel}
        defaultOrder={categoriesWithCounts.length}
        onClose={() => {
          setFormOpen(false);
          setEditingCategory(null);
        }}
        onSave={handleSaveCategoryForm}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(confirmDeleteCat)}
        title={`Delete "${confirmDeleteCat?.name}"?`}
        message="This will permanently remove the category from your menu architecture."
        detail={
          confirmDeleteCat && confirmDeleteCat.count > 0
            ? `Warning: ${confirmDeleteCat.count} ${
                confirmDeleteCat.count === 1 ? 'dish is' : 'dishes are'
              } currently assigned to this category.`
            : null
        }
        confirmLabel="Delete Category"
        onCancel={() => setConfirmDeleteCat(null)}
        onConfirm={() => {
          if (confirmDeleteCat) {
            onDeleteCategory(confirmDeleteCat.id);
          }
          setConfirmDeleteCat(null);
        }}
      />
    </div>
  );
}

export function DishDetailModal({ dish, onClose, onEdit, onToggleVisibility }) {
  if (!dish) return null;
  const isActive = dish.status === 'Active on Menu';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E6DDD3] bg-[#FBF6EE] shadow-2xl">
        <div className="relative h-48 w-full bg-[#1D0D0C]">
          <img
            src={dish.image}
            alt={dish.name}
            className="h-full w-full object-cover opacity-90"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 rounded-full bg-black/55 p-2 text-[#FAF4EB] backdrop-blur-sm hover:bg-black/75"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-3 left-4 flex items-center gap-2">
            {dish.code && (
              <span className="rounded-lg bg-black/70 px-2.5 py-1 font-mono text-[12px] font-semibold text-[#FAF4EB] backdrop-blur-sm">
                {dish.code}
              </span>
            )}
            <span className="rounded-lg bg-[#FBF6EE]/95 px-2.5 py-1 text-[12px] font-semibold text-[#231512]">
              {dish.section}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-[#1D120F]">
                {dish.name}
              </h3>
              <p className="text-[13.5px] text-[#7D6C66]">
                {dish.subtitle ? `${dish.subtitle} • ` : ''}
                {dish.portion}
              </p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-[#1D120F]">
                ${Number(dish.priceUsd).toFixed(2)}
              </div>
              <div className="text-[12.5px] text-[#8B7A74]">USD</div>
            </div>
          </div>

          {Array.isArray(dish.pricingOptions) && dish.pricingOptions.length > 0 && (
            <div className="rounded-xl border border-[#EDE5DC] bg-[#F3ECE2] p-3.5 space-y-2">
              <div className="text-[11.5px] font-bold tracking-wider text-[#7A6963] uppercase">
                Unit Pricing Options
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {dish.pricingOptions.map((opt) => (
                  <div
                    key={opt.id}
                    className="flex items-center justify-between rounded-lg border border-[#E6DDD3] bg-[#FBF6EE] px-2.5 py-1.5 text-[13px]"
                  >
                    <div>
                      <span className="font-semibold text-[#1F1411]">{opt.unit}</span>
                      {opt.servingLabel && (
                        <span className="ml-1.5 text-[12px] text-[#7D6C66]">
                          ({opt.servingLabel})
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-[#8C211A]">
                      {opt.price !== '' && opt.state !== 'Negotiated'
                        ? `$${opt.price}`
                        : opt.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 text-[13px]">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                isActive
                  ? 'bg-[#D8F5E5] text-[#116944]'
                  : 'bg-[#ECE7E2] text-[#5C4D48]'
              }`}
            >
              {isActive ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )}
              {dish.status}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3ECE2] px-3 py-1 font-medium text-[#463833]">
              <Flame className="h-3.5 w-3.5 text-[#8C211A]" />
              {dish.spiceLevel || 'Medium'} Spice
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3ECE2] px-3 py-1 font-medium text-[#463833]">
              <Utensils className="h-3.5 w-3.5 text-[#8C211A]" />
              {dish.dietary}
            </span>
          </div>

          <div className="rounded-xl border border-[#EDE5DC] bg-[#F3ECE2] p-3.5">
            <div className="text-[11.5px] font-bold tracking-wider text-[#7A6963] uppercase">
              Recipe &amp; Ingredients
            </div>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#352622]">
              {dish.ingredients}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#EFE9E2] pt-4">
            <button
              type="button"
              onClick={() => {
                onToggleVisibility(dish.id);
                onClose();
              }}
              className="rounded-xl border border-[#E3D9CE] bg-[#F3ECE2] px-4 py-2 text-[13.5px] font-semibold text-[#2E201C] hover:bg-[#EFE7DF]"
            >
              {isActive ? 'Mark Sold Out' : 'Restore to Active Menu'}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(dish);
              }}
              className="rounded-xl bg-[#8C211A] px-4 py-2 text-[13.5px] font-semibold text-[#FAF4EB] hover:bg-[#751913]"
            >
              Edit Recipe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
