import { Edit3, FolderKanban, Plus, Search, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { ContentItem, ContentStatus, Platform } from '../types';
import { getPlatformBadgeClasses, getStatusChipClasses } from '../utils';

interface ContentViewProps {
  contents: ContentItem[];
  onCreateContent: (input: {
    title: string;
    caption: string;
    platform: Platform;
    status: ContentStatus;
  }) => void;
  onUpdateContent: (
    id: string,
    patch: Partial<Pick<ContentItem, 'title' | 'caption' | 'platform' | 'status'>>
  ) => void;
  onDeleteContent: (id: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

const FILTER_OPTIONS: ('Semua' | ContentStatus)[] = [
  'Semua',
  'To Do',
  'In Progress',
  'Published',
];
const STATUS_OPTIONS: ContentStatus[] = ['To Do', 'In Progress', 'Published'];
const PLATFORMS: Platform[] = ['Instagram', 'TikTok', 'YouTube'];

export function ContentView({
  contents,
  onCreateContent,
  onUpdateContent,
  onDeleteContent,
  onNotify,
}: ContentViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ContentStatus>('Semua');

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [platform, setPlatform] = useState<Platform>('Instagram');
  const [status, setStatus] = useState<ContentStatus>('To Do');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const openCreateForm = () => {
    setEditingId(null);
    setTitle('');
    setCaption('');
    setPlatform('Instagram');
    setStatus('To Do');
    setFormOpen(true);
  };

  const openEditForm = (item: ContentItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setCaption(item.caption);
    setPlatform(item.platform);
    setStatus(item.status);
    setFormOpen(true);
    setConfirmDeleteId(null);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingId(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      onNotify('error', 'Judul konten wajib diisi.');
      return;
    }

    if (!caption.trim()) {
      onNotify('error', 'Caption atau konsep konten wajib diisi.');
      return;
    }

    if (editingId) {
      onUpdateContent(editingId, { title, caption, platform, status });
      onNotify('success', 'Konten berhasil diperbarui.');
    } else {
      onCreateContent({ title, caption, platform, status });
      onNotify('success', 'Konten baru berhasil ditambahkan.');
    }

    closeForm();
  };

  const handleQuickStatusChange = (item: ContentItem, nextStatus: ContentStatus) => {
    if (item.status === nextStatus) return;
    onUpdateContent(item.id, { status: nextStatus });
    onNotify('success', `Status "${item.title}" diubah ke ${nextStatus}.`);
  };

  const filteredContents = contents.filter((item) => {
    const matchesStatus = statusFilter === 'Semua' || item.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      item.title.toLowerCase().includes(q) ||
      item.caption.toLowerCase().includes(q) ||
      item.platform.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-4">
      {/* Header & Search */}
      <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-lg font-extrabold text-black">
              Daftar Ide &amp; Konten
            </h1>
            <p className="text-xs font-medium text-[#171e19]">
              Simpan konsep, caption, platform, dan status produksi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => (formOpen && !editingId ? closeForm() : openCreateForm())}
            className="min-h-[44px] px-3.5 nb-push bg-[#ffe17c] text-black text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            {formOpen && !editingId ? (
              <>
                <X className="w-4 h-4" />
                <span>Tutup</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Tambah</span>
              </>
            )}
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-black absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul atau caption..."
            aria-label="Cari judul atau caption konten"
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border-2 border-black bg-white text-xs font-medium text-black placeholder:text-zinc-500 focus:outline-none focus:bg-[#ffe17c]/20"
          />
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {FILTER_OPTIONS.map((opt) => {
            const active = statusFilter === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setStatusFilter(opt)}
                className={`min-h-[40px] px-1 rounded-xl border-2 border-black text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-black text-[#ffe17c]'
                    : 'bg-white text-black hover:bg-[#b7c6c2]/40'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </section>

      {/* Add / Edit Content Form */}
      {formOpen && (
        <section className="rounded-2xl bg-[#ffe17c] border-2 border-black nb-shadow-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-extrabold text-black">
              {editingId ? 'Edit Konten' : 'Tambah Konten Baru'}
            </h2>
            <button
              type="button"
              onClick={closeForm}
              aria-label="Tutup form"
              className="min-h-[38px] min-w-[38px] rounded-xl bg-white border-2 border-black flex items-center justify-center text-black cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="cnt-title" className="block text-xs font-bold text-black">
                Judul Konten
              </label>
              <input
                id="cnt-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Reels Edukasi Fitur Terbaru"
                className="w-full min-h-[44px] px-3.5 rounded-xl border-2 border-black bg-white text-xs font-medium text-black placeholder:text-zinc-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cnt-caption" className="block text-xs font-bold text-black">
                Caption / Konsep
              </label>
              <textarea
                id="cnt-caption"
                rows={3}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Tulis draf caption, poin utama, atau catatan visual..."
                className="w-full p-3.5 rounded-xl border-2 border-black bg-white text-xs font-medium text-black placeholder:text-zinc-500 focus:outline-none resize-y"
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-black">Platform</span>
              <div className="grid grid-cols-3 gap-2">
                {PLATFORMS.map((plat) => (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => setPlatform(plat)}
                    className={`min-h-[44px] rounded-xl text-xs font-bold border-2 border-black transition-colors cursor-pointer ${
                      platform === plat ? 'bg-black text-[#ffe17c]' : 'bg-white text-black'
                    }`}
                  >
                    {plat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-black">Status</span>
              <div className="grid grid-cols-3 gap-2">
                {STATUS_OPTIONS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatus(st)}
                    className={`min-h-[44px] rounded-xl text-xs font-bold border-2 border-black transition-colors cursor-pointer ${
                      status === st ? 'bg-[#171e19] text-white' : 'bg-white text-black'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={closeForm}
                className="flex-1 min-h-[44px] nb-push bg-white text-xs font-bold text-black cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 min-h-[44px] nb-push bg-black text-white text-xs font-bold cursor-pointer"
              >
                {editingId ? 'Simpan Perubahan' : 'Simpan Konten'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Content Cards List */}
      {filteredContents.length === 0 ? (
        <section className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#b7c6c2] border-2 border-black text-black flex items-center justify-center mx-auto">
            <FolderKanban className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-base font-extrabold text-black">
              {contents.length === 0
                ? 'Belum ada ide konten'
                : 'Tidak ada konten yang cocok'}
            </h2>
            <p className="text-xs font-medium text-[#171e19] leading-relaxed">
              {contents.length === 0
                ? 'Mulai catat ide, caption, dan status produksi konten Anda di sini.'
                : 'Coba ubah kata kunci pencarian atau pilih filter status lain.'}
            </p>
          </div>
          {contents.length === 0 && !formOpen && (
            <button
              type="button"
              onClick={openCreateForm}
              className="min-h-[44px] px-5 nb-push bg-[#ffe17c] text-black text-xs font-bold cursor-pointer"
            >
              Tambah Konten Pertama
            </button>
          )}
        </section>
      ) : (
        <section aria-label="Daftar konten" className="space-y-3">
          {filteredContents.map((item) => {
            const isConfirming = confirmDeleteId === item.id;
            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-4 space-y-3"
              >
                <div className="space-y-1.5">
                  <h2 className="font-display text-base font-extrabold text-black leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs font-medium text-[#171e19] leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${getPlatformBadgeClasses(
                      item.platform
                    )}`}
                  >
                    {item.platform}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${getStatusChipClasses(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="pt-2.5 border-t-2 border-black flex items-center justify-between gap-2">
                  <label className="flex items-center gap-1.5 text-[11px] font-bold text-black">
                    <span>Status:</span>
                    <select
                      aria-label={`Ubah status untuk ${item.title}`}
                      value={item.status}
                      onChange={(e) =>
                        handleQuickStatusChange(item, e.target.value as ContentStatus)
                      }
                      className="min-h-[38px] px-2.5 rounded-xl border-2 border-black bg-[#ffe17c]/40 text-xs font-bold text-black focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditForm(item)}
                      aria-label={`Edit ${item.title}`}
                      className="min-h-[40px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black hover:bg-[#ffe17c] inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDeleteId((prev) => (prev === item.id ? null : item.id))
                      }
                      aria-label={`Hapus ${item.title}`}
                      className="min-h-[40px] min-w-[40px] rounded-xl border-2 border-black bg-[#171e19] text-[#ffe17c] hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {isConfirming && (
                  <div className="p-3 rounded-xl bg-[#ffe17c] border-2 border-black flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-black">
                      Hapus konten beserta jadwal dan data monitornya?
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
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
                          onDeleteContent(item.id);
                          setConfirmDeleteId(null);
                          if (editingId === item.id) closeForm();
                          onNotify('success', 'Konten berhasil dihapus.');
                        }}
                        className="min-h-[36px] px-3 rounded-lg bg-black border-2 border-black text-[#ffe17c] text-xs font-bold cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
