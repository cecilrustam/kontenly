import { CalendarDays, LayoutDashboard, TrendingUp } from 'lucide-react';

export type MockupVariant = 'dashboard' | 'calendar' | 'report';

interface PhoneMockupProps {
  title: string;
  variant: MockupVariant;
  src?: string;
}

export function PhoneMockup({ title, variant, src }: PhoneMockupProps) {
  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-[290px] shrink-0 snap-center">
      {/* Phone Outer Frame */}
      <div
        aria-label={`Mockup layar HP ${title}`}
        className="w-full rounded-2xl bg-white border-2 border-black nb-shadow-lg overflow-hidden flex flex-col"
      >
        {/* Top Phone Status / Window Bar */}
        <div className="bg-black px-3.5 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-[10px] font-bold text-[#ffe17c] tracking-wide">
            Kontenly
          </span>
        </div>

        {/* Screen Body */}
        {src ? (
          <div className="aspect-[9/15] w-full bg-[#171e19]">
            <img
              src={src}
              alt={`Tampilan ${title}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="p-3.5 bg-white space-y-3 min-h-[370px] flex flex-col justify-between">
            {variant === 'dashboard' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-zinc-600">Ringkasan</p>
                    <p className="font-display text-sm font-extrabold text-black">
                      Dashboard Overview
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-lg bg-[#ffe17c] border-2 border-black flex items-center justify-center">
                    <LayoutDashboard className="w-3.5 h-3.5 text-black" />
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-[#b7c6c2] border-2 border-black p-2.5">
                    <p className="text-[10px] font-bold text-black">Total Konten</p>
                    <p className="font-display text-xl font-extrabold text-black tabular-nums">12</p>
                  </div>
                  <div className="rounded-xl bg-[#171e19] border-2 border-black p-2.5 text-white">
                    <p className="text-[10px] font-bold text-[#b7c6c2]">Published</p>
                    <p className="font-display text-xl font-extrabold text-[#ffe17c] tabular-nums">
                      6
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#ffe17c] border-2 border-black p-2.5">
                    <p className="text-[10px] font-bold text-black">In Progress</p>
                    <p className="font-display text-xl font-extrabold text-black tabular-nums">4</p>
                  </div>
                  <div className="rounded-xl bg-white border-2 border-black p-2.5">
                    <p className="text-[10px] font-bold text-black">To Do</p>
                    <p className="font-display text-xl font-extrabold text-black tabular-nums">2</p>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-black bg-[#b7c6c2]/30 p-2.5 space-y-1.5">
                  <p className="text-[10px] font-extrabold text-black">Jadwal Terdekat</p>
                  <div className="rounded-lg bg-white border-2 border-black p-2">
                    <p className="text-[11px] font-bold text-black truncate">
                      Carousel Tips Produktivitas
                    </p>
                    <p className="text-[10px] font-medium text-[#171e19]">
                      Instagram · 19:00 WIB
                    </p>
                  </div>
                </div>
              </div>
            )}

            {variant === 'calendar' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-zinc-600">Penjadwalan</p>
                    <p className="font-display text-sm font-extrabold text-black">
                      Content Calendar
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-lg bg-[#b7c6c2] border-2 border-black flex items-center justify-center">
                    <CalendarDays className="w-3.5 h-3.5 text-black" />
                  </span>
                </div>

                <div className="rounded-xl border-2 border-black p-2.5 space-y-2 bg-white">
                  <div className="grid grid-cols-7 gap-1 text-center text-[9px] font-bold text-zinc-600">
                    {['M', 'S', 'S', 'R', 'K', 'J', 'S'].map((d, i) => (
                      <span key={i}>{d}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold tabular-nums">
                    {[10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map((day) => (
                      <div
                        key={day}
                        className={`h-7 rounded-lg flex flex-col items-center justify-center border ${
                          day === 14
                            ? 'bg-black text-[#ffe17c] border-black'
                            : day === 12 || day === 18 || day === 21
                            ? 'bg-[#ffe17c] text-black border-black'
                            : 'bg-white text-black border-transparent'
                        }`}
                      >
                        <span>{day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border-2 border-black bg-[#ffe17c]/50 p-2.5 space-y-1">
                  <p className="text-[10px] font-extrabold text-black">Agenda Tanggal 14</p>
                  <p className="text-[11px] font-bold text-black truncate">
                    Video Q&amp;A Pengikut · TikTok
                  </p>
                  <p className="text-[10px] font-medium text-[#171e19]">12:00 WIB</p>
                </div>
              </div>
            )}

            {variant === 'report' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-zinc-600">Evaluasi</p>
                    <p className="font-display text-sm font-extrabold text-black">
                      Performance Report
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-lg bg-[#ffe17c] border-2 border-black flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5 text-black" />
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-[#ffe17c] border-2 border-black p-2.5">
                    <p className="text-[10px] font-bold text-black">Total Views</p>
                    <p className="font-display text-lg font-extrabold text-black tabular-nums">
                      17.310
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#b7c6c2] border-2 border-black p-2.5">
                    <p className="text-[10px] font-bold text-black">Total Likes</p>
                    <p className="font-display text-lg font-extrabold text-black tabular-nums">
                      1.532
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-black p-2.5 space-y-2">
                  <p className="text-[10px] font-extrabold text-black">Views per Minggu</p>
                  <div className="h-20 flex items-end justify-between gap-2 pt-2 border-b-2 border-black pb-1">
                    {[
                      { label: 'M1', h: 38, color: 'bg-[#b7c6c2]' },
                      { label: 'M2', h: 55, color: 'bg-[#b7c6c2]' },
                      { label: 'M3', h: 48, color: 'bg-[#b7c6c2]' },
                      { label: 'M4', h: 90, color: 'bg-[#ffe17c]' },
                    ].map((bar) => (
                      <div key={bar.label} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                        <div
                          className={`w-full rounded-t-sm border-2 border-black ${bar.color}`}
                          style={{ height: `${bar.h}%` }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-4 text-center text-[9px] font-bold text-black">
                    <span>M1</span>
                    <span>M2</span>
                    <span>M3</span>
                    <span>M4</span>
                  </div>
                </div>
              </div>
            )}

            {/* Mini Bottom Tab Bar */}
            <div className="grid grid-cols-5 gap-1 pt-2 border-t-2 border-black text-center text-[9px] font-bold">
              <span
                className={`py-1 rounded-md ${
                  variant === 'dashboard' ? 'bg-[#ffe17c] border border-black text-black' : 'text-zinc-600'
                }`}
              >
                Home
              </span>
              <span
                className={`py-1 rounded-md ${
                  variant === 'calendar' ? 'bg-[#ffe17c] border border-black text-black' : 'text-zinc-600'
                }`}
              >
                Kalender
              </span>
              <span className="py-1 text-zinc-600">Konten</span>
              <span className="py-1 text-zinc-600">Monitor</span>
              <span
                className={`py-1 rounded-md ${
                  variant === 'report' ? 'bg-[#ffe17c] border border-black text-black' : 'text-zinc-600'
                }`}
              >
                Laporan
              </span>
            </div>
          </div>
        )}
      </div>

      <p className="font-display text-sm font-extrabold text-black text-center">{title}</p>
    </div>
  );
}
