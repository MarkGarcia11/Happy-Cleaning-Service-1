"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  BATHROOMS,
  BEDROOMS,
  COMMERCIAL_SERVICES,
  CONTACT_TOPICS,
  FACILITY_TYPES,
  FREQUENCIES,
  PROPERTY_TYPES,
  RESIDENTIAL_SERVICES,
  SITE,
  inquirySchema,
} from "@/lib/site";
import { cn } from "@/components/ui";

export type InquiryKind = "commercial" | "residential" | "general";

type FieldErrors = Record<string, string[] | undefined>;
type Values = Record<string, string | string[] | undefined>;

const KIND_LABEL: Record<InquiryKind, string> = {
  commercial: "Commercial & facility",
  residential: "Residential home",
  general: "General question",
};

const KIND_HEADING: Record<InquiryKind, string> = {
  commercial: "Request a commercial quote",
  residential: "Request residential cleaning",
  general: "Send us a message",
};

const KIND_INTRO: Record<InquiryKind, string> = {
  commercial: "Share a few details about your facility. We'll review them and follow up to plan a cleaning assessment.",
  residential: "Tell us about your home. We'll follow up to confirm the details and availability.",
  general: "Tell us what you need and the best way to reach you.",
};

const inputClass = "field";

function Field({
  id,
  label,
  error,
  hint,
  required = false,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required ? <span className="text-brand-deep" aria-hidden> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="mt-2 text-xs text-slate-brand">{hint}</p>
      ) : null}
    </div>
  );
}

