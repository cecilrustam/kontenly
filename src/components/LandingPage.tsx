import {
  Activity,
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  Database,
  FileSpreadsheet,
  FolderKanban,
  LayoutDashboard,
  Megaphone,
  Menu,
  MessageSquareText,
  NotebookPen,
  Sparkles,
  TrendingUp,
  UserCheck,
  X,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onGoRegister: () => void;
  onGoLogin: () => void;
  isAuthenticated: boolean;
  onGoDashboard: () => void;
}

const PROBLEMS = [
  'Jadwal unggah tidak teratur dan berisiko terlewat.',
  'Ide konten, caption, dan konsep tersebar di banyak tempat.',
  'Sulit melihat perkembangan konten dari perencanaan sampai terbit.',
  'Data views, likes, komentar, dan share tidak terdokumentasi.',
  'Sulit mengevaluasi performa karena harus memeriksa tiap konten terpisah.',
];

const SOLUTIONS = [
  'Kalender unggah bulanan dengan penanda tanggal dan jadwal terdekat.',
  'Bank ide dan caption tersimpan rapi per platform dalam satu daftar.',
  'Pelacakan status konten jelas dari To Do, In Progress, hingga Published.',
  'Pencatatan manual views, likes, komentar, dan share per konten terbit.',
  'Laporan periode 7 hari, 30 hari, hingga 3 bulan plus konten terbaik.',
];

const FEATURES = [
  {
    title: 'Dashboard Overview',
    description:
      'Kartu ringkasan Total Konten, Terpublikasi, In Progress, To Do, daftar jadwal terdekat, dan grafik aktivitas 7 hari.',
    icon: LayoutDashboard,
  },
  {
    title: 'Content Calendar',
    description:
      'Kalender bulanan dengan titik penanda jadwal, daftar agenda pada tanggal terpilih, serta atur jadwal Instagram, TikTok, dan YouTube.',
    icon: CalendarDays,
  },
  {
    title: 'Content Management',
    description:
      'Cari ide konten, saring status produksi, tambah atau edit caption, ubah status langsung, dan hapus dengan konfirmasi aman.',
    icon: FolderKanban,
  },
  {
    title: 'Social Media Monitoring',
    description:
      'Pilih konten berstatus Published lalu input views, likes, komentar, dan share secara manual lengkap dengan riwayat yang dapat diedit.',
    icon: Activity,
  },
  {
    title: 'Performance Report',
    description:
      'Saring laporan 7 hari, 30 hari, atau 3 bulan untuk melihat total capaian, grafik views per minggu, dan daftar konten terbaik.',
    icon: TrendingUp,
  },
  {
    title: 'Data Terpisah per Akun',
    description:
      'Setiap akun menyimpan data konten, jadwal, dan monitoring secara terpisah di peramban tanpa memerlukan server atau API eksternal.',
    icon: Database,
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Rencanakan',
    description:
      'Simpan ide dan caption di Content Management, lalu tetapkan tanggal dan jam tayang di Content Calendar.',
    ringColor: 'border-[#b7c6c2]',
  },
  {
    num: '02',
    title: 'Posting',
    description:
      'Pantau jadwal terdekat langsung dari Dashboard Overview dan ubah status konten menjadi Published setelah terbit.',
    ringColor: 'border-[#ffe17c]',
  },
  {
    num: '03',
    title: 'Evaluasi',
    description:
      'Catat views, likes, komentar, dan share di Social Media Monitoring untuk membaca grafik dan konten terbaik di Laporan.',
    ringColor: 'border-[#ffffff]',
  },
];

const PERSONAS = [
  {
    badge: 'Tim Operasional',
    title: 'Social Media Officer',
    description:
      'Menjaga ritme jadwal unggah harian agar tidak ada materi kampanye yang terlewat di Instagram, TikTok, maupun YouTube.',
    cardClass: 'bg-[#b7c6c2] text-black border-2 border-black nb-shadow-sm',
    icon: UserCheck,
  },
  {
    badge: 'Kreator Independen',
    title: 'Content Creator',
    description:
      'Mengumpulkan seluruh ide, draf caption, dan evaluasi konten dengan views tertinggi tanpa tercecer di catatan HP.',
    cardClass: 'bg-[#ffe17c] text-black border-2 border-black nb-shadow-lg',
    icon: Sparkles,
  },
  {
    badge: 'Instansi & UMKM',
    title: 'Admin, Tim Humas & UMKM',
    description:
      'Cocok untuk Admin Media Sosial, Tim Humas dan Komunikasi Digital, serta Tim Media Sosial Organisasi atau UMKM.',
    cardClass: 'bg-[#272727] text-white border-2 border-black nb-shadow-sm',
    icon: Building2,
  },
];

