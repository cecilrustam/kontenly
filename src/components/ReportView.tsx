import { BarChart3, Eye, Heart, MessageCircle, Share2, Trophy } from 'lucide-react';
import { useState } from 'react';
import type { AppTab, ContentItem, MonitoringRecord } from '../types';
import {
  addDaysISO,
  formatDateShortID,
  formatNumber,
  getPlatformBadgeClasses,
  getTodayISO,
} from '../utils';

interface ReportViewProps {
  contents: ContentItem[];
  records: MonitoringRecord[];
  onNavigateTab: (tab: AppTab) => void;
}

type PeriodKey = '7d' | '30d' | '90d';

const PERIOD_OPTIONS: { key: PeriodKey; label: string; days: number }[] = [
  { key: '7d', label: '7 Hari', days: 7 },
  { key: '30d', label: '30 Hari', days: 30 },
  { key: '90d', label: '3 Bulan', days: 90 },
];

export function ReportView({ contents, records, onNavigateTab }: ReportViewProps) {
  const [period, setPeriod] = useState<PeriodKey>('30d');

  const today = getTodayISO();
  const activePeriod = PERIOD_OPTIONS.find((p) => p.key === period) ?? PERIOD_OPTIONS[1];
  const cutoffDate = addDaysISO(today, -(activePeriod.days - 1));

  const filteredRecords = records.filter(
    (rec) => rec.recordedDate >= cutoffDate && rec.recordedDate <= today
  );

  const totalViews = filteredRecords.reduce((acc, r) => acc + r.views, 0);
  const totalLikes = filteredRecords.reduce((acc, r) => acc + r.likes, 0);
  const totalComments = filteredRecords.reduce((acc, r) => acc + r.comments, 0);
  const totalShares = filteredRecords.reduce((acc, r) => acc + r.shares, 0);

  const bucketCount = period === '7d' ? 2 : period === '30d' ? 4 : 6;
  const bucketSpanDays = Math.ceil(activePeriod.days / bucketCount);

  const weeklyBuckets = Array.from({ length: bucketCount }, (_, idx) => {
    const startOffset = -(activePeriod.days - 1) + idx * bucketSpanDays;
    const endOffset = Math.min(0, startOffset + bucketSpanDays - 1);
    const startISO = addDaysISO(today, startOffset);
    const endISO = addDaysISO(today, endOffset);

    const bucketViews = filteredRecords
      .filter((r) => r.recordedDate >= startISO && r.recordedDate <= endISO)
      .reduce((acc, r) => acc + r.views, 0);

    return {
      label: `M${idx + 1}`,
      rangeLabel: formatDateShortID(startISO),
      views: bucketViews,
    };
  });

  const maxWeeklyViews = Math.max(1, ...weeklyBuckets.map((b) => b.views));

  const contentMap = new Map(contents.map((c) => [c.id, c]));
  const aggregatedByContent = new Map<
    string,
    { views: number; likes: number; comments: number; shares: number }
  >();

  for (const rec of filteredRecords) {
    const prev = aggregatedByContent.get(rec.contentId) ?? {
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
    };
    aggregatedByContent.set(rec.contentId, {
      views: prev.views + rec.views,
      likes: prev.likes + rec.likes,
      comments: prev.comments + rec.comments,
      shares: prev.shares + rec.shares,
    });
  }

  const topContents = Array.from(aggregatedByContent.entries())
    .map(([contentId, totals]) => ({
      contentId,
      content: contentMap.get(contentId),
      ...totals,
    }))
    .filter((entry) => entry.content !== undefined)
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return (
    <div className="space-y-4">
      {/* Header & Period Filter */}
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
        <div>
          <h1 className="font-display text-lg font-extrabold text-black">Laporan Performa</h1>
          <p className="text-xs font-medium text-[#171e19]">
            Evaluasi capaian dari seluruh data monitoring yang Anda catat.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {PERIOD_OPTIONS.map((opt) => {
            const active = period === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setPeriod(opt.key)}
                className={`min-h-[42px] rounded-xl border-2 border-black text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-black text-[#ffe17c]'
                    : 'bg-white text-black hover:bg-[#ffe17c]/40'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {filteredRecords.length === 0 ? (
        <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#ffe17c] border-2 border-black text-black flex items-center justify-center mx-auto">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-base font-extrabold text-black">
              Belum ada data performa pada periode ini
            </h2>
            <p className="text-xs font-medium text-[#171e19] leading-relaxed">
              Catat views, likes, komentar, dan share konten yang sudah terbit di tab Monitor agar
              laporan dan grafik performa muncul di sini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('monitor')}
            className="min-h-[44px] px-5 nb-push bg-[#ffe17c] text-black text-xs font-bold cursor-pointer"
          >
            Isi Data Monitoring
          </button>
        </section>
      ) : (
        <>
          {/* Summary 2x2 Metrics */}
          <section aria-label="Ringkasan capaian periode" className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#ffe17c] border-2 border-black nb-shadow-sm p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-black">Total Views</span>
                <Eye className="w-4 h-4 text-black" />
              </div>
              <p className="font-display text-2xl font-extrabold text-black tabular-nums">
                {formatNumber(totalViews)}
              </p>
            </div>

            <div className="rounded-2xl bg-[#b7c6c2] border-2 border-black nb-shadow-sm p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-black">Total Likes</span>
                <Heart className="w-4 h-4 text-black" />
              </div>
              <p className="font-display text-2xl font-extrabold text-black tabular-nums">
                {formatNumber(totalLikes)}
              </p>
            </div>

            <div className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-black">Total Komentar</span>
                <MessageCircle className="w-4 h-4 text-black" />
              </div>
              <p className="font-display text-2xl font-extrabold text-black tabular-nums">
                {formatNumber(totalComments)}
              </p>
            </div>

            <div className="rounded-2xl bg-[#171e19] border-2 border-black nb-shadow-sm p-4 space-y-1.5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#b7c6c2]">Total Share</span>
                <Share2 className="w-4 h-4 text-[#ffe17c]" />
              </div>
              <p className="font-display text-2xl font-extrabold text-[#ffe17c] tabular-nums">
                {formatNumber(totalShares)}
              </p>
            </div>
          </section>

          {/* Weekly Views Chart */}
          <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
            <div>
              <h2 className="font-display text-base font-extrabold text-black">
                Grafik Views per Minggu
              </h2>
              <p className="text-[11px] font-medium text-[#171e19]">
                Distribusi views selama {activePeriod.label.toLowerCase()} terakhir
              </p>
            </div>

            <div className="pt-2">
              <svg
                viewBox="0 0 320 140"
                role="img"
                aria-label="Grafik batang views per minggu"
                className="w-full h-auto overflow-visible"
              >
                <line
                  x1="10"
                  y1="22"
                  x2="310"
                  y2="22"
                  stroke="#d4d4d8"
                  strokeDasharray="3 3"
                  strokeWidth="1.5"
                />
                <line
                  x1="10"
                  y1="60"
                  x2="310"
                  y2="60"
                  stroke="#d4d4d8"
                  strokeDasharray="3 3"
                  strokeWidth="1.5"
                />
                <line x1="10" y1="98" x2="310" y2="98" stroke="#000000" strokeWidth="2" />

                {weeklyBuckets.map((bucket, idx) => {
                  const slotWidth = 300 / weeklyBuckets.length;
                  const barWidth = Math.min(34, slotWidth * 0.56);
                  const x = 10 + idx * slotWidth + (slotWidth - barWidth) / 2;
                  const maxH = 70;
                  const barH =
                    bucket.views === 0
                      ? 4
                      : Math.max(12, Math.round((bucket.views / maxWeeklyViews) * maxH));
                  const y = 98 - barH;
                  const isHighest = bucket.views > 0 && bucket.views === maxWeeklyViews;

                  return (
                    <g key={bucket.label}>
                      {bucket.views > 0 && (
                        <text
                          x={x + barWidth / 2}
                          y={y - 5}
                          textAnchor="middle"
                          fill="#000000"
                          fontSize="9"
                          fontWeight="800"
                        >
                          {formatNumber(bucket.views)}
                        </text>
                      )}
                      <rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={barH}
                        rx="4"
                        fill={
                          bucket.views === 0
                            ? '#e4e4e7'
                            : isHighest
                            ? '#ffe17c'
                            : '#b7c6c2'
                        }
                        stroke="#000000"
                        strokeWidth={bucket.views === 0 ? '1' : '2'}
                      />
                      <text
                        x={x + barWidth / 2}
                        y="115"
                        textAnchor="middle"
                        fill="#000000"
                        fontSize="10"
                        fontWeight="800"
                      >
                        {bucket.label}
                      </text>
                      <text
                        x={x + barWidth / 2}
                        y="128"
                        textAnchor="middle"
                        fill="#171e19"
                        fontSize="8.5"
                        fontWeight="600"
                      >
                        {bucket.rangeLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          {/* Konten Terbaik */}
          <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-black" />
              <h2 className="font-display text-base font-extrabold text-black">Konten Terbaik</h2>
            </div>

            <div className="space-y-2.5">
              {topContents.map((entry, idx) => {
                const content = entry.content!;
                return (
                  <div
                    key={entry.contentId}
                    className="rounded-xl bg-[#b7c6c2]/35 border-2 border-black p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-[#ffe17c] border-2 border-black text-black text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                          {idx + 1}
                        </span>
                        <div className="min-w-0 space-y-1">
                          <p className="text-xs font-extrabold text-black leading-snug">
                            {content.title}
                          </p>
                          <span
                            className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-lg ${getPlatformBadgeClasses(
                              content.platform
                            )}`}
                          >
                            {content.platform}
                          </span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-display text-base font-extrabold text-black tabular-nums">
                          {formatNumber(entry.views)}
                        </p>
                        <p className="text-[10px] font-bold text-[#171e19]">views</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-[11px] font-bold text-[#171e19] tabular-nums pl-9">
                      <span>{formatNumber(entry.likes)} likes</span>
                      <span>{formatNumber(entry.comments)} komentar</span>
                      <span>{formatNumber(entry.shares)} share</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
