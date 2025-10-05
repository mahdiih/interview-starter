"use client";
import { useCallback } from "react";
import { useRouter } from "next/navigation";
import SearchBox from "./SearchBox";

export default function SearchClient({ defaultQuery, placeholder, lang }: { defaultQuery: string; placeholder: string; lang: "en" | "fa"; }) {
    const router = useRouter();
    const onChange = useCallback((next: string) => {
        const params = new URLSearchParams();
        if (next.trim()) params.set("q", next.trim());
        params.set("lang", lang);
        const url = params.toString() ? `/?${params.toString()}` : `"/"`;
        router.replace(url);
    }, [router, lang]);

    return <SearchBox defaultQuery={defaultQuery} onChange={onChange} lang={lang} />;
}