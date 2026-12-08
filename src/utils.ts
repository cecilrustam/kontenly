import type { ContentStatus, Platform } from './types';

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('id-ID').format(value);
}

export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysISO(baseISO: string, offsetDays: number): string {
  const [y, m, d] = baseISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d + offsetDays);
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const SHORT_MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const SHORT_DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function formatDateLongID(dateISO: string): string {
  if (!dateISO || !dateISO.includes('-')) return dateISO;
  const [y, m, d] = dateISO.split('-').map(Number);
  return `${d} ${MONTH_NAMES[m - 1] ?? ''} ${y}`;
}

export function formatDateShortID(dateISO: string): string {
  if (!dateISO || !dateISO.includes('-')) return dateISO;
  const [, m, d] = dateISO.split('-').map(Number);
  return `${d} ${SHORT_MONTH_NAMES[m - 1] ?? ''}`;
}

export function getMonthYearLabel(year: number, monthIndex: number): string {
  return `${MONTH_NAMES[monthIndex] ?? ''} ${year}`;
}

export function getShortDayLabel(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return SHORT_DAY_NAMES[dt.getDay()] ?? '';
}

export function getStatusChipClasses(status: ContentStatus): string {
  switch (status) {
    case 'To Do':
      return 'bg-white text-[#000000] border-2 border-[#000000]';
    case 'In Progress':
      return 'bg-[#ffe17c] text-[#000000] border-2 border-[#000000]';
    case 'Published':
      return 'bg-[#b7c6c2] text-[#000000] border-2 border-[#000000]';
  }
}

export function getPlatformBadgeClasses(platform: Platform): string {
  switch (platform) {
    case 'Instagram':
      return 'bg-[#ffe17c] text-[#000000] border-2 border-[#000000]';
    case 'TikTok':
      return 'bg-[#171e19] text-[#ffffff] border-2 border-[#000000]';
    case 'YouTube':
      return 'bg-[#b7c6c2] text-[#000000] border-2 border-[#000000]';
  }
}
