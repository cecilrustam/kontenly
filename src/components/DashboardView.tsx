import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  FolderKanban,
  Layers,
  ListTodo,
  Sparkles,
} from 'lucide-react';
import type { AppTab, ContentItem, ScheduleItem, User } from '../types';
import {
  addDaysISO,
  formatDateShortID,
  getPlatformBadgeClasses,
  getShortDayLabel,
  getTodayISO,
} from '../utils';

interface DashboardViewProps {
  user: User;
  contents: ContentItem[];
  schedules: ScheduleItem[];
  onNavigateTab: (tab: AppTab) => void;
  onSeedDemoData: () => void;
}

export function DashboardView({
  user,
  contents,
  schedules,
  onNavigateTab,
  onSeedDemoData,
}: DashboardViewProps) {
  const totalCount = contents.length;
  const publishedCount = contents.filter((c) => c.status === 'Published').length;
  const inProgressCount = contents.filter((c) => c.status === 'In Progress').length;
  const todoCount = contents.filter((c) => c.status === 'To Do').length;

  const today = getTodayISO();
  const contentMap = new Map(contents.map((c) => [c.id, c]));

  const upcomingSchedules = schedules
    .filter((s) => s.date >= today)
    .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))
    .slice(0, 3);

  const activityDays = Array.from({ length: 7 }, (_, idx) => {
    const dateISO = addDaysISO(today, idx - 3);
    const scheduleCount = schedules.filter((s) => s.date === dateISO).length;
    return {
      dateISO,
      dayLabel: getShortDayLabel(dateISO),
      dateLabel: dateISO.slice(8, 10),
      count: scheduleCount,
      isToday: dateISO === today,
    };
  });

  const maxActivity = Math.max(1, ...activityDays.map((d) => d.count));
  const totalWeeklyActivity = activityDays.reduce((acc, d) => acc + d.count, 0);

  const isWorkspaceEmpty = contents.length === 0 && schedules.length === 0;

  return (
    <div className="space-y-4">
      {/* Greeting Banner */}
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-[#171e19]">Halo, {user.fullName}</p>
            <h1 className="font-display text-xl font-extrabold text-black tracking-tight">
              Ringkasan Aktivitas Konten
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('konten')}
            className="min-h-[40px] px-3.5 nb-push bg-[#ffe17c] text-black text-xs font-bold shrink-0 cursor-pointer"
          >
            + Konten
          </button>
        </div>
        <p className="text-xs font-medium text-[#171e19] leading-relaxed">
          Pantau progres produksi dan jadwal unggah Anda dari satu tempat.
        </p>
      </section>

      {/* Empty State Helper with Seed Button */}
      {isWorkspaceEmpty && (
        <section className="rounded-2xl bg-[#ffe17c] border-2 border-black nb-shadow-sm p-4 space-y-3">
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-xl bg-black text-[#ffe17c] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div className="space-y-1">
              <h2 className="font-display text-base font-extrabold text-black">
                Workspace Anda masih kosong
              </h2>
              <p className="text-xs font-medium text-black leading-relaxed">
                Mulai dengan membuat konten pertama di tab Konten, atau isi data contoh untuk
                melihat alur lengkap Kontenly.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onSeedDemoData}
              className="min-h-[44px] px-4 nb-push bg-black text-white text-xs font-bold cursor-pointer"
            >
              Isi data contoh
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('konten')}
              className="min-h-[44px] px-4 nb-push bg-white text-black text-xs font-bold cursor-pointer"
            >
              Tambah konten manual
            </button>
          </div>
        </section>
      )}

      {/* 4 Summary Cards */}
      <section aria-label="Ringkasan status konten" className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-black">Total Konten</span>
            <Layers className="w-4 h-4 text-black" />
          </div>
          <p className="font-display text-3xl font-extrabold text-black tabular-nums">
            {totalCount}
          </p>
        </div>

        <div className="rounded-2xl bg-[#b7c6c2] border-2 border-black nb-shadow-sm p-4 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-black">Terpublikasi</span>
            <CheckCircle2 className="w-4 h-4 text-black" />
          </div>
          <p className="font-display text-3xl font-extrabold text-black tabular-nums">
            {publishedCount}
          </p>
        </div>

        <div className="rounded-2xl bg-[#ffe17c] border-2 border-black nb-shadow-sm p-4 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-black">In Progress</span>
            <Clock className="w-4 h-4 text-black" />
          </div>
          <p className="font-display text-3xl font-extrabold text-black tabular-nums">
            {inProgressCount}
          </p>
        </div>

        <div className="rounded-2xl bg-[#171e19] border-2 border-black nb-shadow-sm p-4 space-y-1.5 text-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#b7c6c2]">To Do</span>
            <ListTodo className="w-4 h-4 text-[#ffe17c]" />
          </div>
          <p className="font-display text-3xl font-extrabold text-[#ffe17c] tabular-nums">
            {todoCount}
          </p>
        </div>
      </section>

      {/* Jadwal Terdekat */}
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-black" />
            <h2 className="font-display text-base font-extrabold text-black">Jadwal Terdekat</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('kalender')}
            className="min-h-[36px] px-2 inline-flex items-center gap-1 text-xs font-bold text-black underline underline-offset-4 cursor-pointer"
          >
            <span>Lihat Kalender</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {upcomingSchedules.length === 0 ? (
          <div className="rounded-xl bg-[#f4f4f5] border-2 border-dashed border-zinc-400 p-4 text-center space-y-2.5">
            <p className="text-xs font-bold text-[#171e19]">
              Belum ada jadwal unggahan mendatang.
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('kalender')}
              className="min-h-[42px] px-4 nb-push bg-white text-xs font-bold text-black cursor-pointer"
            >
              Atur Jadwal di Kalender
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {upcomingSchedules.map((sch) => {
              const linked = contentMap.get(sch.contentId);
              const dateLabel =
                sch.date === today ? 'Hari ini' : formatDateShortID(sch.date);
              return (
                <div
                  key={sch.id}
                  className="rounded-xl bg-[#b7c6c2]/35 border-2 border-black p-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-extrabold text-black truncate">
                      {linked ? linked.title : 'Konten Terjadwal'}
                    </p>
                    <p className="text-[11px] font-bold text-[#171e19] tabular-nums">
                      {dateLabel} · {sch.time} WIB
                    </p>
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-lg shrink-0 ${getPlatformBadgeClasses(
                      sch.platform
                    )}`}
                  >
                    {sch.platform}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Statistik Aktivitas (SVG Bar Chart) */}
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-extrabold text-black">
              Statistik Aktivitas
            </h2>
            <p className="text-[11px] font-medium text-[#171e19]">
              Jumlah konten terjadwal per hari (rentang 7 hari)
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#ffe17c] border-2 border-black text-xs font-extrabold text-black tabular-nums">
            {totalWeeklyActivity} jadwal
          </span>
        </div>

        <div className="pt-2">
          <svg
            viewBox="0 0 320 134"
            role="img"
            aria-label="Grafik batang aktivitas konten dalam 7 hari"
            className="w-full h-auto overflow-visible"
          >
            <line
              x1="8"
              y1="20"
              x2="312"
              y2="20"
              stroke="#d4d4d8"
              strokeDasharray="3 3"
              strokeWidth="1.5"
            />
            <line
              x1="8"
              y1="56"
              x2="312"
              y2="56"
              stroke="#d4d4d8"
              strokeDasharray="3 3"
              strokeWidth="1.5"
            />
            <line x1="8" y1="92" x2="312" y2="92" stroke="#000000" strokeWidth="2" />

            {activityDays.map((day, index) => {
              const slotWidth = 304 / 7;
              const barWidth = 24;
              const x = 8 + index * slotWidth + (slotWidth - barWidth) / 2;
              const maxBarHeight = 66;
              const barHeight =
                day.count === 0 ? 4 : Math.max(12, Math.round((day.count / maxActivity) * maxBarHeight));
              const y = 92 - barHeight;
              const fillColor = day.count === 0 ? '#e4e4e7' : day.isToday ? '#ffe17c' : '#b7c6c2';

              return (
                <g key={day.dateISO}>
                  {day.count > 0 && (
                    <text
                      x={x + barWidth / 2}
                      y={y - 5}
                      textAnchor="middle"
                      fill="#000000"
                      fontSize="10"
                      fontWeight="800"
                    >
                      {day.count}
                    </text>
                  )}
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    rx="4"
                    fill={fillColor}
                    stroke="#000000"
                    strokeWidth={day.count === 0 ? '1' : '2'}
                  />
                  <text
                    x={x + barWidth / 2}
                    y="109"
                    textAnchor="middle"
                    fill="#000000"
                    fontSize="10"
                    fontWeight={day.isToday ? '800' : '600'}
                  >
                    {day.dayLabel}
                  </text>
                  <text
                    x={x + barWidth / 2}
                    y="123"
                    textAnchor="middle"
                    fill="#171e19"
                    fontSize="9"
                    fontWeight="600"
                  >
                    {day.dateLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </section>

      {/* Quick Shortcuts */}
      <section className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onNavigateTab('monitor')}
          className="min-h-[52px] nb-push bg-[#b7c6c2] px-4 py-3 text-left cursor-pointer"
        >
          <p className="text-xs font-extrabold text-black">Catat Performa</p>
          <p className="text-[11px] font-medium text-[#171e19]">Input views &amp; interaksi</p>
        </button>
        <button
          type="button"
          onClick={() => onNavigateTab('laporan')}
          className="min-h-[52px] nb-push bg-[#ffe17c] px-4 py-3 text-left cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-extrabold text-black">Lihat Laporan</p>
            <FolderKanban className="w-3.5 h-3.5 text-black" />
          </div>
          <p className="text-[11px] font-medium text-[#171e19]">Ringkasan &amp; konten terbaik</p>
        </button>
      </section>
    </div>
  );
}
