import { Activity, Edit3, Eye, Heart, MessageCircle, Share2, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { AppTab, ContentItem, MonitoringRecord } from '../types';
import {
  formatDateLongID,
  formatNumber,
  getPlatformBadgeClasses,
  getTodayISO,
} from '../utils';

interface MonitoringViewProps {
  contents: ContentItem[];
  records: MonitoringRecord[];
  onCreateRecord: (input: {
    contentId: string;
    recordedDate: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
  }) => void;
  onUpdateRecord: (
    id: string,
    patch: {
      contentId: string;
      recordedDate: string;
      views: number;
      likes: number;
      comments: number;
      shares: number;
    }
  ) => void;
  onDeleteRecord: (id: string) => void;
  onNavigateTab: (tab: AppTab) => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

export function MonitoringView({
  contents,
  records,
  onCreateRecord,
  onUpdateRecord,
  onDeleteRecord,
  onNavigateTab,
  onNotify,
}: MonitoringViewProps) {
  const publishedContents = contents.filter((c) => c.status === 'Published');
  const contentMap = new Map(contents.map((c) => [c.id, c]));

  const [selectedContentId, setSelectedContentId] = useState<string>(
    publishedContents[0]?.id ?? ''
  );
  const [recordedDate, setRecordedDate] = useState<string>(getTodayISO());
  const [views, setViews] = useState<string>('');
  const [likes, setLikes] = useState<string>('');
  const [comments, setComments] = useState<string>('');
  const [shares, setShares] = useState<string>('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [filterBySelected, setFilterBySelected] = useState<boolean>(false);

  const activeContentId =
    publishedContents.some((c) => c.id === selectedContentId)
      ? selectedContentId
      : publishedContents[0]?.id ?? '';

  const resetForm = () => {
    setEditingId(null);
    setRecordedDate(getTodayISO());
    setViews('');
    setLikes('');
    setComments('');
    setShares('');
  };

  const startEdit = (rec: MonitoringRecord) => {
    setEditingId(rec.id);
    setSelectedContentId(rec.contentId);
    setRecordedDate(rec.recordedDate);
    setViews(String(rec.views));
    setLikes(String(rec.likes));
    setComments(String(rec.comments));
    setShares(String(rec.shares));
    setConfirmDeleteId(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!activeContentId) {
      onNotify('error', 'Pilih konten berstatus Published terlebih dahulu.');
      return;
    }

    if (!recordedDate) {
      onNotify('error', 'Tanggal pencatatan wajib diisi.');
      return;
    }

    const v = Number(views);
    const l = Number(likes);
    const c = Number(comments);
    const s = Number(shares);

    if (
      views.trim() === '' ||
      likes.trim() === '' ||
      comments.trim() === '' ||
      shares.trim() === '' ||
      Number.isNaN(v) ||
      Number.isNaN(l) ||
      Number.isNaN(c) ||
      Number.isNaN(s) ||
      v < 0 ||
      l < 0 ||
      c < 0 ||
      s < 0
    ) {
      onNotify('error', 'Isi views, likes, komentar, dan share dengan angka 0 atau lebih.');
      return;
    }

    if (editingId) {
      onUpdateRecord(editingId, {
        contentId: activeContentId,
        recordedDate,
        views: v,
        likes: l,
        comments: c,
        shares: s,
      });
      onNotify('success', 'Data monitoring berhasil diperbarui.');
      resetForm();
    } else {
      onCreateRecord({
        contentId: activeContentId,
        recordedDate,
        views: v,
        likes: l,
        comments: c,
        shares: s,
      });
      onNotify('success', 'Data monitoring berhasil disimpan.');
      resetForm();
    }
  };

  const visibleRecords = filterBySelected && activeContentId
    ? records.filter((r) => r.contentId === activeContentId)
    : records;

  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-black" />
            <h1 className="font-display text-lg font-extrabold text-black">
              {editingId ? 'Edit Data Monitoring' : 'Catat Performa Konten'}
            </h1>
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

        {publishedContents.length === 0 ? (
          <div className="rounded-xl bg-[#ffe17c] border-2 border-black p-4 space-y-3">
            <p className="text-xs font-bold text-black leading-relaxed">
              Belum ada konten berstatus <strong>Published</strong>. Ubah status konten yang sudah
              terbit di tab Konten agar dapat dicatat performanya di sini.
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('konten')}
              className="min-h-[44px] px-4 nb-push bg-black text-white text-xs font-bold cursor-pointer"
            >
              Buka Tab Konten
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="mon-content" className="block text-xs font-bold text-black">
                Pilih Konten (Status Published)
              </label>
              <select
                id="mon-content"
                value={activeContentId}
                onChange={(e) => setSelectedContentId(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black focus:outline-none focus:bg-[#ffe17c]/20"
              >
                {publishedContents.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.platform})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="mon-date" className="block text-xs font-bold text-black">
                Tanggal Pencatatan
              </label>
              <input
                id="mon-date"
                type="date"
                value={recordedDate}
                onChange={(e) => setRecordedDate(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black focus:outline-none focus:bg-[#ffe17c]/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1.5">
                <label htmlFor="mon-views" className="block text-xs font-bold text-black">
                  Views
                </label>
                <input
                  id="mon-views"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={views}
                  onChange={(e) => setViews(e.target.value)}
                  placeholder="0"
                  className="w-full min-h-[44px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black tabular-nums focus:outline-none focus:bg-[#ffe17c]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mon-likes" className="block text-xs font-bold text-black">
                  Likes
                </label>
                <input
                  id="mon-likes"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={likes}
                  onChange={(e) => setLikes(e.target.value)}
                  placeholder="0"
                  className="w-full min-h-[44px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black tabular-nums focus:outline-none focus:bg-[#ffe17c]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mon-comments" className="block text-xs font-bold text-black">
                  Komentar
                </label>
                <input
                  id="mon-comments"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="0"
                  className="w-full min-h-[44px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black tabular-nums focus:outline-none focus:bg-[#ffe17c]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mon-shares" className="block text-xs font-bold text-black">
                  Share
                </label>
                <input
                  id="mon-shares"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={shares}
                  onChange={(e) => setShares(e.target.value)}
                  placeholder="0"
                  className="w-full min-h-[44px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black tabular-nums focus:outline-none focus:bg-[#ffe17c]/20"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[46px] nb-push bg-[#ffe17c] text-black text-sm font-bold cursor-pointer"
            >
              {editingId ? 'Perbarui Data Monitoring' : 'Simpan Data Monitoring'}
            </button>
          </form>
        )}
      </section>

      {/* Monitoring History */}
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-extrabold text-black">
            Riwayat Data Monitoring
          </h2>
          {publishedContents.length > 0 && records.length > 0 && (
            <button
              type="button"
              onClick={() => setFilterBySelected((v) => !v)}
              className={`min-h-[36px] px-3 rounded-xl border-2 border-black text-[11px] font-bold transition-colors cursor-pointer ${
                filterBySelected ? 'bg-black text-[#ffe17c]' : 'bg-white text-black'
              }`}
            >
              {filterBySelected ? 'Konten Terpilih' : 'Semua Konten'}
            </button>
          )}
        </div>

        {visibleRecords.length === 0 ? (
          <p className="text-xs font-medium text-[#171e19] bg-[#f4f4f5] border-2 border-dashed border-zinc-400 rounded-xl p-4 text-center">
            Belum ada riwayat pencatatan performa yang tersimpan.
          </p>
        ) : (
          <div className="space-y-2.5">
            {visibleRecords.map((rec) => {
              const linked = contentMap.get(rec.contentId);
              const isConfirming = confirmDeleteId === rec.id;

              return (
                <div
                  key={rec.id}
                  className="rounded-xl bg-[#b7c6c2]/35 border-2 border-black p-3 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-extrabold text-black leading-snug">
                        {linked ? linked.title : 'Konten terhapus'}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#171e19]">
                        <span>{formatDateLongID(rec.recordedDate)}</span>
                        {linked && (
                          <span
                            className={`px-2 py-0.5 rounded-lg font-bold ${getPlatformBadgeClasses(
                              linked.platform
                            )}`}
                          >
                            {linked.platform}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEdit(rec)}
                        aria-label="Edit data monitoring"
                        className="min-h-[40px] min-w-[40px] rounded-xl border-2 border-black bg-white text-black hover:bg-[#ffe17c] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDeleteId((prev) => (prev === rec.id ? null : rec.id))
                        }
                        aria-label="Hapus data monitoring"
                        className="min-h-[40px] min-w-[40px] rounded-xl border-2 border-black bg-[#171e19] text-[#ffe17c] hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    <div className="rounded-xl bg-white border-2 border-black p-2 text-center">
                      <Eye className="w-3.5 h-3.5 text-black mx-auto mb-0.5" />
                      <p className="text-xs font-extrabold text-black tabular-nums">
                        {formatNumber(rec.views)}
                      </p>
                      <p className="text-[10px] font-bold text-[#171e19]">Views</p>
                    </div>
                    <div className="rounded-xl bg-white border-2 border-black p-2 text-center">
                      <Heart className="w-3.5 h-3.5 text-black mx-auto mb-0.5" />
                      <p className="text-xs font-extrabold text-black tabular-nums">
                        {formatNumber(rec.likes)}
                      </p>
                      <p className="text-[10px] font-bold text-[#171e19]">Likes</p>
                    </div>
                    <div className="rounded-xl bg-white border-2 border-black p-2 text-center">
                      <MessageCircle className="w-3.5 h-3.5 text-black mx-auto mb-0.5" />
                      <p className="text-xs font-extrabold text-black tabular-nums">
                        {formatNumber(rec.comments)}
                      </p>
                      <p className="text-[10px] font-bold text-[#171e19]">Komen</p>
                    </div>
                    <div className="rounded-xl bg-white border-2 border-black p-2 text-center">
                      <Share2 className="w-3.5 h-3.5 text-black mx-auto mb-0.5" />
                      <p className="text-xs font-extrabold text-black tabular-nums">
                        {formatNumber(rec.shares)}
                      </p>
                      <p className="text-[10px] font-bold text-[#171e19]">Share</p>
                    </div>
                  </div>

                  {isConfirming && (
                    <div className="pt-2 border-t-2 border-black flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-black">
                        Hapus catatan performa ini?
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
                            onDeleteRecord(rec.id);
                            setConfirmDeleteId(null);
                            if (editingId === rec.id) resetForm();
                            onNotify('success', 'Data monitoring berhasil dihapus.');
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
    </div>
  );
}
