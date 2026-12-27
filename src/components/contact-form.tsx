"use client";

import type { SubmitEvent } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

const FIELD_CLASS =
  "mt-2 w-full rounded-md border border-line bg-ink-2 px-4 py-3 text-base text-ink-fg placeholder:text-ink-fg-muted/60 transition-colors hover:border-brand-400/40 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/40";

// shortcut: hands the message to WhatsApp or the visitor's mail app and stores nothing,
// move to a server action once there is an email-sending account.
function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget, event.nativeEvent.submitter);
  const name = String(data.get("name")).trim();
  const message = String(data.get("message")).trim();
  const text = encodeURIComponent(`Name: ${name}\n\n${message}`);

  if (data.get("channel") === "email") {
    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${text}`;
  } else {
    window.open(`${SITE.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
  }
}

export function ContactForm() {
  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-xl text-left">
      <label className="block text-sm font-medium text-ink-fg">
        Your name
        <input
          name="name"
          required
          pattern=".*\S.*"
          title="Enter your name"
          maxLength={100}
          autoComplete="name"
          className={FIELD_CLASS}
        />
      </label>
      <label className="mt-5 block text-sm font-medium text-ink-fg">
        What are you building?
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={1500}
          rows={5}
          className={FIELD_CLASS}
        />
      </label>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          name="channel"
          value="whatsapp"
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-500 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-brand-400"
        >
          <MessageCircle size={16} aria-hidden />
          Continue on WhatsApp
        </button>
        <button
          type="submit"
          name="channel"
          value="email"
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-line px-6 py-3.5 text-sm font-medium text-ink-fg transition-colors hover:border-brand-400/60 hover:text-brand-200"
        >
          <Mail size={16} aria-hidden />
          Continue by email
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-ink-fg-muted">
        Your message opens ready to send. Nothing is sent until you press send
        there.
      </p>
    </form>
  );
}
