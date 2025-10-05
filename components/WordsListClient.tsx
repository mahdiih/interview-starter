"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import WordCard from "./WordCard";
import AccessibleModal from "./AccessibleModal";

type Item = {
  id: number;
  word: string;
  phonetic?: string;
  definitions: string[];
  examples?: string[];
};

export default function WordsListClient({
  items,
  q,
  bookmarkIds,
}: {
  items: Item[];
  q: string;
  bookmarkIds: number[];
}) {
  const [activeIndex, setActiveIndex] = useState<number>(items.length > 0 ? 0 : -1);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const cardRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  useEffect(() => {
    setActiveIndex(items.length > 0 ? 0 : -1);
  }, [q, items.length]);

  useEffect(() => {
    if (activeIndex < 0) return;
    const item = items[activeIndex];
    const el = cardRefs.current.get(item.id);
    el?.focus();
  }, [activeIndex, items]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = document.activeElement as HTMLElement | null;
      const isOnSearch =
        !!target && (target.getAttribute?.("data-search-input") === "true" || target.tagName === "INPUT");
      const isOnContainer = !!target && target.getAttribute?.("data-words-container") === "true";

      if (!isOnSearch && !isOnContainer) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => Math.min(prev + 1, items.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (activeIndex >= 0 && items[activeIndex]) {
          setSelectedItem(items[activeIndex]);
        }
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [items, activeIndex]);

  const setRef = useCallback((id: number) => (el: HTMLDivElement | null) => {
    if (el) cardRefs.current.set(id, el);
    else cardRefs.current.delete(id);
  }, []);

  return (
    <>
      <div
        id="results-listbox"
        role="listbox"
        aria-label="Search results"
        data-words-container="true"
        tabIndex={-1}
        className="grid gap-3 outline-none"
      >
        {items.map((w, idx) => (
          <WordCard
            key={w.id}
            ref={setRef(w.id)}
            item={w}
            query={q}
            initialBookmarked={bookmarkIds.includes(w.id)}
            isActive={idx === activeIndex}
            onOpen={() => setSelectedItem(w)}
            id={`word-${w.id}`}
            ariaSelected={idx === activeIndex}
          />
        ))}
      </div>

      <AccessibleModal isOpen={!!selectedItem} onClose={() => setSelectedItem(null)}>
        {selectedItem && (
          <div>
            <h2 id="dialog-title" className="text-xl font-bold">
              {selectedItem.word}
            </h2>
            <div className="mt-3 whitespace-pre-line text-sm text-slate-700 dark:text-slate-300">
              {selectedItem.definitions.join("\n\n")}
            </div>
            {!!selectedItem.examples?.length && (
              <div className="mt-3">
                <div className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Examples</div>
                <ul className="list-disc pl-5 space-y-1">
                  {selectedItem.examples.map((e, i) => (
                    <li key={i} className="text-sm italic">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </AccessibleModal>
    </>
  );
}
