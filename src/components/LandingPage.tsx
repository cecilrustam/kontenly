import {
  ArrowRight,
  CalendarDays,
  FolderKanban,
  Github,
  Instagram,
  Mail,
  Menu,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { APP_URL, TEAM_CONTACT, TEAM_MEMBERS } from '../team';
import { PhoneMockup } from './PhoneMockup';

interface LandingPageProps {
  onTryApp: () => void;
}

const PROBLEMS = [
  'Jadwal unggah tidak teratur dan berisiko terlewat.',
  'Ide, caption, dan konsep konten tersebar di Excel, grup WhatsApp, dan catatan pribadi.',
  'Sulit memantau status konten dari rencana sampai terbit.',
  'Data views, likes, komentar, dan share tidak terdokumentasi dengan baik.',
];

const TARGET_USERS = [
  'Social Media Officer',
  'Content Creator',
  'Admin Media Sosial',
  'Tim Humas dan Komunikasi Digital',
  'Tim Media Sosial Organisasi atau UMKM',
];

const FEATURE_CARDS = [
  {
    title: 'Content Calendar',
    description: 'Susun jadwal unggah berdasarkan tanggal, waktu, dan platform.',
    icon: CalendarDays,
  },
  {
    title: 'Content Management',
    description:
      'Simpan ide dan caption, lalu atur status To Do, In Progress, dan Published.',
    icon: FolderKanban,
  },
  {
    title: 'Performance Report',
    description:
      'Catat views, likes, komentar, dan share, lalu lihat perkembangannya dalam grafik.',
    icon: TrendingUp,
  },
];

const WORKFLOW_STEPS = [
  {
    num: '1',
    title: 'Rencanakan',
    description: 'Tulis ide konten dan tentukan jadwal unggahnya.',
    ringColor: 'border-[#b7c6c2]',
  },
  {
    num: '2',
    title: 'Publikasikan',
    description: 'Ikuti jadwal dan ubah status konten sampai Published.',
    ringColor: 'border-[#ffe17c]',
  },
  {
    num: '3',
    title: 'Evaluasi',
    description: 'Input data performa dan lihat laporannya.',
    ringColor: 'border-[#ffffff]',
  },
];

export function LandingPage({ onTryApp }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTryAppClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (APP_URL === '#') {
      e.preventDefault();
      setMobileMenuOpen(false);
      onTryApp();
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#000000] overflow-x-hidden">
      {/* Light Top Navigation */}
      <header className="sticky top-0 z-40 h-16 sm:h-20 bg-[#ffe17c] border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          <a
            href="#/"
            className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-extrabold tracking-tight text-black whitespace-nowrap shrink-0 font-display"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 bg-black rounded-lg flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-[#ffe17c] fill-[#ffe17c]" />
            </span>
            <span>Kontenly</span>
          </a>

          <nav
            aria-label="Navigasi halaman"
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
            <a href="#tim" className="hover:underline underline-offset-4 whitespace-nowrap">
              Tim
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={APP_URL}
              onClick={handleTryAppClick}
              className="hidden sm:inline-flex items-center justify-center nb-push min-h-[44px] px-5 bg-black text-white text-sm font-bold whitespace-nowrap"
            >
              Coba aplikasi
            </a>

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

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#ffe17c] border-b-2 border-black px-4 py-4 space-y-2">
            <a
              href="#masalah"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl border-2 border-black bg-white font-bold text-sm"
            >
              Masalah
            </a>
            <a
              href="#fitur"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl border-2 border-black bg-white font-bold text-sm"
            >
              Fitur
            </a>
            <a
              href="#cara-kerja"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl border-2 border-black bg-white font-bold text-sm"
            >
              Cara Kerja
            </a>
            <a
              href="#tim"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl border-2 border-black bg-white font-bold text-sm"
            >
              Tim
            </a>
            <a
              href={APP_URL}
              onClick={handleTryAppClick}
              className="flex items-center justify-center nb-push min-h-[46px] w-full bg-black text-white text-sm font-bold"
            >
              Coba aplikasi
            </a>
          </div>
        )}
      </header>

      <main>
        {/* 1. Hero */}
        <section className="bg-[#ffe17c] bg-radial-dots py-12 sm:py-16 lg:py-20 px-4 sm:px-6 border-b-2 border-black">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-block bg-white border-2 border-black rounded-full px-4 py-1.5 text-xs font-bold text-black nb-shadow-sm">
                Smart Planning, Better Posting
              </div>

              <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tighter leading-[0.98] text-black">
                Kontenly{' '}
                <span className="text-stroke-black block sm:inline">Teratur.</span>
              </h1>

              <p className="text-base sm:text-xl font-medium text-[#171e19] leading-relaxed max-w-xl">
                Aplikasi untuk merencanakan jadwal unggah, mengelola konten, dan memantau performa
                media sosial dalam satu tempat.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={APP_URL}
                  onClick={handleTryAppClick}
                  className="nb-push-lg min-h-[48px] px-7 bg-black text-white text-sm sm:text-base font-bold inline-flex items-center gap-2"
                >
                  <span>Coba aplikasi</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#fitur"
                  className="nb-push min-h-[48px] px-7 bg-white text-black text-sm sm:text-base font-bold inline-flex items-center"
                >
                  Lihat fitur
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <PhoneMockup title="Dashboard Overview" variant="dashboard" />
            </div>
          </div>
        </section>

        {/* 2. Masalah dan Pengguna */}
        <section id="masalah" className="bg-white py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Masalah */}
            <div className="lg:col-span-7 rounded-3xl bg-[#f4f4f5] border-2 border-dashed border-zinc-500 p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-black">
                Masalah yang kami selesaikan
              </h2>
              <ul className="space-y-3.5">
                {PROBLEMS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base font-medium text-[#171e19]"
                  >
                    <span className="w-7 h-7 rounded-lg bg-white border-2 border-black text-black flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-4 h-4" />
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Untuk siapa */}
            <div className="lg:col-span-5 rounded-3xl bg-[#b7c6c2] border-2 border-black nb-shadow-lg p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
                Untuk siapa
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {TARGET_USERS.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-xl bg-white border-2 border-black text-xs sm:text-sm font-bold text-black nb-shadow-sm"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Tiga Fitur Unggulan */}
        <section
          id="fitur"
          className="bg-[#ffe17c] bg-radial-dots border-y-2 border-black py-14 sm:py-20 px-4 sm:px-6"
        >
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tighter text-black">
                Tiga fitur unggulan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FEATURE_CARDS.map((feat) => {
                const Icon = feat.icon;
                return (
                  <article
                    key={feat.title}
                    className="group rounded-2xl bg-white border-2 border-black nb-shadow-sm p-6 space-y-4"
                  >
                    <div className="w-16 h-16 rounded-xl bg-[#b7c6c2] group-hover:bg-[#ffe17c] border-2 border-black flex items-center justify-center transition-colors">
                      <Icon className="w-7 h-7 text-black" />
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-black tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[#171e19] leading-relaxed">
                      {feat.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <p className="text-sm font-bold text-black">
              Dilengkapi Dashboard Overview dan Social Media Monitoring.
            </p>
          </div>
        </section>

        {/* 4. Cara Kerja */}
        <section id="cara-kerja" className="bg-[#171e19] text-white py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tighter text-white">
                Cara kerja
              </h2>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-[#272727]"
              />

              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="relative flex flex-col items-start md:items-center md:text-center space-y-4"
                >
                  <div
                    className={`relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#171e19] border-4 ${step.ringColor} flex items-center justify-center font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums`}
                  >
                    {step.num}
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-[#b7c6c2] leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Mockup Aplikasi */}
        <section
          id="mockup"
          className="bg-[#b7c6c2] border-y-2 border-black py-14 sm:py-20 px-4 sm:px-6"
        >
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tighter text-black">
                Tampilan aplikasi di layar HP
              </h2>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 md:grid md:grid-cols-3 md:justify-items-center md:overflow-visible md:pb-0">
              <PhoneMockup title="Dashboard Overview" variant="dashboard" />
              <PhoneMockup title="Content Calendar" variant="calendar" />
              <PhoneMockup title="Performance Report" variant="report" />
            </div>
          </div>
        </section>

        {/* 6. Ajakan Bertindak */}
        <section className="bg-[#ffe17c] bg-radial-dots border-b-2 border-black py-16 sm:py-20 px-4 sm:px-6 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tighter text-black">
              Siap merapikan jadwal konten kamu?
            </h2>
            <div className="pt-1">
              <a
                href={APP_URL}
                onClick={handleTryAppClick}
                className="nb-push-lg min-h-[52px] px-8 bg-black text-white text-base font-bold inline-flex items-center gap-2"
              >
                <span>Coba aplikasi</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 7. Profil Tim Pengembang dan Hubungi Kami */}
        <section id="tim" className="bg-white py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-14">
            {/* Tim Pengembang */}
            <div className="space-y-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
                  Tim Pengembang
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#171e19] leading-relaxed">
                  Kontenly dibuat oleh tim kami untuk membantu pengelolaan konten media sosial.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {TEAM_MEMBERS.map((member) => (
                  <article
                    key={member.name}
                    className="rounded-2xl bg-white border-2 border-black nb-shadow-sm p-6 space-y-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-[#ffe17c] border-2 border-black flex items-center justify-center font-display text-lg font-extrabold text-black shrink-0">
                        {member.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg sm:text-xl font-extrabold text-black leading-snug">
                          {member.name}
                        </h3>
                        <p className="text-xs font-bold text-[#171e19]">{member.role}</p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-[#171e19] leading-relaxed">
                      {member.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Hubungi Kami */}
            <div className="space-y-5">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
                  Hubungi Kami
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#171e19]">
                  Punya pertanyaan atau saran? Hubungi tim Kontenly.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <a
                  href={`mailto:${TEAM_CONTACT.email}`}
                  className="min-h-[52px] rounded-xl border-2 border-black bg-[#b7c6c2]/40 px-4 py-3 flex items-center gap-3 font-bold text-sm text-black nb-push"
                >
                  <Mail className="w-5 h-5 shrink-0" />
                  <span className="truncate">{TEAM_CONTACT.email}</span>
                </a>

                <a
                  href={TEAM_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[52px] rounded-xl border-2 border-black bg-[#ffe17c]/60 px-4 py-3 flex items-center gap-3 font-bold text-sm text-black nb-push"
                >
                  <Instagram className="w-5 h-5 shrink-0" />
                  <span className="truncate">{TEAM_CONTACT.instagram}</span>
                </a>

                <a
                  href={TEAM_CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[52px] rounded-xl border-2 border-black bg-white px-4 py-3 flex items-center gap-3 font-bold text-sm text-black nb-push"
                >
                  <Github className="w-5 h-5 shrink-0" />
                  <span className="truncate">{TEAM_CONTACT.github}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Singkat */}
      <footer className="bg-[#171e19] text-white border-t-2 border-black py-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-bold text-[#b7c6c2]">© 2026 Kontenly</p>
        </div>
      </footer>
    </div>
  );
}