export function InquiryForm({
  initialKind = "commercial",
  options = ["commercial", "residential"],
}: {
  initialKind?: InquiryKind;
  options?: InquiryKind[];
}) {
  const [kind, setKind] = useState<InquiryKind>(initialKind);
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [startedAt] = useState(() => Date.now());

  const text = (name: string) => (typeof values[name] === "string" ? (values[name] as string) : "");
  const selected = Array.isArray(values.services) ? values.services : [];

  const setField = (name: string, value: string | string[]) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const toggleService = (service: string) => {
    const next = selected.includes(service) ? selected.filter((item) => item !== service) : [...selected, service];
    setField("services", next);
  };

  const errorFor = (name: string): string | undefined => {
    const list = errors[name];
    if (!list || list.length === 0) return undefined;
    // Friendlier copy for untouched required fields.
    const value = values[name];
    const empty = value === undefined || value === "" || (Array.isArray(value) && value.length === 0);
    return empty ? "This field is required." : list[0];
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const parsed = inquirySchema.safeParse({ ...values, kind, startedAt });
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors as FieldErrors);
      setStatus("error");
      setMessage("Please review the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; message?: string; fieldErrors?: FieldErrors }
        | null;

      if (!response.ok || !body?.ok) {
        if (body?.fieldErrors) setErrors(body.fieldErrors);
        setStatus("error");
        setMessage(body?.error ?? `We couldn't send your request. Please call ${SITE.phonePrimary.label}.`);
        return;
      }

      setStatus("success");
      setMessage(body.message ?? "Thank you. Our team will be in touch shortly.");
      setValues({});
    } catch {
      setStatus("error");
      setMessage(`We couldn't reach our server. Please check your connection or call ${SITE.phonePrimary.label}.`);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="glass-light flex flex-col items-start rounded-3xl p-8 sm:p-12">
        <CheckCircle2 className="size-12 text-brand" aria-hidden />
        <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-ink">Thank you. Your request is in.</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-brand">{message}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setMessage("");
            }}
            className="rounded-full border border-espresso/20 px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:border-brand hover:text-brand-deep"
          >
            Submit another request
          </button>
          <a href={SITE.phonePrimary.href} className="rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cocoa">
            Call {SITE.phonePrimary.label}
          </a>
        </div>
      </div>
    );
  }

  const isCommercial = kind === "commercial";
  const isResidential = kind === "residential";
  const isGeneral = kind === "general";

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="inquiry-heading" className="relative rounded-3xl bg-white p-6 shadow-[0_30px_70px_-40px_rgba(55,28,2,0.45)] sm:p-10">
      {/* Honeypot: hidden from people, often filled in by bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={text("website")}
        onChange={(event) => setField("website", event.target.value)}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div role="radiogroup" aria-label="Type of inquiry" className="inline-flex max-w-full flex-wrap gap-1.5 rounded-full bg-sand p-1.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={kind === option}
            onClick={() => {
              setKind(option);
              setErrors({});
              setStatus("idle");
              setMessage("");
            }}
            className={cn(
              "rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ease-soft sm:px-5",
              kind === option ? "bg-espresso text-cream shadow-md" : "text-espresso hover:bg-white/70",
            )}
          >
            {KIND_LABEL[option]}
          </button>
        ))}
      </div>

      <h2 id="inquiry-heading" className="mt-8 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        {KIND_HEADING[kind]}
      </h2>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-brand">{KIND_INTRO[kind]}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field id="fullName" label="Full name" required error={errorFor("fullName")} className="sm:col-span-1">
          <input id="fullName" name="fullName" type="text" autoComplete="name" value={text("fullName")} onChange={(e) => setField("fullName", e.target.value)} aria-invalid={Boolean(errorFor("fullName"))} aria-describedby={errorFor("fullName") ? "fullName-error" : undefined} className={inputClass} />
        </Field>

        {isCommercial ? (
          <Field id="companyName" label="Company name" required error={errorFor("companyName")}>
            <input id="companyName" name="companyName" type="text" autoComplete="organization" value={text("companyName")} onChange={(e) => setField("companyName", e.target.value)} aria-invalid={Boolean(errorFor("companyName"))} aria-describedby={errorFor("companyName") ? "companyName-error" : undefined} className={inputClass} />
          </Field>
        ) : null}

        <Field id="email" label={isCommercial ? "Business email" : "Email"} required error={errorFor("email")}>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={text("email")} onChange={(e) => setField("email", e.target.value)} aria-invalid={Boolean(errorFor("email"))} aria-describedby={errorFor("email") ? "email-error" : undefined} className={inputClass} />
        </Field>

        <Field id="phone" label="Phone number" required={!isGeneral} hint={isGeneral ? "Optional" : undefined} error={errorFor("phone")}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={text("phone")} onChange={(e) => setField("phone", e.target.value)} aria-invalid={Boolean(errorFor("phone"))} aria-describedby={errorFor("phone") ? "phone-error" : undefined} className={inputClass} />
        </Field>

        {isCommercial ? (
          <>
            <Field id="facilityType" label="Facility type" required error={errorFor("facilityType")}>
              <select id="facilityType" name="facilityType" value={text("facilityType")} onChange={(e) => setField("facilityType", e.target.value)} aria-invalid={Boolean(errorFor("facilityType"))} className={inputClass}>
                <option value="">Select a facility type</option>
                {FACILITY_TYPES.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field id="facilityLocation" label="Facility location" required hint="City or full address" error={errorFor("facilityLocation")}>
              <input id="facilityLocation" name="facilityLocation" type="text" value={text("facilityLocation")} onChange={(e) => setField("facilityLocation", e.target.value)} aria-invalid={Boolean(errorFor("facilityLocation"))} className={inputClass} />
            </Field>
            <Field id="squareFootage" label="Approximate square footage" hint="Optional" error={errorFor("squareFootage")}>
              <input id="squareFootage" name="squareFootage" type="text" inputMode="numeric" value={text("squareFootage")} onChange={(e) => setField("squareFootage", e.target.value)} className={inputClass} />
            </Field>
            <Field id="facilityCount" label="Number of facilities" hint="If applicable" error={errorFor("facilityCount")}>
              <input id="facilityCount" name="facilityCount" type="text" inputMode="numeric" value={text("facilityCount")} onChange={(e) => setField("facilityCount", e.target.value)} className={inputClass} />
            </Field>
          </>
        ) : null}

        {isResidential ? (
          <>
            <Field id="propertyType" label="Property type" required error={errorFor("propertyType")}>
              <select id="propertyType" name="propertyType" value={text("propertyType")} onChange={(e) => setField("propertyType", e.target.value)} aria-invalid={Boolean(errorFor("propertyType"))} className={inputClass}>
                <option value="">Select a property type</option>
                {PROPERTY_TYPES.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field id="propertySize" label="Property size" hint="Square feet, approximate · Optional" error={errorFor("propertySize")}>
              <input id="propertySize" name="propertySize" type="text" inputMode="numeric" value={text("propertySize")} onChange={(e) => setField("propertySize", e.target.value)} className={inputClass} />
            </Field>
            <Field id="bedrooms" label="Number of bedrooms" required error={errorFor("bedrooms")}>
              <select id="bedrooms" name="bedrooms" value={text("bedrooms")} onChange={(e) => setField("bedrooms", e.target.value)} aria-invalid={Boolean(errorFor("bedrooms"))} className={inputClass}>
                <option value="">Select</option>
                {BEDROOMS.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field id="bathrooms" label="Number of bathrooms" required error={errorFor("bathrooms")}>
              <select id="bathrooms" name="bathrooms" value={text("bathrooms")} onChange={(e) => setField("bathrooms", e.target.value)} aria-invalid={Boolean(errorFor("bathrooms"))} className={inputClass}>
                <option value="">Select</option>
                {BATHROOMS.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </Field>
          </>
        ) : null}

        {isGeneral ? (
          <Field id="topic" label="What can we help with?" required error={errorFor("topic")}>
            <select id="topic" name="topic" value={text("topic")} onChange={(e) => setField("topic", e.target.value)} aria-invalid={Boolean(errorFor("topic"))} className={inputClass}>
              <option value="">Select a topic</option>
              {CONTACT_TOPICS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </Field>
        ) : null}

        {(isCommercial || isResidential) ? (
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-semibold text-ink">
              Required cleaning services<span className="text-brand-deep" aria-hidden> *</span>
            </legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {(isCommercial ? COMMERCIAL_SERVICES : RESIDENTIAL_SERVICES).map((service) => {
                const checked = selected.includes(service);
                return (
                  <label
                    key={service}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-sm transition-colors duration-300",
                      checked ? "border-brand bg-brand-tint text-ink" : "border-mist bg-white text-slate-brand hover:border-espresso/30",
                    )}
                  >
                    <input type="checkbox" name="services" value={service} checked={checked} onChange={() => toggleService(service)} className="mt-0.5 size-4 accent-brand" />
                    <span>{service}</span>
                  </label>
                );
              })}
            </div>
            {errorFor("services") ? (
              <p id="services-error" role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-red-700">
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>{errorFor("services")}</span>
              </p>
            ) : null}
          </fieldset>
        ) : null}

        {isCommercial ? (
          <>
            <Field id="frequency" label="Service frequency" required error={errorFor("frequency")}>
              <select id="frequency" name="frequency" value={text("frequency")} onChange={(e) => setField("frequency", e.target.value)} aria-invalid={Boolean(errorFor("frequency"))} className={inputClass}>
                <option value="">Select a frequency</option>
                {FREQUENCIES.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field id="startDate" label="Preferred start date" hint="Optional" error={errorFor("startDate")}>
              <input id="startDate" name="startDate" type="date" value={text("startDate")} onChange={(e) => setField("startDate", e.target.value)} className={inputClass} />
            </Field>
            <Field id="requirements" label="Additional requirements" hint="Access rules, special areas, hours, or anything else we should know" className="sm:col-span-2" error={errorFor("requirements")}>
              <textarea id="requirements" name="requirements" rows={4} value={text("requirements")} onChange={(e) => setField("requirements", e.target.value)} className={cn(inputClass, "resize-y")} />
            </Field>
          </>
        ) : null}

        {isResidential ? (
          <>
            <Field id="preferredDate" label="Preferred date" hint="Optional" error={errorFor("preferredDate")}>
              <input id="preferredDate" name="preferredDate" type="date" value={text("preferredDate")} onChange={(e) => setField("preferredDate", e.target.value)} className={inputClass} />
            </Field>
            <Field id="message" label="Additional information" hint="Pets, access instructions, or priorities" className="sm:col-span-2" error={errorFor("message")}>
              <textarea id="message" name="message" rows={4} value={text("message")} onChange={(e) => setField("message", e.target.value)} className={cn(inputClass, "resize-y")} />
            </Field>
          </>
        ) : null}

        {isGeneral ? (
          <Field id="message" label="Your message" required className="sm:col-span-2" error={errorFor("message")}>
            <textarea id="message" name="message" rows={5} value={text("message")} onChange={(e) => setField("message", e.target.value)} aria-invalid={Boolean(errorFor("message"))} className={cn(inputClass, "resize-y")} />
          </Field>
        ) : null}
      </div>

      {status === "error" && message ? (
        <div role="alert" className="mt-8 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{message}</span>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-8 py-3.5 text-[15px] font-semibold text-white shadow-[0_18px_40px_-16px_rgba(244,124,54,0.75)] transition-all duration-500 ease-soft hover:-translate-y-0.5 hover:bg-brand-deep focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Sending your request…
            </>
          ) : (
            "Send My Request"
          )}
        </button>
        <p className="max-w-md text-xs leading-relaxed text-slate-brand">
          We use your details only to respond to your request. Read our{" "}
          <Link href="/legal/privacy-policy" className="font-semibold text-espresso underline underline-offset-2 hover:text-brand-deep">
            Privacy Policy
          </Link>
          . Prefer to talk? Call {SITE.phonePrimary.label}.
        </p>
      </div>
    </form>
  );
}
