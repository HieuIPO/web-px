"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { getProcedures } from "@/services/serviceService"; 
import type { ProcedureDetail } from "@/types/service";

export default function DichVuCongDetailPage() {
  const params = useParams<{ id: string }>();
  const routeId = typeof params?.id === "string" ? decodeURIComponent(params.id) : "";
  const [procedures, setProcedures] = useState<ProcedureDetail[]>([]);
  const [isLoading, setIsLoading] = useState(true);
// 2. Gá»ŒI API Láº¤Y Dá»® LIá»†U
  // Tá»± Ä‘á»™ng xuá»‘ng Backend láº¥y "toÃ n bá»™" danh sÃ¡ch thá»§ tá»¥c vá» khi vá»«a má»Ÿ trang.
  useEffect(() => {
    let isMounted = true; // Biáº¿n cá» giÃºp chá»‘ng lá»—i sáº­p web náº¿u ngÆ°á»i dÃ¹ng lá»¡ báº¥m quay láº¡i (Back) khi máº¡ng Ä‘ang táº£i.

    const loadProcedures = async () => {
      try {
        const nextProcedures = await getProcedures(); 
        if (!isMounted) {
          return;
        }

        setProcedures(nextProcedures);
      } finally {
        if (isMounted) {
          setIsLoading(false); // Táº£i xong thÃ¬ táº¯t vÃ²ng xoay loading
        }
      }
    };

    void loadProcedures();

    return () => {
      isMounted = false;
    };
  }, []);
// 3. TÃŒM CHÃNH XÃC THá»¦ Tá»¤C Cáº¦N XEM
  // Láº¥y cuá»‘n sá»• danh sÃ¡ch vá»«a táº£i vá» á»Ÿ BÆ°á»›c 2, lá»¥c tÃ¬m Ä‘Ãºng cÃ¡i trang cÃ³ tÃªn khá»›p vá»›i cÃ¡i mÃ£ á»Ÿ BÆ°á»›c 1.
  const detail = useMemo(
    () => procedures.find((item) => item.slug === routeId),
    [procedures, routeId],
  );
  if (isLoading) {
    return (
      <main className="mx-auto w-full max-w-[1000px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />
          <p className="mt-4 text-sm font-medium text-slate-600">Äang táº£i chi tiáº¿t thá»§ tá»¥c...</p>
        </div>
      </main>
    );
  }
// TrÆ°á»ng há»£p 2: KhÃ´ng tÃ¬m tháº¥y thá»§ tá»¥c nÃ o khá»›p vá»›i mÃ£ URL thÃ¬ hiá»‡n thÃ´ng bÃ¡o lá»—i
  if (!detail) {
    return (
      <main className="mx-auto w-full max-w-[1000px] px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#1f7a5a]">
            Trang chá»§
          </Link>
          <span>â€º</span>
          <Link href="/dich-vu" className="hover:text-[#1f7a5a]">
            Dá»‹ch vá»¥ cÃ´ng
          </Link>
          <span>â€º</span>
          <span className="font-medium text-slate-700">KhÃ´ng tÃ¬m tháº¥y</span>
        </nav>

        <section className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="mb-3 text-2xl font-bold text-slate-900">KhÃ´ng tÃ¬m tháº¥y thá»§ tá»¥c</h1>
          <p className="mb-6 text-slate-600">MÃ£ thá»§ tá»¥c báº¡n truy cáº­p khÃ´ng tá»“n táº¡i hoáº·c Ä‘Ã£ Ä‘Æ°á»£c thay Ä‘á»•i.</p>
          <Link
            href="/dich-vu"
            className="inline-flex items-center justify-center rounded-lg bg-[#1f7a5a] px-5 py-2.5 font-semibold text-white transition-colors hover:bg-[#155a42]"
          >
            Quay láº¡i danh sÃ¡ch thá»§ tá»¥c
          </Link>
        </section>
      </main>
    );
  }
// TrÆ°á»ng há»£p 3: TÃ¬m tháº¥y thÃ nh cÃ´ng -> In toÃ n bá»™ thÃ´ng tin (TÃªn, thá»i gian, lá»‡ phÃ­, há»“ sÆ¡...) ra mÃ n hÃ¬nh.
  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[#1f7a5a]">
          Trang chá»§
        </Link>
        <span>â€º</span>
        <Link href="/dich-vu" className="hover:text-[#1f7a5a]">
          Dá»‹ch vá»¥ hÃ nh chÃ­nh
        </Link>
        <span>â€º</span>
        <span className="font-medium text-slate-900">Chi tiáº¿t thá»§ tá»¥c</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
        <section className="space-y-8">
          <header className="space-y-5">
            <h1 className="text-3xl font-black leading-tight text-slate-900 md:text-4xl">{detail.title}</h1>

            <div>
              <Link
                href={detail.wordTemplateHref}
                className="inline-flex items-center gap-2 rounded-lg border border-[#1f7a5a]/30 bg-white px-4 py-2.5 text-sm font-semibold text-[#1f7a5a] transition-colors hover:bg-[#1f7a5a]/5"
              >
                <span className="material-symbols-outlined text-[20px]">description</span>
                Táº£i máº«u Word
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">Thá»i gian giáº£i quyáº¿t</p>
                <p className="text-lg font-bold text-emerald-900">{detail.processingTime}</p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-amber-700">Lá»‡ phÃ­</p>
                <p className="text-lg font-bold text-amber-900">{detail.fee}</p>
              </div>
            </div>
          </header>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-slate-900">Há»“ sÆ¡ cáº§n chuáº©n bá»‹</h2>
            <ul className="space-y-3">
              {detail.requirements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <span className="material-symbols-outlined mt-0.5 text-[20px] text-[#1f7a5a]">check_circle</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-slate-900">TrÃ¬nh tá»± thá»±c hiá»‡n</h2>
            <ol className="space-y-4">
              {detail.steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1f7a5a] text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <p className="pt-1 text-slate-700">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/dich-vu/chi-tiet-ho-so/${routeId}`}
                className="inline-flex items-center justify-center rounded-lg bg-[#1f7a5a] px-6 py-3 text-base font-bold text-white shadow-md transition-all hover:bg-[#155a42] hover:shadow-lg"
              >
                Ná»™p há»“ sÆ¡ trá»±c tuyáº¿n
              </Link>
            </div>
          </div>
        </section>

        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="mb-3 text-sm font-semibold text-slate-700">Thao tÃ¡c nhanh</p>
            <Link
              href={`/dich-vu/chi-tiet-ho-so/${routeId}`}
              className="flex w-full items-center justify-center rounded-lg bg-[#1f7a5a] px-4 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#155a42] hover:shadow-lg"
            >
              Ná»™p há»“ sÆ¡ trá»±c tuyáº¿n
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
