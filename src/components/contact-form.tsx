"use client";

import { useEffect, useRef, type SubmitEvent } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { useProblem } from "@/components/problem-context";
import type { Dictionary } from "@/lib/i18n";
import { SITE } from "@/lib/site";

type FormText = Dictionary["contact"]["form"];

const FIELD_CLASS =
  "mt-2 w-full rounded-md border border-line bg-ink-2 px-4 py-3 text-base text-ink-fg placeholder:text-ink-fg-muted/60 transition-colors hover:border-brand-400/40 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/40";

// shortcut: hands the message to WhatsApp or the visitor's mail app and stores nothing,
// move to a server action once there is an email-sending account.
function handleSubmit(event: SubmitEvent<HTMLFormElement>, t: FormText) {
  event.preventDefault();
  const data = new FormData(event.currentTarget, event.nativeEvent.submitter);
  const name = String(data.get("name")).trim();
  const message = String(data.get("message")).trim();
  const text = encodeURIComponent(`${t.namePrefix}: ${name}\n\n${message}`);

  if (data.get("channel") === "email") {
    const subject = encodeURIComponent(`${t.subjectFrom} ${name}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${text}`;
  } else {
    window.open(
      `${SITE.whatsapp}?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  }
}

export function ContactForm({
  t,
  problems,
}: {
  t: FormText;
  problems: Dictionary["hero"]["items"];
}) {
  const { picked } = useProblem();
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const prefillRef = useRef("");

  // Starts the message with the picked problem, but never over the visitor's own words.
  useEffect(() => {
    const field = messageRef.current;
    if (!field || !picked || field.value !== prefillRef.current) return;
    field.value = prefillRef.current = `${problems[picked].quote}\n`;
  }, [picked, problems]);

  return (
    <form
      onSubmit={(event) => handleSubmit(event, t)}
      className="mx-auto mt-10 max-w-xl text-start"
    >
      <label className="block text-sm font-medium text-ink-fg">
        {t.name}
        <input
          name="name"
          required
          pattern=".*\S.*"
          title={t.nameHint}
          maxLength={100}
          autoComplete="name"
          className={FIELD_CLASS}
        />
      </label>
      <label className="mt-5 block text-sm font-medium text-ink-fg">
        {t.message}
        <textarea
          ref={messageRef}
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
          {t.whatsapp}
        </button>
        <button
          type="submit"
          name="channel"
          value="email"
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-line px-6 py-3.5 text-sm font-medium text-ink-fg transition-colors hover:border-brand-400/60 hover:text-brand-200"
        >
          <Mail size={16} aria-hidden />
          {t.email}
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-ink-fg-muted">{t.note}</p>
    </form>
  );
}
