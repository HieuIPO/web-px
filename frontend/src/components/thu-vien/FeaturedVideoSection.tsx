import { fetchLibraryVideoPage } from "@/services/mediaLibraryService";
export default async function FeaturedVideoSection() {
  const response = await fetchLibraryVideoPage(1, 1);
  const featuredVideo = response.items[0];

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-100 p-8 lg:border-b-0 lg:border-r lg:p-10">
          <div>
            <span className="mb-4 inline-flex rounded-full bg-[#db2777]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#db2777]">
              Video ná»•i báº­t
            </span>
            <h2 className="text-3xl font-black leading-tight text-slate-900 md:text-4xl">
              {featuredVideo ? featuredVideo.title : "Kho video ná»•i báº­t Ä‘ang Ä‘Æ°á»£c cáº­p nháº­t"}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {featuredVideo
                ? "Kho video láº¥y dá»¯ liá»‡u trá»±c tiáº¿p tá»« media cÃ´ng khai. Khi cÃ³ video má»›i, khu nÃ y sáº½ tá»± cáº­p nháº­t theo ná»™i dung má»›i nháº¥t."
                : "Hiá»‡n chÆ°a cÃ³ video nÃ o trong thÆ° viá»‡n cÃ´ng khai. Khi admin thÃªm video, khu vá»±c bÃªn pháº£i sáº½ hiá»ƒn thá»‹ ngay video ná»•i báº­t Ä‘áº§u tiÃªn."}
            </p>
          </div>

          <div className="space-y-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">
              <span className="material-symbols-outlined text-base">play_circle</span>
              <span>{featuredVideo ? featuredVideo.date : "ChÆ°a cÃ³ video Ä‘á»ƒ phÃ¡t"}</span>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-slate-600">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2">Ná»™i dung Ä‘a phÆ°Æ¡ng tiá»‡n</span>
            
            </div>
          </div>
        </div>

        <div className="bg-slate-950 p-4 sm:p-6">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl shadow-slate-950/40">
            {featuredVideo ? (
              <video
                src={featuredVideo.sourceUrl}
                controls
                preload="metadata"
                className="aspect-video h-full w-full bg-black object-cover"
              >
                TrÃ¬nh duyá»‡t cá»§a báº¡n khÃ´ng há»— trá»£ phÃ¡t video.
              </video>
          ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_top,_rgba(31,122,90,0.35),_transparent_45%),linear-gradient(180deg,#0f172a,#111827)] px-6 text-center">
                <span className="material-symbols-outlined text-6xl text-white/90">movie</span>
                <div>
                  <p className="text-lg font-semibold text-white">ChÆ°a cÃ³ video ná»•i báº­t</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Khi nÃ o thÃªm video má»›i vÃ o thÆ° viá»‡n cÃ´ng khai, video Ä‘Ã³ sáº½ tá»± Ä‘á»™ng xuáº¥t hiá»‡n táº¡i Ä‘Ã¢y.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
