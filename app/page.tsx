import SearchBox from "@/components/SearchBox";
import WordCard from "@/components/WordCard";
import { getBookmarks } from "./actions";
import SearchClient from "@/components/SearchClient";
import { labels } from "@/app/i18n/labels";
import WordsListClient from "@/components/WordsListClient";


async function fetchWords(q: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const url = q
    ? `${baseUrl}/api/words?q=${encodeURIComponent(q)}`
    : `${baseUrl}/api/words`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to load words");
  const data = await res.json();
  return data.items as Array<{ id: number; word: string; phonetic?: string; definitions: string[]; examples?: string[]; }>;
}

export default async function Page({ searchParams }: { searchParams?: { q?: string, lang?: string } }) {

  const q = searchParams?.q ?? "";
  const items = await fetchWords(q);
  const bookmarkIds = await getBookmarks();

  const lang = searchParams?.lang === "fa" ? "fa" : "en";

  const placeholder = lang === "fa"
    ? "جستجو…"
    : process.env.NODE_ENV === "development"
      ? "Search dev…"
      : "Search…";
  return (
    <main className={lang === "fa" ? "rtl space-y-6" : "space-y-6"}>
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{labels[lang].title}</h1>
        <a
          href={`/?lang=${lang === "fa" ? "en" : "fa"}${q ? `&q=${encodeURIComponent(q)}` : ""
            }`}
          className="px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm"
        >
          {labels[lang].switchLang}
        </a>
        <div className="text-sm text-slate-600 dark:text-slate-300">
          {labels[lang].bookmarks}: <span className="font-semibold">{bookmarkIds.length}</span>
        </div>
      </header>


      <SearchClient defaultQuery={q} placeholder={placeholder} lang={lang} />

      {items.length === 0 ? (
        <p className="text-slate-500">{labels[lang].noResults}</p>
      ) : (
        <WordsListClient items={items} q={q} bookmarkIds={bookmarkIds} />
      )}
    </main>
  );
}


