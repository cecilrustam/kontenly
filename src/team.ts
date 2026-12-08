export const APP_URL = '#';

export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  description: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: 'PA',
    name: 'Pricilla Andita Nesya',
    role: 'Project Manager',
    description: 'Mengatur jadwal kerja dan memastikan semua fitur selesai tepat waktu.',
  },
  {
    initials: 'SA',
    name: 'Sahla Aulia',
    role: 'UI/UX Designer',
    description: 'Merancang alur aplikasi dan tampilan layar.',
  },
  {
    initials: 'RF',
    name: 'Raisa Fahira',
    role: 'Front-end Developer',
    description: 'Membangun halaman dan komponen antarmuka.',
  },
  {
    initials: 'GD',
    name: 'Gadis Dwin Islami',
    role: 'Front-end Developer',
    description: 'Mengembangkan fitur kalender, konten, dan grafik laporan.',
  },
  {
    initials: 'AA',
    name: 'Aisya Aulia Hermawan',
    role: 'Content Writer',
    description: 'Menyusun teks landing page, caption contoh, dan panduan penggunaan.',
  },
  {
    initials: 'MQ',
    name: 'Moza Qorisu',
    role: 'QA & Documentation',
    description: 'Menguji aplikasi dan menyusun dokumentasi proyek.',
  },
];

export const TEAM_CONTACT = {
  email: 'kontenly.team@gmail.com',
  instagram: '@kontenly.app',
  instagramUrl: 'https://instagram.com/kontenly.app',
  github: 'https://github.com/kontenly-team/kontenly',
};
