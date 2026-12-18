"use client";

import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Pencil,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  categoryList,
  flavourOptions,
  products,
  type CategorySlug,
} from "@/lib/products";
import { siteConfig } from "@/lib/site";

type OrderFields = {
  category: CategorySlug;
  product: string;
  flavour: string;
  quantity: string;
  date: string;
  name: string;
  phone: string;
  deliveryMethod: "Pickup" | "Delivery";
  address: string;
  design: string;
  contactMethod: "WhatsApp" | "Phone call" | "Email";
};

type OrderErrors = Partial<Record<keyof OrderFields, string>>;

type PreparedOrder = {
  whatsapp: string;
  email: string;
  reference: string;
  name: string;
  productName: string;
  estimate: string;
  rows: { label: string; value: string }[];
};

const inputClass =
  "w-full rounded-2xl border border-cocoa/12 bg-cream px-4 py-3.5 text-sm font-semibold text-cocoa outline-none transition placeholder:font-medium placeholder:text-cocoa-light/55 focus:border-berry focus:ring-4 focus:ring-petal/15";
const labelClass = "mb-2 block text-xs font-extrabold text-cocoa";

function getInitialFields(productSlug?: string | null): OrderFields {
  const selected =
    products.find((product) => product.slug === productSlug) ?? products[0];

  return {
    category: selected.category,
    product: selected.slug,
    flavour: flavourOptions[selected.category][0],
    quantity: "1",
    date: "",
    name: "",
    phone: "",
    deliveryMethod: "Pickup",
    address: "",
    design: "",
    contactMethod: "WhatsApp",
  };
}

