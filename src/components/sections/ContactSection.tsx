"use client";

import * as React from "react";

import { contactSchema } from "@/lib/contact";
import { siteConfig } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = React.useState<FormState>(initialForm);
  const [status, setStatus] = React.useState<Status>("idle");
  const [message, setMessage] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<
    Partial<Record<keyof FormState, string>>
  >({});

  const onChange = (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const parsed = contactSchema.safeParse(form);

    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof FormState, string>> = {};

      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "message") {
          if (!nextErrors[key]) nextErrors[key] = issue.message;
        }
      }

      setFieldErrors(nextErrors);
      setStatus("error");
      setMessage("Please fix the highlighted fields.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const json = (await res.json().catch(() => null)) as
        | {
            ok?: boolean;
            message?: string;
            error?: string;
            fieldErrors?: Partial<Record<keyof FormState, string[]>>;
          }
        | null;

      if (!res.ok) {
        const serverFieldErrors = json?.fieldErrors;
        if (serverFieldErrors) {
          const nextErrors: Partial<Record<keyof FormState, string>> = {};
          for (const key of Object.keys(serverFieldErrors) as (keyof FormState)[]) {
            const first = serverFieldErrors[key]?.[0];
            if (first) nextErrors[key] = first;
          }
          setFieldErrors(nextErrors);
        }

        throw new Error(json?.error ?? "Request failed");
      }

      setStatus("success");
      setMessage(json?.message ?? "Message sent.");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <section id="contact" className="bg-bg py-20" aria-label="Contact">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="text-3xl font-bold text-text sm:text-4xl">
              Let&apos;s build something great
            </h2>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
              Share a few details and we&apos;ll respond with a suggested plan,
              timeline, and next steps.
            </p>

            <div className="mt-8 rounded-3xl border border-black/5 bg-white/70 p-6 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
              <p className="text-sm font-semibold text-text">Email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 block text-primary font-semibold hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded"
              >
                {siteConfig.email}
              </a>

              <p className="mt-6 text-sm font-semibold text-text">Typical reply</p>
              <p className="mt-1 text-gray-700 dark:text-gray-300">
                Within 0–2 business days.
              </p>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg dark:border-white/10 dark:bg-zinc-900/40"
          >
            <div className="grid gap-6">
              <div>
                <label htmlFor="name" className="text-sm font-semibold">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange("name")}
                  autoComplete="name"
                  className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[rgba(255,212,21,0.7)] dark:border-white/10 dark:bg-zinc-950"
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "name-error" : undefined}
                />
                {fieldErrors.name ? (
                  <p
                    id="name-error"
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-semibold">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={onChange("email")}
                  autoComplete="email"
                  className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[rgba(255,212,21,0.7)] dark:border-white/10 dark:bg-zinc-950"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                />
                {fieldErrors.email ? (
                  <p
                    id="email-error"
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-semibold">
                  Project details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={onChange("message")}
                  rows={6}
                  className="mt-2 w-full resize-none rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[rgba(255,212,21,0.7)] dark:border-white/10 dark:bg-zinc-950"
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "message-error" : undefined}
                />
                {fieldErrors.message ? (
                  <p
                    id="message-error"
                    className="mt-2 text-sm text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="apple-button w-full"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending…" : "Send message"}
              </button>

              {message ? (
                <p
                  className={
                    status === "success"
                      ? "text-sm text-green-700 dark:text-green-400"
                      : "text-sm text-red-700 dark:text-red-400"
                  }
                  role="status"
                >
                  {message}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
