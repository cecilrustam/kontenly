import { CalendarDays, ChevronLeft, ChevronRight, Edit3, Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { AppTab, ContentItem, Platform, ScheduleItem } from '../types';
import {
  formatDateLongID,
  getMonthYearLabel,
  getPlatformBadgeClasses,
  getTodayISO,
} from '../utils';

interface CalendarViewProps {
  contents: ContentItem[];
  schedules: ScheduleItem[];
  onCreateSchedule: (input: {
    contentId: string;
    date: string;
    time: string;
    platform: Platform;
  }) => void;
  onUpdateSchedule: (
    id: string,
    patch: { contentId: string; date: string; time: string; platform: Platform }
  ) => void;
  onDeleteSchedule: (id: string) => void;
  onNavigateTab: (tab: AppTab) => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

const WEEKDAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const PLATFORMS: Platform[] = ['Instagram', 'TikTok', 'YouTube'];

export function CalendarView({
  contents,
  schedules,
  onCreateSchedule,
  onUpdateSchedule,
  onDeleteSchedule,
  onNavigateTab,
  onNotify,
}: CalendarViewProps) {
  const todayISO = getTodayISO();
  const [todayY, todayM] = todayISO.split('-').map(Number);

  const [viewYear, setViewYear] = useState(todayY);
  const [viewMonth, setViewMonth] = useState(todayM - 1);
  const [selectedDate, setSelectedDate] = useState(todayISO);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [contentId, setContentId] = useState<string>(contents[0]?.id ?? '');
  const [formDate, setFormDate] = useState<string>(todayISO);
  const [formTime, setFormTime] = useState<string>('10:00');
  const [formPlatform, setFormPlatform] = useState<Platform>('Instagram');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const contentMap = new Map(contents.map((c) => [c.id, c]));

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDayOfMonth }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const scheduledDatesSet = new Set(schedules.map((s) => s.date));

  const formatCellISO = (day: number): string => {
    const mm = String(viewMonth + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${viewYear}-${mm}-${dd}`;
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDate = (iso: string) => {
    setSelectedDate(iso);
    if (!editingId) {
      setFormDate(iso);
    }
  };

  const handleContentSelectChange = (newContentId: string) => {
    setContentId(newContentId);
    const matched = contentMap.get(newContentId);
    if (matched) {
      setFormPlatform(matched.platform);
    }
  };

  const startEdit = (sch: ScheduleItem) => {
    setEditingId(sch.id);
    setContentId(sch.contentId);
    setFormDate(sch.date);
    setFormTime(sch.time);
    setFormPlatform(sch.platform);
    setConfirmDeleteId(null);
  };

  const resetForm = () => {
    setEditingId(null);
    setContentId(contents[0]?.id ?? '');
    setFormDate(selectedDate);
    setFormTime('10:00');
    setFormPlatform(contents[0]?.platform ?? 'Instagram');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const effectiveContentId = contentId || contents[0]?.id || '';
    if (!effectiveContentId) {
      onNotify('error', 'Buat konten terlebih dahulu di tab Konten sebelum mengatur jadwal.');
      return;
    }

    if (!formDate || !formTime) {
      onNotify('error', 'Tanggal dan waktu unggah wajib diisi.');
      return;
    }

    if (editingId) {
      onUpdateSchedule(editingId, {
        contentId: effectiveContentId,
        date: formDate,
        time: formTime,
        platform: formPlatform,
      });
      setSelectedDate(formDate);
      resetForm();
      onNotify('success', 'Jadwal unggahan berhasil diperbarui.');
    } else {
      onCreateSchedule({
        contentId: effectiveContentId,
        date: formDate,
        time: formTime,
        platform: formPlatform,
      });
      setSelectedDate(formDate);
      resetForm();
      onNotify('success', 'Jadwal unggahan berhasil disimpan.');
    }
  };

  const selectedSchedules = schedules
    .filter((s) => s.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="space-y-4">
      {/* Monthly Calendar Card */}
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Bulan sebelumnya"
            className="min-h-[44px] min-w-[44px] nb-push bg-[#ffe17c] flex items-center justify-center text-black cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <h1 className="font-display text-base font-extrabold text-black">
            {getMonthYearLabel(viewYear, viewMonth)}
          </h1>

          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Bulan berikutnya"
            className="min-h-[44px] min-w-[44px] nb-push bg-[#ffe17c] flex items-center justify-center text-black cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-7 text-center">
          {WEEKDAYS.map((day) => (
            <span key={day} className="text-[11px] font-bold text-[#171e19] py-1">
              {day}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-11" />;
            }

            const iso = formatCellISO(day);
            const isSelected = iso === selectedDate;
            const isToday = iso === todayISO;
            const hasSchedule = scheduledDatesSet.has(iso);

            return (
              <button
                key={iso}
                type="button"
                onClick={() => handleSelectDate(iso)}
                className={`min-h-[44px] rounded-xl border-2 flex flex-col items-center justify-center gap-0.5 text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-black text-[#ffe17c] border-black'
                    : isToday
                    ? 'bg-[#ffe17c] text-black border-black'
                    : 'bg-white text-black border-transparent hover:border-black'
                }`}
              >
                <span>{day}</span>
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full ${
                    hasSchedule
                      ? isSelected
                        ? 'bg-[#ffe17c]'
                        : 'bg-black'
                      : 'bg-transparent'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Date Schedule List */}
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <CalendarDays className="w-4 h-4 text-black shrink-0" />
            <h2 className="font-display text-base font-extrabold text-black truncate">
              Jadwal {formatDateLongID(selectedDate)}
            </h2>
          </div>
          <span className="px-2.5 py-0.5 rounded-lg bg-[#b7c6c2] border-2 border-black text-xs font-bold text-black tabular-nums shrink-0">
            {selectedSchedules.length} agenda
          </span>
        </div>

        {selectedSchedules.length === 0 ? (
          <p className="text-xs font-medium text-[#171e19] bg-[#f4f4f5] border-2 border-dashed border-zinc-400 rounded-xl p-3.5">
            Belum ada jadwal unggahan pada tanggal ini. Tambahkan jadwal melalui formulir di bawah.
          </p>
        ) : (
          <div className="space-y-2.5">
            {selectedSchedules.map((sch) => {
              const linked = contentMap.get(sch.contentId);
              const isConfirming = confirmDeleteId === sch.id;

              return (
                <div
                  key={sch.id}
                  className="rounded-xl bg-[#b7c6c2]/35 border-2 border-black p-3 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-extrabold text-black leading-snug">
                        {linked ? linked.title : 'Konten tidak ditemukan'}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#171e19] tabular-nums">
                        <span>{sch.time} WIB</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`px-2 py-0.5 rounded-lg font-bold ${getPlatformBadgeClasses(
                            sch.platform
                          )}`}
                        >
                          {sch.platform}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEdit(sch)}
                        aria-label="Edit jadwal"
                        className="min-h-[40px] min-w-[40px] rounded-xl border-2 border-black bg-white text-black hover:bg-[#ffe17c] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDeleteId((prev) => (prev === sch.id ? null : sch.id))
                        }
                        aria-label="Hapus jadwal"
                        className="min-h-[40px] min-w-[40px] rounded-xl border-2 border-black bg-[#171e19] text-[#ffe17c] hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {isConfirming && (
                    <div className="pt-2 border-t-2 border-black flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-black">
                        Hapus jadwal ini?
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[36px] px-3 rounded-lg bg-white border-2 border-black text-xs font-bold text-black cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteSchedule(sch.id);
                            setConfirmDeleteId(null);
                            if (editingId === sch.id) resetForm();
                            onNotify('success', 'Jadwal berhasil dihapus.');
                          }}
                          className="min-h-[36px] px-3 rounded-lg bg-black border-2 border-black text-[#ffe17c] text-xs font-bold cursor-pointer"
                        >
                          Ya, Hapus
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Form Atur Jadwal Unggahan */}
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plus className="w-4 h-4 text-black" />
            <h2 className="font-display text-base font-extrabold text-black">
              {editingId ? 'Edit Jadwal Unggahan' : 'Atur Jadwal Unggahan'}
            </h2>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-bold text-black underline cursor-pointer"
            >
              Batal Edit
            </button>
          )}
        </div>

        {contents.length === 0 ? (
          <div className="rounded-xl bg-[#ffe17c] border-2 border-black p-4 space-y-2.5">
            <p className="text-xs font-bold text-black leading-relaxed">
              Anda belum memiliki daftar konten. Tambahkan ide atau draf konten terlebih dahulu
              sebelum menjadwalkan unggahan.
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('konten')}
              className="min-h-[44px] px-4 nb-push bg-black text-white text-xs font-bold cursor-pointer"
            >
              Buat Konten Sekarang
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="sch-content" className="block text-xs font-bold text-black">
                Pilih Konten
              </label>
              <select
                id="sch-content"
                value={contentId || contents[0]?.id || ''}
                onChange={(e) => handleContentSelectChange(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black focus:outline-none focus:bg-[#ffe17c]/20"
              >
                {contents.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.platform})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1.5">
                <label htmlFor="sch-date" className="block text-xs font-bold text-black">
                  Tanggal
                </label>
                <input
                  id="sch-date"
                  type="date"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black focus:outline-none focus:bg-[#ffe17c]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sch-time" className="block text-xs font-bold text-black">
                  Waktu
                </label>
                <input
                  id="sch-time"
                  type="time"
                  value={formTime}
                  onChange={(e) => setFormTime(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black focus:outline-none focus:bg-[#ffe17c]/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-black">Platform</span>
              <div className="grid grid-cols-3 gap-2">
                {PLATFORMS.map((plat) => {
                  const active = formPlatform === plat;
                  return (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => setFormPlatform(plat)}
                      className={`min-h-[44px] rounded-xl text-xs font-bold border-2 border-black transition-colors cursor-pointer ${
                        active
                          ? 'bg-black text-[#ffe17c]'
                          : 'bg-white text-black hover:bg-[#b7c6c2]/40'
                      }`}
                    >
                      {plat}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[46px] nb-push bg-[#ffe17c] text-black text-sm font-bold cursor-pointer"
            >
              {editingId ? 'Perbarui Jadwal' : 'Simpan Jadwal'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
