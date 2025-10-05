import "./globals.css";
import type { createContext, useContext, useState, ReactNode } from "react";
import { cookies } from "next/headers";

export const metadata = {
  title: "Lingano Mini Dictionary (Interview Starter)",
  description: "Fix bugs and add features"
};

export default function RootLayout({ children, searchParams, }: { children: ReactNode, searchParams: { lang?: string } }) {
  const langFromParam = searchParams?.lang;
  const cookieStore = cookies();
  const langFromCookie = cookieStore.get("lang")?.value;

  const lang = langFromParam || langFromCookie || "en";
  const dir = lang === "fa" ? "rtl" : "ltr";

  // ذخیره زبان در کوکی (در صورت نبود)
  if (!langFromCookie && langFromParam) {
    cookieStore.set("lang", langFromParam);
  }
  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <body>
        <div className="max-w-3xl mx-auto p-4">{children}</div>
      </body>
    </html>
  );
}
