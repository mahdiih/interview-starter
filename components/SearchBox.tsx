"use client";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { labels } from "@/app/i18n/labels";

type Props = { defaultQuery?: string; onChange: (q: string) => void; lang: "en" | "fa" };

export default function SearchBox({ defaultQuery = "", onChange, lang }: Props) {
  const [q, setQ] = useState(defaultQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // تابع debounce برای به‌روزرسانی با تأخیر
  const debouncedChange = useMemo(() => {
    return (value: string) => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => onChange(value), 250);
    };
  }, [onChange]);

  useEffect(() => {
    debouncedChange(q);
  }, [q, debouncedChange]);

  // فوکوس اولیه
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <label className="block w-full">
      <span className="sr-only">Search words</span>
      <input
        ref={inputRef}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onBlur={() => {
          requestAnimationFrame(() => inputRef.current?.focus());
        }}
        placeholder={labels[lang].searchboxPlaceholder}
        aria-label={labels[lang].searchboxArialabel}
        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </label>
  );
}
