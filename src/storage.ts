import type {
  ContentItem,
  ContentStatus,
  MonitoringRecord,
  Platform,
  ScheduleItem,
  User,
} from './types';
import { addDaysISO, getTodayISO } from './utils';

const KEYS = {
  USERS: 'kontenly_users_v1',
  SESSION: 'kontenly_session_v1',
  CONTENTS: 'kontenly_contents_v1',
  SCHEDULES: 'kontenly_schedules_v1',
  MONITORING: 'kontenly_monitoring_v1',
} as const;

function readList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, items: T[]): void {
  window.localStorage.setItem(key, JSON.stringify(items));
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

// --- Auth & Session ---

export function getCurrentUser(): User | null {
  try {
    const userId = window.localStorage.getItem(KEYS.SESSION);
    if (!userId) return null;
    const users = readList<User>(KEYS.USERS);
    return users.find((u) => u.id === userId) ?? null;
  } catch {
    return null;
  }
}

export function registerUser(input: {
  fullName: string;
  email: string;
  password: string;
}): { ok: true; user: User } | { ok: false; error: string } {
  const emailNorm = input.email.trim().toLowerCase();
  const fullNameClean = input.fullName.trim();
  const users = readList<User>(KEYS.USERS);

  const exists = users.some((u) => u.email.toLowerCase() === emailNorm);
  if (exists) {
    return { ok: false, error: 'Email sudah terdaftar. Silakan masuk dengan akun Anda.' };
  }

  const newUser: User = {
    id: generateId('usr'),
    fullName: fullNameClean,
    email: emailNorm,
    password: input.password,
    createdAt: new Date().toISOString(),
  };

  writeList(KEYS.USERS, [...users, newUser]);
  return { ok: true, user: newUser };
}

export function loginUser(input: {
  email: string;
  password: string;
}): { ok: true; user: User } | { ok: false; error: string } {
  const emailNorm = input.email.trim().toLowerCase();
  const users = readList<User>(KEYS.USERS);
  const found = users.find((u) => u.email.toLowerCase() === emailNorm);

  if (!found || found.password !== input.password) {
    return {
      ok: false,
      error: 'Email atau kata sandi tidak sesuai. Periksa kembali data Anda.',
    };
  }

  window.localStorage.setItem(KEYS.SESSION, found.id);
  return { ok: true, user: found };
}

export function logoutUser(): void {
  window.localStorage.removeItem(KEYS.SESSION);
}

// --- Content CRUD (scoped per userId) ---

export function getContents(userId: string): ContentItem[] {
  return readList<ContentItem>(KEYS.CONTENTS)
    .filter((item) => item.userId === userId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function createContent(
  userId: string,
  input: {
    title: string;
    caption: string;
    platform: Platform;
    status: ContentStatus;
  }
): ContentItem {
  const all = readList<ContentItem>(KEYS.CONTENTS);
  const now = new Date().toISOString();
  const item: ContentItem = {
    id: generateId('cnt'),
    userId,
    title: input.title.trim(),
    caption: input.caption.trim(),
    platform: input.platform,
    status: input.status,
    createdAt: now,
    updatedAt: now,
  };
  writeList(KEYS.CONTENTS, [item, ...all]);
  return item;
}

export function updateContent(
  userId: string,
  id: string,
  patch: Partial<Pick<ContentItem, 'title' | 'caption' | 'platform' | 'status'>>
): ContentItem | null {
  const all = readList<ContentItem>(KEYS.CONTENTS);
  let updated: ContentItem | null = null;
  const next = all.map((item) => {
    if (item.id === id && item.userId === userId) {
      updated = {
        ...item,
        ...patch,
        title: patch.title !== undefined ? patch.title.trim() : item.title,
        caption: patch.caption !== undefined ? patch.caption.trim() : item.caption,
        updatedAt: new Date().toISOString(),
      };
      return updated;
    }
    return item;
  });
  writeList(KEYS.CONTENTS, next);
  return updated;
}

export function deleteContent(userId: string, id: string): void {
  const allContents = readList<ContentItem>(KEYS.CONTENTS).filter(
    (item) => !(item.id === id && item.userId === userId)
  );
  writeList(KEYS.CONTENTS, allContents);

  // Cascade delete related schedules and monitoring records for data consistency
  const allSchedules = readList<ScheduleItem>(KEYS.SCHEDULES).filter(
    (item) => !(item.contentId === id && item.userId === userId)
  );
  writeList(KEYS.SCHEDULES, allSchedules);

  const allMonitoring = readList<MonitoringRecord>(KEYS.MONITORING).filter(
    (item) => !(item.contentId === id && item.userId === userId)
  );
  writeList(KEYS.MONITORING, allMonitoring);
}

// --- Schedule CRUD (scoped per userId) ---

export function getSchedules(userId: string): ScheduleItem[] {
  return readList<ScheduleItem>(KEYS.SCHEDULES)
    .filter((item) => item.userId === userId)
    .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
}

export function createSchedule(
  userId: string,
  input: {
    contentId: string;
    date: string;
    time: string;
    platform: Platform;
  }
): ScheduleItem {
  const all = readList<ScheduleItem>(KEYS.SCHEDULES);
  const now = new Date().toISOString();
  const item: ScheduleItem = {
    id: generateId('sch'),
    userId,
    contentId: input.contentId,
    date: input.date,
    time: input.time,
    platform: input.platform,
    createdAt: now,
    updatedAt: now,
  };
  writeList(KEYS.SCHEDULES, [...all, item]);
  return item;
}

export function updateSchedule(
  userId: string,
  id: string,
  patch: Partial<Pick<ScheduleItem, 'contentId' | 'date' | 'time' | 'platform'>>
): ScheduleItem | null {
  const all = readList<ScheduleItem>(KEYS.SCHEDULES);
  let updated: ScheduleItem | null = null;
  const next = all.map((item) => {
    if (item.id === id && item.userId === userId) {
      updated = {
        ...item,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      return updated;
    }
    return item;
  });
  writeList(KEYS.SCHEDULES, next);
  return updated;
}

export function deleteSchedule(userId: string, id: string): void {
  const all = readList<ScheduleItem>(KEYS.SCHEDULES).filter(
    (item) => !(item.id === id && item.userId === userId)
  );
  writeList(KEYS.SCHEDULES, all);
}

// --- Monitoring CRUD (scoped per userId) ---

export function getMonitoringRecords(userId: string): MonitoringRecord[] {
  return readList<MonitoringRecord>(KEYS.MONITORING)
    .filter((item) => item.userId === userId)
    .sort((a, b) => b.recordedDate.localeCompare(a.recordedDate));
}

export function createMonitoringRecord(
  userId: string,
  input: {
    contentId: string;
    recordedDate: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
  }
): MonitoringRecord {
  const all = readList<MonitoringRecord>(KEYS.MONITORING);
  const now = new Date().toISOString();
  const item: MonitoringRecord = {
    id: generateId('mon'),
    userId,
    contentId: input.contentId,
    recordedDate: input.recordedDate,
    views: Math.max(0, Math.floor(input.views)),
    likes: Math.max(0, Math.floor(input.likes)),
    comments: Math.max(0, Math.floor(input.comments)),
    shares: Math.max(0, Math.floor(input.shares)),
    createdAt: now,
    updatedAt: now,
  };
  writeList(KEYS.MONITORING, [item, ...all]);
  return item;
}

export function updateMonitoringRecord(
  userId: string,
  id: string,
  patch: Partial<
    Pick<MonitoringRecord, 'contentId' | 'recordedDate' | 'views' | 'likes' | 'comments' | 'shares'>
  >
): MonitoringRecord | null {
  const all = readList<MonitoringRecord>(KEYS.MONITORING);
  let updated: MonitoringRecord | null = null;
  const next = all.map((item) => {
    if (item.id === id && item.userId === userId) {
      updated = {
        ...item,
        ...patch,
        views: patch.views !== undefined ? Math.max(0, Math.floor(patch.views)) : item.views,
        likes: patch.likes !== undefined ? Math.max(0, Math.floor(patch.likes)) : item.likes,
        comments:
          patch.comments !== undefined ? Math.max(0, Math.floor(patch.comments)) : item.comments,
        shares: patch.shares !== undefined ? Math.max(0, Math.floor(patch.shares)) : item.shares,
        updatedAt: new Date().toISOString(),
      };
      return updated;
    }
    return item;
  });
  writeList(KEYS.MONITORING, next);
  return updated;
}

export function deleteMonitoringRecord(userId: string, id: string): void {
  const all = readList<MonitoringRecord>(KEYS.MONITORING).filter(
    (item) => !(item.id === id && item.userId === userId)
  );
  writeList(KEYS.MONITORING, all);
}

// --- Seed Demo Data Helper ---

export function seedDemoDataForUser(userId: string): void {
  const today = getTodayISO();
  const now = new Date().toISOString();

  const existingContents = getContents(userId);
  if (existingContents.length > 0) {
    return;
  }

  const demoContents: ContentItem[] = [
    {
      id: generateId('cnt'),
      userId,
      title: 'Carousel Tips Produktivitas Tim Konten',
      caption:
        'Cara menyusun bank ide mingguan agar tim tidak kehabisan bahan unggahan saat jadwal padat. Simpan postingan ini untuk referensi rapat redaksi.',
      platform: 'Instagram',
      status: 'Published',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('cnt'),
      userId,
      title: 'Behind The Scenes Produksi Video Kampanye',
      caption:
        'Intip proses persiapan lighting dan pengambilan gambar singkat untuk seri edukasi bulan ini bersama tim kreatif.',
      platform: 'TikTok',
      status: 'Published',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('cnt'),
      userId,
      title: 'Tutorial Singkat Audit Performa Bulanan',
      caption:
        'Langkah praktis membaca metrik views, likes, komentar, dan share untuk menentukan topik konten bulan depan.',
      platform: 'YouTube',
      status: 'Published',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('cnt'),
      userId,
      title: 'Reels Rangkuman Kegiatan Komunitas',
      caption:
        'Sorotan momen diskusi interaktif bersama peserta dan tanya jawab seputar strategi komunikasi digital.',
      platform: 'Instagram',
      status: 'In Progress',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('cnt'),
      userId,
      title: 'Video Pendek Q&A Pertanyaan Pengikut',
      caption:
        'Menjawab tiga pertanyaan paling sering muncul dari kolom komentar minggu lalu dengan penjelasan ringkas.',
      platform: 'TikTok',
      status: 'In Progress',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('cnt'),
      userId,
      title: 'Infografis Kalender Hari Penting Bulan Ini',
      caption:
        'Daftar tanggal momentum penting agar pengumuman dan materi kampanye dapat disiapkan lebih awal.',
      platform: 'Instagram',
      status: 'To Do',
      createdAt: now,
      updatedAt: now,
    },
  ];

  const allContents = readList<ContentItem>(KEYS.CONTENTS);
  writeList(KEYS.CONTENTS, [...demoContents, ...allContents]);

  const demoSchedules: ScheduleItem[] = [
    {
      id: generateId('sch'),
      userId,
      contentId: demoContents[0].id,
      date: addDaysISO(today, -3),
      time: '10:00',
      platform: 'Instagram',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('sch'),
      userId,
      contentId: demoContents[1].id,
      date: addDaysISO(today, -1),
      time: '18:30',
      platform: 'TikTok',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('sch'),
      userId,
      contentId: demoContents[3].id,
      date: today,
      time: '19:00',
      platform: 'Instagram',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('sch'),
      userId,
      contentId: demoContents[4].id,
      date: addDaysISO(today, 1),
      time: '12:00',
      platform: 'TikTok',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('sch'),
      userId,
      contentId: demoContents[5].id,
      date: addDaysISO(today, 2),
      time: '09:30',
      platform: 'Instagram',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('sch'),
      userId,
      contentId: demoContents[2].id,
      date: addDaysISO(today, 3),
      time: '16:00',
      platform: 'YouTube',
      createdAt: now,
      updatedAt: now,
    },
  ];

  const allSchedules = readList<ScheduleItem>(KEYS.SCHEDULES);
  writeList(KEYS.SCHEDULES, [...allSchedules, ...demoSchedules]);

  const demoMonitoring: MonitoringRecord[] = [
    {
      id: generateId('mon'),
      userId,
      contentId: demoContents[0].id,
      recordedDate: addDaysISO(today, -2),
      views: 4820,
      likes: 412,
      comments: 38,
      shares: 64,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('mon'),
      userId,
      contentId: demoContents[1].id,
      recordedDate: addDaysISO(today, -1),
      views: 9340,
      likes: 875,
      comments: 67,
      shares: 129,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('mon'),
      userId,
      contentId: demoContents[2].id,
      recordedDate: addDaysISO(today, -9),
      views: 3150,
      likes: 245,
      comments: 29,
      shares: 41,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId('mon'),
      userId,
      contentId: demoContents[0].id,
      recordedDate: addDaysISO(today, -16),
      views: 2680,
      likes: 198,
      comments: 19,
      shares: 32,
      createdAt: now,
      updatedAt: now,
    },
  ];

  const allMonitoring = readList<MonitoringRecord>(KEYS.MONITORING);
  writeList(KEYS.MONITORING, [...demoMonitoring, ...allMonitoring]);
}