const WHY_CARDS = [
  {
    label: 'Pengganti Excel',
    title: 'Tidak perlu lagi membuka banyak sheet',
    body: 'Jadwal unggahan, daftar ide, dan rekap angka performa terhubung langsung tanpa rumus manual yang rawan terhapus.',
    icon: FileSpreadsheet,
  },
  {
    label: 'Pengganti Grup Chat',
    title: 'Caption dan status tidak tenggelam',
    body: 'Semua draf caption dan progres produksi dari To Do hingga Published tersimpan terstruktur dan mudah dicari ulang.',
    icon: MessageSquareText,
  },
  {
    label: 'Pengganti Catatan Terpisah',
    title: 'Satu alur dari rencana sampai laporan',
    body: 'Setelah konten terbit, hasil views, likes, komentar, dan share langsung bisa dicatat dan dibandingkan dalam satu aplikasi.',
    icon: NotebookPen,
  },
];

const MARQUEE_ITEMS = [
  'INSTAGRAM',
  'TIKTOK',
  'YOUTUBE',
  'DASHBOARD OVERVIEW',
  'CONTENT CALENDAR',
  'CONTENT MANAGEMENT',
  'SOCIAL MEDIA MONITORING',
  'PERFORMANCE REPORT',
];

export function LandingPage({
  onGoRegister,
  onGoLogin,
  isAuthenticated,
  onGoDashboard,
}: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#000000] overflow-x-hidden">
      {/* Fixed/Sticky Neo-Brutalist Navigation */}
      <header className="sticky top-0 z-40 h-16 sm:h-20 bg-[#ffe17c] border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          {/* Left: 10x10 black square with #ffe17c bolt + wordmark */}
          <a
            href="#/"
            className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-extrabold tracking-tight text-black whitespace-nowrap shrink-0 font-display"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 bg-black rounded-lg flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-[#ffe17c] fill-[#ffe17c]" />
            </span>
            <span>Kontenly</span>
          </a>

          {/* Center: Horizontal Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-bold text-black"
          >
            <a href="#masalah" className="hover:underline underline-offset-4 whitespace-nowrap">
              Masalah
            </a>
            <a href="#fitur" className="hover:underline underline-offset-4 whitespace-nowrap">
              Fitur
            </a>
            <a href="#cara-kerja" className="hover:underline underline-offset-4 whitespace-nowrap">
              Cara Kerja
            </a>
            <a href="#untuk-siapa" className="hover:underline underline-offset-4 whitespace-nowrap">
              Untuk Siapa
            </a>
            {!isAuthenticated && (
              <button
                type="button"
                onClick={onGoLogin}
                className="hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                Masuk
              </button>
            )}
          </nav>

          {/* Right: Push Button CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={onGoDashboard}
                className="nb-push min-h-[44px] px-4 sm:px-5 bg-black text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
              >
                Dashboard
              </button>
            ) : (
              <button
                type="button"
                onClick={onGoRegister}
                className="hidden sm:inline-flex items-center justify-center nb-push min-h-[44px] px-5 bg-black text-white text-sm font-bold whitespace-nowrap cursor-pointer"
              >
                Mulai Sekarang
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="md:hidden nb-push min-h-[44px] min-w-[44px] bg-white text-black flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#ffe17c] border-b-2 border-black px-4 py-4 space-y-2">
            <a
              href="#masalah"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl border-2 border-black bg-white font-bold text-sm"
            >
              Masalah &amp; Solusi
            </a>
            <a
              href="#fitur"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl border-2 border-black bg-white font-bold text-sm"
            >
              5 Fitur Utama
            </a>
            <a
              href="#cara-kerja"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl border-2 border-black bg-white font-bold text-sm"
            >
              Cara Kerja
            </a>
            <a
              href="#untuk-siapa"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl border-2 border-black bg-white font-bold text-sm"
            >
              Untuk Siapa
            </a>
            <div className="pt-2 grid grid-cols-2 gap-2.5">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onGoDashboard();
                  }}
                  className="col-span-2 nb-push min-h-[46px] bg-black text-white text-sm font-bold"
                >
                  Buka Dashboard
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onGoRegister();
                    }}
                    className="nb-push min-h-[46px] bg-black text-white text-sm font-bold"
                  >
                    Mulai Sekarang
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onGoLogin();
                    }}
                    className="nb-push min-h-[46px] bg-white text-black text-sm font-bold"
                  >
                    Masuk
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="bg-[#ffe17c] bg-radial-dots py-12 sm:py-16 lg:py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white border-2 border-black rounded-full px-4 py-1.5 text-xs font-bold text-black nb-shadow-sm">
                <span>Kontenly · Smart Planning, Better Posting</span>
              </div>

              <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tighter leading-[0.98] text-black">
                Kelola konten media sosial lebih{' '}
                <span className="text-stroke-black inline-block">teratur.</span>
              </h1>

              <p className="text-base sm:text-lg font-medium text-[#171e19] leading-relaxed max-w-xl">
                Satu aplikasi mobile-first untuk merencanakan jadwal unggah, menyimpan ide dan
                caption, melacak status konten, serta mencatat dan mengevaluasi performa—pengganti
                Excel, grup WhatsApp, dan catatan terpisah.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={onGoDashboard}
                    className="nb-push-lg min-h-[52px] px-7 bg-black text-white text-sm sm:text-base font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Buka Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={onGoRegister}
                      className="nb-push-lg min-h-[52px] px-7 bg-black text-white text-sm sm:text-base font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Mulai Sekarang</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onGoLogin}
                      className="nb-push min-h-[52px] px-7 bg-white text-black text-sm sm:text-base font-bold cursor-pointer"
                    >
                      Masuk
                    </button>
                  </>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-[#171e19]">
                <span>Instagram · TikTok · YouTube</span>
                <span aria-hidden="true">/</span>
                <span>Tampilan seperti aplikasi HP</span>
                <span aria-hidden="true">/</span>
                <span>Simpan lokal di peramban</span>
              </div>
            </div>

            {/* Right Column: Neo-Brutalist Browser/Phone Mockup Dashboard */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div
                aria-label="Mockup tampilan aplikasi mobile Kontenly"
                className="w-full max-w-[400px] bg-white border-2 border-black rounded-2xl nb-shadow-xl overflow-hidden"
              >
                {/* Black Mockup Header Bar with 3 circles */}
                <div className="bg-black px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="text-[11px] font-bold text-[#ffe17c] tracking-wide">
                    Kontenly · Mobile App
                  </span>
                </div>

                {/* Mockup Inner Dashboard */}
                <div className="p-4 bg-[#ffffff] space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-zinc-600">Ringkasan Workspace</p>
                      <p className="font-display text-lg font-extrabold text-black">
                        Dashboard Overview
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#ffe17c] border-2 border-black text-[11px] font-bold text-black">
                      7 Hari
                    </span>
                  </div>

                  {/* Internal Sage & Charcoal Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-[#b7c6c2] border-2 border-black p-3">
                      <p className="text-[11px] font-bold text-black">Total Konten</p>
                      <p className="font-display text-2xl font-extrabold text-black tabular-nums">
                        12
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#171e19] border-2 border-black p-3 text-white">
                      <p className="text-[11px] font-bold text-[#b7c6c2]">Terpublikasi</p>
                      <p className="font-display text-2xl font-extrabold text-[#ffe17c] tabular-nums">
                        6
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#ffe17c] border-2 border-black p-3">
                      <p className="text-[11px] font-bold text-black">In Progress</p>
                      <p className="font-display text-2xl font-extrabold text-black tabular-nums">
                        4
                      </p>
                    </div>
                    <div className="rounded-xl bg-white border-2 border-black p-3">
                      <p className="text-[11px] font-bold text-black">To Do</p>
                      <p className="font-display text-2xl font-extrabold text-black tabular-nums">
                        2
                      </p>
                    </div>
                  </div>

                  {/* Mini Upcoming Schedule */}
                  <div className="rounded-xl bg-white border-2 border-black p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-black">Jadwal Terdekat</span>
                      <span className="text-[11px] font-bold text-black underline">Kalender</span>
                    </div>
                    <div className="rounded-lg bg-[#b7c6c2]/45 border-2 border-black p-2.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-black truncate">
                          Carousel Tips Produktivitas Tim
                        </p>
                        <p className="text-[11px] font-medium text-[#171e19]">
                          Hari ini · 19:00 WIB
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-[#ffe17c] border-2 border-black text-[10px] font-bold shrink-0">
                        Instagram
                      </span>
                    </div>
                  </div>

                  {/* Mini Bottom Tab Bar Preview */}
                  <div className="grid grid-cols-5 gap-1 pt-2 border-t-2 border-black text-center text-[10px] font-bold">
                    <div className="py-1.5 rounded-lg bg-[#ffe17c] border-2 border-black text-black">
                      Dashboard
                    </div>
                    <div className="py-1.5 text-zinc-700">Kalender</div>
                    <div className="py-1.5 text-zinc-700">Konten</div>
                    <div className="py-1.5 text-zinc-700">Monitor</div>
                    <div className="py-1.5 text-zinc-700">Laporan</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof / Workflow Marquee */}
        <section
          aria-label="Kanal dan fitur yang didukung"
          className="bg-[#171e19] border-y-2 border-black py-4 overflow-hidden"
        >
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#b7c6c2]/60"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Problem vs Solution */}
        <section id="masalah" className="bg-white py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                Masalah &amp; Solusi
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tighter text-black">
                Berhenti mengelola konten dari catatan yang terpisah.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Card A: Problem */}
              <div className="rounded-3xl bg-[#f4f4f5] border-2 border-dashed border-zinc-400 p-6 sm:p-8 space-y-5 opacity-90">
                <div className="inline-block px-3 py-1 rounded-lg bg-white border-2 border-zinc-400 text-xs font-bold text-zinc-700">
                  Tanpa Kontenly
                </div>
                <h3 className="font-display text-2xl font-extrabold text-black">
                  Masalah yang sering dihadapi
                </h3>
                <ul className="space-y-3.5">
                  {PROBLEMS.map((prob) => (
                    <li key={prob} className="flex items-start gap-3 text-sm sm:text-base font-medium text-zinc-800">
                      <span className="w-7 h-7 rounded-lg bg-white border-2 border-zinc-500 text-black flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-4 h-4" />
                      </span>
                      <span>{prob}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card B: Solution */}
              <div className="rounded-3xl bg-[#ffe17c] border-2 border-black nb-shadow-lg p-6 sm:p-8 space-y-5">
                <div className="inline-block px-3 py-1 rounded-lg bg-black text-xs font-bold text-[#ffe17c]">
                  Dengan Kontenly
                </div>
                <h3 className="font-display text-2xl font-extrabold text-black">
                  Alur kerja rapi dalam satu aplikasi
                </h3>
                <ul className="space-y-3.5">
                  {SOLUTIONS.map((sol) => (
                    <li key={sol} className="flex items-start gap-3 text-sm sm:text-base font-bold text-black">
                      <span className="w-7 h-7 rounded-lg bg-black text-[#ffe17c] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-4 h-4" />
                      </span>
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="fitur" className="bg-[#ffe17c] bg-radial-dots border-y-2 border-black py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-black">
                5 Fitur Utama
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tighter text-black">
                Lengkap untuk operasional konten harian di ponsel Anda.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <article
                    key={feat.title}
                    className="group rounded-2xl bg-white border-2 border-black nb-shadow-sm p-6 space-y-4"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#b7c6c2] group-hover:bg-[#ffe17c] border-2 border-black flex items-center justify-center transition-colors">
                      <Icon className="w-7 h-7 text-black" />
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-black tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="text-sm font-medium text-[#171e19] leading-relaxed">
                      {feat.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works (Dark Charcoal #171e19) */}
        <section id="cara-kerja" className="bg-[#171e19] text-white py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#ffe17c]">
                Cara Kerja 3 Langkah
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tighter text-white">
                Dari ide mentah hingga laporan performa.
              </h2>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Horizontal connector line on desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-[#272727]"
              />

              {STEPS.map((step) => (
                <div key={step.num} className="relative flex flex-col items-start md:items-center md:text-center space-y-4">
                  <div
                    className={`relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#171e19] border-4 ${step.ringColor} flex items-center justify-center font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums`}
                  >
                    {step.num}
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm font-medium text-[#b7c6c2] leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Case Personas */}
        <section id="untuk-siapa" className="bg-white py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                Untuk Siapa
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tighter text-black">
                Cocok untuk individu maupun tim media sosial.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PERSONAS.map((persona) => {
                const Icon = persona.icon;
                return (
                  <article
                    key={persona.title}
                    className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 ${persona.cardClass}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-white border-2 border-black text-xs font-bold text-black">
                        {persona.badge}
                      </span>
                      <Icon className="w-6 h-6 shrink-0" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-extrabold tracking-tight">
                        {persona.title}
                      </h3>
                      <p className="text-sm font-medium leading-relaxed opacity-90">
                        {persona.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border-2 border-black bg-[#ffffff] p-4 flex items-center gap-3 nb-shadow-sm">
                <Briefcase className="w-5 h-5 shrink-0" />
                <span className="text-sm font-bold">
                  Admin Media Sosial · Kelola jadwal &amp; caption lintas platform
                </span>
              </div>
              <div className="rounded-xl border-2 border-black bg-[#ffffff] p-4 flex items-center gap-3 nb-shadow-sm">
                <Megaphone className="w-5 h-5 shrink-0" />
                <span className="text-sm font-bold">
                  Tim Humas, Organisasi &amp; UMKM · Dokumentasi performa lebih rapi
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Kenapa Kontenly? (Asymmetric Rounded Cards on Sage #b7c6c2) */}
        <section className="bg-[#b7c6c2] border-y-2 border-black py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-black">
                Kenapa Kontenly?
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tighter text-black">
                Dibuat sebagai pengganti cara kerja lama yang menyita waktu.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHY_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.label}
                    className="bg-white border-2 border-black nb-shadow-sm p-6 sm:p-7 rounded-tr-3xl rounded-bl-3xl rounded-tl-[2px] rounded-br-[2px] flex flex-col justify-between gap-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-lg bg-[#ffe17c] border-2 border-black text-xs font-bold text-black">
                        {card.label}
                      </span>
                      <Icon className="w-5 h-5 text-black" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-extrabold text-black">
                        {card.title}
                      </h3>
                      <p className="text-sm font-medium text-[#171e19] leading-relaxed">
                        {card.body}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#ffe17c] bg-radial-dots py-16 sm:py-24 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-black leading-[1.05]">
              Siap merencanakan dan mengevaluasi konten dalam satu tempat?
            </h2>
            <p className="text-base sm:text-lg font-medium text-[#171e19] max-w-xl mx-auto">
              Daftar akun gratis sekarang dan gunakan tombol Isi data contoh di Dashboard untuk
              mencoba semua fitur.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={onGoDashboard}
                  className="nb-push-lg min-h-[52px] px-8 bg-black text-white text-base font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Buka Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onGoRegister}
                    className="nb-push-lg min-h-[52px] px-8 bg-black text-white text-base font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Mulai Sekarang</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onGoLogin}
                    className="nb-push min-h-[52px] px-8 bg-white text-black text-base font-bold cursor-pointer"
                  >
                    Masuk
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 4-Column Dark Charcoal Footer */}
      <footer className="bg-[#171e19] text-white border-t-2 border-black py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 text-lg font-extrabold font-display">
              <span className="w-9 h-9 bg-[#ffe17c] border-2 border-black rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-black fill-black" />
              </span>
              <span>Kontenly</span>
            </div>
            <p className="text-xs font-medium text-[#b7c6c2] leading-relaxed">
              Smart Planning, Better Posting. Aplikasi manajemen media sosial yang rapi dan mudah
              digunakan di ponsel.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold text-[#ffe17c]">Navigasi</h3>
            <ul className="space-y-2 text-xs font-medium text-[#b7c6c2]">
              <li>
                <a href="#masalah" className="hover:text-white transition-colors">
                  Masalah &amp; Solusi
                </a>
              </li>
              <li>
                <a href="#fitur" className="hover:text-white transition-colors">
                  5 Fitur Utama
                </a>
              </li>
              <li>
                <a href="#cara-kerja" className="hover:text-white transition-colors">
                  Cara Kerja
                </a>
              </li>
              <li>
                <a href="#untuk-siapa" className="hover:text-white transition-colors">
                  Untuk Siapa
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold text-[#ffe17c]">Fitur Aplikasi</h3>
            <ul className="space-y-2 text-xs font-medium text-[#b7c6c2]">
              <li>Dashboard Overview</li>
              <li>Content Calendar</li>
              <li>Content Management</li>
              <li>Social Media Monitoring &amp; Report</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold text-[#ffe17c]">Akses Cepat</h3>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onGoRegister}
                title="Daftar Akun"
                aria-label="Daftar Akun"
                className="w-10 h-10 rounded-lg bg-[#272727] border-2 border-zinc-500 text-white hover:bg-[#ffe17c] hover:text-black hover:border-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onGoLogin}
                title="Masuk"
                aria-label="Masuk"
                className="w-10 h-10 rounded-lg bg-[#272727] border-2 border-zinc-500 text-white hover:bg-[#ffe17c] hover:text-black hover:border-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
              </button>
              <a
                href="#fitur"
                title="Lihat Fitur"
                aria-label="Lihat Fitur"
                className="w-10 h-10 rounded-lg bg-[#272727] border-2 border-zinc-500 text-white hover:bg-[#ffe17c] hover:text-black hover:border-black flex items-center justify-center transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