function formatCurrency(value: number) {
  return `Rs. ${new Intl.NumberFormat("en-LK").format(value)}`;
}

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function OrderForm({ initialProductSlug }: { initialProductSlug?: string | null }) {
  const [fields, setFields] = useState<OrderFields>(() =>
    getInitialFields(initialProductSlug),
  );
  const [errors, setErrors] = useState<OrderErrors>({});
  const [prepared, setPrepared] = useState<PreparedOrder | null>(null);

  const categoryProducts = products.filter(
    (product) => product.category === fields.category,
  );
  const selectedProduct =
    products.find((product) => product.slug === fields.product) ?? products[0];
  const quantity = Math.max(1, Number(fields.quantity) || 1);
  const estimate = Number(selectedProduct.price.replace(/[^0-9]/g, "")) * quantity;
  const quantityLabel = fields.category === "cakes" ? "cake(s)" : "box(es)";

  function updateField<K extends keyof OrderFields>(field: K, value: OrderFields[K]) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function changeCategory(category: CategorySlug) {
    const firstProduct = products.find((product) => product.category === category);
    if (!firstProduct) return;
    setFields((current) => ({
      ...current,
      category,
      product: firstProduct.slug,
      flavour: flavourOptions[category][0],
    }));
    setErrors((current) => ({ ...current, product: undefined, flavour: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: OrderErrors = {};
    const numericQuantity = Number(fields.quantity);
    const chosenDate = new Date(`${fields.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!Number.isInteger(numericQuantity) || numericQuantity < 1 || numericQuantity > 100) {
      nextErrors.quantity = "Enter a whole number between 1 and 100.";
    }
    if (!fields.date || Number.isNaN(chosenDate.getTime()) || chosenDate < today) {
      nextErrors.date = "Please choose today or a future date.";
    }
    if (fields.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (fields.phone.replace(/\D/g, "").length < 9) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (fields.deliveryMethod === "Delivery" && fields.address.trim().length < 8) {
      nextErrors.address = "Please enter your delivery address and town.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const reference = `SP-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const dateLabel = formatDate(fields.date);
    const estimateLabel = formatCurrency(estimate);
    const productLabel = `${selectedProduct.name} (${selectedProduct.subcategory})`;
    const rows = [
      { label: "Product", value: productLabel },
      { label: "Flavour", value: fields.flavour },
      { label: "Quantity", value: `${numericQuantity} ${quantityLabel}` },
      { label: "Required date", value: dateLabel },
      {
        label: "Pickup / delivery",
        value:
          fields.deliveryMethod === "Delivery"
            ? `Delivery — ${fields.address.trim()}`
            : `Pickup — ${siteConfig.shortLocation}`,
      },
      { label: "Design preferences", value: fields.design.trim() || "No special design notes" },
      { label: "Preferred contact", value: fields.contactMethod },
    ];

    const message = [
      "Hi Sugar Petal, I would like to place an order.",
      "",
      `Order reference: ${reference}`,
      `Name: ${fields.name.trim()}`,
      `Phone: ${fields.phone.trim()}`,
      ...rows.map((row) => `${row.label}: ${row.value}`),
      `Estimated item total: ${estimateLabel} (starting price; final total to be confirmed)`,
      "",
      "Please confirm availability and the final price. Thank you!",
    ].join("\n");

    setPrepared({
      whatsapp: `${siteConfig.whatsappHref}?text=${encodeURIComponent(message)}`,
      email: `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Sugar Petal order request — ${reference}`)}&body=${encodeURIComponent(message)}`,
      reference,
      name: fields.name.trim().split(" ")[0],
      productName: selectedProduct.name,
      estimate: estimateLabel,
      rows,
    });
  }

  if (prepared) {
    return (
      <div className="rounded-[2rem] border border-cocoa/10 bg-white/85 p-6 shadow-[0_28px_65px_-48px_rgba(66,33,26,0.5)] sm:p-9">
        <span className="flex size-14 items-center justify-center rounded-full bg-blush text-berry">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-berry">
          Order request · {prepared.reference}
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-cocoa sm:text-4xl">
          Almost there, {prepared.name}!
        </h2>
        <p className="mt-3 text-sm leading-7 text-cocoa-light">
          Your request for <strong className="text-cocoa">{prepared.productName}</strong>{" "}
          is ready. Send it using one of the buttons below and we will confirm
          availability, final pricing and pickup or delivery with you.
        </p>

        <div className="mt-7 overflow-hidden rounded-2xl border border-cocoa/10">
          <dl className="divide-y divide-cocoa/8 bg-cream/70">
            {prepared.rows.map((row) => (
              <div key={row.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[145px_1fr] sm:gap-4">
                <dt className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-cocoa-light">
                  {row.label}
                </dt>
                <dd className="break-words text-sm font-bold text-cocoa">{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center justify-between gap-4 bg-blush/70 px-4 py-4">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-berry">
                Estimated item total
              </p>
              <p className="text-xs text-cocoa-light">Starting price before delivery or offers</p>
            </div>
            <p className="shrink-0 font-display text-2xl font-semibold text-cocoa">
              {prepared.estimate}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={prepared.whatsapp} target="_blank" rel="noreferrer" className="btn-primary">
            <MessageCircle className="size-4" aria-hidden="true" />
            Send on WhatsApp
          </a>
          <a href={prepared.email} className="btn-secondary">
            <Mail className="size-4" aria-hidden="true" />
            Send by email
          </a>
          <a href={siteConfig.phoneHref} className="btn-secondary">
            <Phone className="size-4" aria-hidden="true" />
            Call to order
          </a>
        </div>

        <button
          type="button"
          onClick={() => setPrepared(null)}
          className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-berry transition-colors hover:text-cocoa"
        >
          <Pencil className="size-4" aria-hidden="true" />
          Edit order details
        </button>
        <p className="mt-5 rounded-2xl bg-cream-deep px-4 py-3 text-xs leading-5 text-cocoa-light">
          Your order is confirmed only after Sugar Petal replies. Nothing is
          charged on this website.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[2rem] border border-cocoa/10 bg-white/85 p-6 shadow-[0_28px_65px_-48px_rgba(66,33,26,0.5)] sm:p-9"
    >
      <fieldset>
        <legend className="flex items-center gap-3 font-display text-2xl font-semibold text-cocoa">
          <span className="flex size-8 items-center justify-center rounded-full bg-cocoa text-xs font-extrabold text-cream">1</span>
          Choose your treat
        </legend>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="order-category" className={labelClass}>Product category</label>
            <select
              id="order-category"
              value={fields.category}
              onChange={(event) => changeCategory(event.target.value as CategorySlug)}
              className={inputClass}
            >
              {categoryList.map((category) => (
                <option key={category.slug} value={category.slug}>{category.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="order-product" className={labelClass}>Product</label>
            <select
              id="order-product"
              value={fields.product}
              onChange={(event) => updateField("product", event.target.value)}
              className={inputClass}
            >
              {categoryProducts.map((product) => (
                <option key={product.slug} value={product.slug}>
                  {product.name} · {product.price}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="order-flavour" className={labelClass}>Flavour</label>
            <select
              id="order-flavour"
              value={fields.flavour}
              onChange={(event) => updateField("flavour", event.target.value)}
              className={inputClass}
            >
              {flavourOptions[fields.category].map((flavour) => (
                <option key={flavour} value={flavour}>{flavour}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="order-quantity" className={labelClass}>
              Quantity <span className="font-semibold text-cocoa-light">({quantityLabel})</span>
            </label>
            <input
              id="order-quantity"
              type="number"
              min={1}
              max={100}
              step={1}
              inputMode="numeric"
              value={fields.quantity}
              onChange={(event) => updateField("quantity", event.target.value)}
              className={`${inputClass} ${errors.quantity ? "border-berry" : ""}`}
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={errors.quantity ? "order-quantity-error" : undefined}
            />
            {errors.quantity ? (
              <p id="order-quantity-error" className="mt-1.5 text-xs font-bold text-berry" role="alert">{errors.quantity}</p>
            ) : null}
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-petal/25 bg-blush/55 px-4 py-3.5 text-sm font-bold text-cocoa">
          <span className="text-cocoa-light">Starting price: </span>
          {selectedProduct.price}{" "}
          <span className="font-semibold text-cocoa-light">· {selectedProduct.priceNote}</span>
          <span className="ml-2 text-berry">Estimated total: {formatCurrency(estimate)}</span>
        </div>
      </fieldset>

      <fieldset className="mt-9 border-t border-cocoa/10 pt-8">
        <legend className="flex items-center gap-3 font-display text-2xl font-semibold text-cocoa">
          <span className="flex size-8 items-center justify-center rounded-full bg-cocoa text-xs font-extrabold text-cream">2</span>
          Plan your celebration
        </legend>
        <div className="mt-6">
          <label htmlFor="order-date" className={labelClass}>
            Required date <span className="text-berry">*</span>
          </label>
          <input
            id="order-date"
            type="date"
            value={fields.date}
            onChange={(event) => updateField("date", event.target.value)}
            className={`${inputClass} sm:max-w-xs ${errors.date ? "border-berry" : ""}`}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "order-date-error" : "order-date-help"}
          />
          {errors.date ? (
            <p id="order-date-error" className="mt-1.5 text-xs font-bold text-berry" role="alert">{errors.date}</p>
          ) : (
            <p id="order-date-help" className="mt-2 text-xs leading-5 text-cocoa-light">
              Custom designs and large orders are best placed a few days ahead.
            </p>
          )}
        </div>

        <div className="mt-6">
          <p className={labelClass}>Pickup or delivery?</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {(["Pickup", "Delivery"] as const).map((method) => (
              <label
                key={method}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 text-sm font-bold transition-colors ${
                  fields.deliveryMethod === method
                    ? "border-berry bg-blush text-berry"
                    : "border-cocoa/12 bg-cream text-cocoa hover:border-petal"
                }`}
              >
                <input
                  type="radio"
                  name="delivery-method"
                  value={method}
                  checked={fields.deliveryMethod === method}
                  onChange={() => updateField("deliveryMethod", method)}
                  className="accent-[#a33f5d]"
                />
                <span>
                  {method}
                  <span className="block text-xs font-semibold opacity-70">
                    {method === "Pickup" ? siteConfig.shortLocation : "Delivery details confirmed with you"}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </div>

        {fields.deliveryMethod === "Delivery" ? (
          <div className="mt-5">
            <label htmlFor="order-address" className={labelClass}>
              Delivery address and town <span className="text-berry">*</span>
            </label>
            <textarea
              id="order-address"
              rows={3}
              value={fields.address}
              onChange={(event) => updateField("address", event.target.value)}
              placeholder="House / street, town, nearby landmark..."
              className={`${inputClass} resize-y ${errors.address ? "border-berry" : ""}`}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "order-address-error" : "order-address-help"}
            />
            {errors.address ? (
              <p id="order-address-error" className="mt-1.5 text-xs font-bold text-berry" role="alert">{errors.address}</p>
            ) : (
              <p id="order-address-help" className="mt-2 text-xs leading-5 text-cocoa-light">
                Delivery availability and any delivery charge will be confirmed before your order is finalised.
              </p>
            )}
          </div>
        ) : null}

        <div className="mt-5">
          <label htmlFor="order-design" className={labelClass}>
            Special design preferences <span className="font-semibold text-cocoa-light">(optional)</span>
          </label>
          <textarea
            id="order-design"
            rows={4}
            value={fields.design}
            onChange={(event) => updateField("design", event.target.value)}
            placeholder="Colours, theme, message on the cake, toppers, allergies, or mention the Celebration Bundle..."
            className={`${inputClass} resize-y`}
          />
        </div>
      </fieldset>

      <fieldset className="mt-9 border-t border-cocoa/10 pt-8">
        <legend className="flex items-center gap-3 font-display text-2xl font-semibold text-cocoa">
          <span className="flex size-8 items-center justify-center rounded-full bg-cocoa text-xs font-extrabold text-cream">3</span>
          Your details
        </legend>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="order-name" className={labelClass}>Your name <span className="text-berry">*</span></label>
            <input
              id="order-name"
              type="text"
              autoComplete="name"
              value={fields.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="e.g. Nimali Perera"
              className={`${inputClass} ${errors.name ? "border-berry" : ""}`}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "order-name-error" : undefined}
            />
            {errors.name ? (
              <p id="order-name-error" className="mt-1.5 text-xs font-bold text-berry" role="alert">{errors.name}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="order-phone" className={labelClass}>Phone / WhatsApp number <span className="text-berry">*</span></label>
            <input
              id="order-phone"
              type="tel"
              autoComplete="tel"
              value={fields.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="+94 77 123 4567"
              className={`${inputClass} ${errors.phone ? "border-berry" : ""}`}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "order-phone-error" : undefined}
            />
            {errors.phone ? (
              <p id="order-phone-error" className="mt-1.5 text-xs font-bold text-berry" role="alert">{errors.phone}</p>
            ) : null}
          </div>
        </div>

        <div className="mt-5">
          <p className={labelClass}>Preferred way for us to reply</p>
          <div className="flex flex-wrap gap-2">
            {(["WhatsApp", "Phone call", "Email"] as const).map((method) => (
              <label
                key={method}
                className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-extrabold transition-colors ${
                  fields.contactMethod === method
                    ? "border-berry bg-blush text-berry"
                    : "border-cocoa/12 bg-cream text-cocoa-light hover:border-petal"
                }`}
              >
                <input
                  type="radio"
                  name="contact-method"
                  value={method}
                  checked={fields.contactMethod === method}
                  onChange={() => updateField("contactMethod", method)}
                  className="accent-[#a33f5d]"
                />
                {method}
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      <div className="mt-9 rounded-2xl bg-cream-deep px-4 py-3.5 text-xs leading-5 text-cocoa-light">
        <Sparkles className="mr-1.5 inline size-4 text-berry" aria-hidden="true" />
        Your request is prepared here first. On the next step you can send it
        through WhatsApp or email. Orders are confirmed only after we reply.
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        Review my order request
        <MessageCircle className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
