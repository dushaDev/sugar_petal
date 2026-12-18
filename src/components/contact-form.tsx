"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Pencil } from "lucide-react";
import { siteConfig } from "@/lib/site";

type ContactFields = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const initialFields: ContactFields = {
  name: "",
  email: "",
  phone: "",
  subject: "General question",
  message: "",
};

const subjects = [
  "General question",
  "Birthday cake enquiry",
  "Wedding cake enquiry",
  "Cupcakes or cookies",
  "Custom design idea",
  "Feedback",
  "Other",
];

const inputClass =
  "w-full rounded-2xl border border-cocoa/12 bg-cream px-4 py-3.5 text-sm font-semibold text-cocoa outline-none transition placeholder:font-medium placeholder:text-cocoa-light/55 focus:border-berry focus:ring-4 focus:ring-petal/15";

export function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(initialFields);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [prepared, setPrepared] = useState<{
    whatsapp: string;
    email: string;
    subject: string;
    name: string;
  } | null>(null);

  function updateField(field: keyof ContactFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: ContactErrors = {};

    if (fields.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (fields.phone.trim() && fields.phone.replace(/\D/g, "").length < 9) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (fields.message.trim().length < 10) {
      nextErrors.message = "Please add a little more detail (at least 10 characters).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const body = [
      "Hi Sugar Petal,",
      "",
      `Name: ${fields.name.trim()}`,
      `Email: ${fields.email.trim()}`,
      fields.phone.trim() ? `Phone: ${fields.phone.trim()}` : null,
      `Subject: ${fields.subject}`,
      "",
      "Message:",
      fields.message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const subjectLine = `Sugar Petal enquiry — ${fields.subject}`;

    setPrepared({
      whatsapp: `${siteConfig.whatsappHref}?text=${encodeURIComponent(body)}`,
      email: `mailto:${siteConfig.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`,
      subject: subjectLine,
      name: fields.name.trim().split(" ")[0],
    });
  }

  if (prepared) {
    return (
      <div className="rounded-[2rem] border border-cocoa/10 bg-white/80 p-7 shadow-[0_28px_65px_-48px_rgba(66,33,26,0.5)] sm:p-9">
        <span className="flex size-14 items-center justify-center rounded-full bg-blush text-berry">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-3xl font-semibold text-cocoa">
          Your message is ready, {prepared.name}!
        </h2>
        <p className="mt-3 text-sm leading-7 text-cocoa-light">
          Choose how you would like to send your enquiry. Your message is
          already written for you — just pick WhatsApp or your email app.
        </p>

        <div className="mt-6 rounded-2xl border border-petal/25 bg-blush/55 p-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-berry">
            Subject
          </p>
          <p className="mt-1 text-sm font-bold text-cocoa">{prepared.subject}</p>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={prepared.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Send on WhatsApp
          </a>
          <a href={prepared.email} className="btn-secondary">
            <Mail className="size-4" aria-hidden="true" />
            Open email app
          </a>
        </div>

        <button
          type="button"
          onClick={() => setPrepared(null)}
          className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-berry transition-colors hover:text-cocoa"
        >
          <Pencil className="size-4" aria-hidden="true" />
          Edit my message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[2rem] border border-cocoa/10 bg-white/80 p-6 shadow-[0_28px_65px_-48px_rgba(66,33,26,0.5)] sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-xs font-extrabold text-cocoa">
            Your name <span className="text-berry">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="e.g. Nimali Perera"
            className={`${inputClass} ${errors.name ? "border-berry" : ""}`}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-xs font-bold text-berry" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-xs font-extrabold text-cocoa">
            Email address <span className="text-berry">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="you@example.com"
            className={`${inputClass} ${errors.email ? "border-berry" : ""}`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-xs font-bold text-berry" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-2 block text-xs font-extrabold text-cocoa">
            Phone number <span className="font-semibold text-cocoa-light">(optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="+94 77 123 4567"
            className={`${inputClass} ${errors.phone ? "border-berry" : ""}`}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          />
          {errors.phone ? (
            <p id="contact-phone-error" className="mt-1.5 text-xs font-bold text-berry" role="alert">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-2 block text-xs font-extrabold text-cocoa">
            What is it about?
          </label>
          <select
            id="contact-subject"
            value={fields.subject}
            onChange={(event) => updateField("subject", event.target.value)}
            className={inputClass}
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="mb-2 block text-xs font-extrabold text-cocoa">
          Your message <span className="text-berry">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={6}
          value={fields.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Tell us how we can help with your celebration, question or order..."
          className={`${inputClass} resize-y ${errors.message ? "border-berry" : ""}`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-xs font-bold text-berry" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        Prepare my message
      </button>
      <p className="mt-4 text-xs leading-5 text-cocoa-light">
        We will prepare your message and let you send it through WhatsApp or
        email. Nothing is sent until you choose a contact method.
      </p>
    </form>
  );
}
