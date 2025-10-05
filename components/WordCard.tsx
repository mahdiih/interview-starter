"use client";
import React, { forwardRef, useRef, useTransition, useState } from "react";
import { toggleBookmark } from "@/app/actions";
import { clsx } from "clsx";
import { Bookmark, BookmarkCheck } from "lucide-react";

type Item = {
  id: number;
  word: string;
  phonetic?: string;
  definitions: string[];
  examples?: string[];
};

type Props = {
  item: Item;
  query: string;
  initialBookmarked?: boolean;
  isActive?: boolean;
  onOpen?: () => void;
  id?: string;
  ariaSelected?: boolean;
};

const Highlight: React.FC<{ text: string; query: string }> = ({ text, query }) => {
  if (!query) return <>{text}</>;
  const lower = text.toLowerCase();
  const q = query.toLowerCase();
  if (!lower.startsWith(q)) return <>{text}</>;
  const pre = text.slice(0, query.length);
  const rest = text.slice(query.length);
  return (
    <>
      <mark className="bg-yellow-200 dark:bg-yellow-600">{pre}</mark>
      {rest}
    </>
  );
};

const WordCard = forwardRef<HTMLDivElement, Props>(function WordCard(
  { item, query, initialBookmarked = false, isActive, onOpen, id, ariaSelected },
  ref
) {
  const localRef = useRef<HTMLDivElement | null>(null);
  const mergedRef = ref ?? localRef;
  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked);
  const [pending, start] = useTransition();

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    start(async () => {
      await toggleBookmark(item.id);
      setIsBookmarked(!isBookmarked);
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen && onOpen();
    }
  };

  return (
    <div
      id={id}
      ref={mergedRef as any}
      role="option"
      aria-selected={ariaSelected}
      tabIndex={-1}
      onClick={() => onOpen && onOpen()}
      onKeyDown={handleKeyDown}
      className={clsx(
        "rounded-2xl border p-4 space-y-2 cursor-pointer focus:outline-none",
        isActive
          ? "ring-2 ring-indigo-400 bg-indigo-50 dark:bg-indigo-900"
          : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold leading-tight">
          <Highlight text={item.word} query={query} />
        </h3>
        <button
          aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
          onClick={handleBookmark}
          className={clsx(
            "inline-flex items-center justify-center rounded-lg border px-2 py-1 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800",
            pending && "opacity-60 cursor-wait"
          )}
        >
          {isBookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
        </button>
      </div>

      {item.phonetic && <div className="text-sm text-slate-500 dark:text-slate-400">{item.phonetic}</div>}

      <ul className="list-disc pl-5 space-y-1">
        {item.definitions.map((d, i) => (
          <li key={i} className="text-sm">
            {d}
          </li>
        ))}
      </ul>

      {!!item.examples?.length && (
        <div className="mt-2">
          <div className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Examples</div>
          <ul className="list-disc pl-5 space-y-1">
            {item.examples.map((e, i) => (
              <li key={i} className="text-sm italic">
                {e}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
});

export default WordCard;
