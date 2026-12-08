import {
  Activity,
  BarChart3,
  CalendarDays,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Zap,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { AppTab, User } from '../types';

interface AppShellProps {
  user: User;
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onLogout: () => void;
  onBackLanding: () => void;
  children: ReactNode;
}

const TAB_ITEMS: { id: AppTab; label: string; title: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', title: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'kalender', label: 'Kalender', title: 'Content Calendar', icon: CalendarDays },
  { id: 'konten', label: 'Konten', title: 'Content Management', icon: FolderKanban },
  { id: 'monitor', label: 'Monitor', title: 'Social Media Monitoring', icon: Activity },
  { id: 'laporan', label: 'Laporan', title: 'Performance Report', icon: BarChart3 },
];

export function AppShell({
  user,
  activeTab,
  onSelectTab,
  onLogout,
  onBackLanding,
  children,
}: AppShellProps) {
  const currentTabMeta = TAB_ITEMS.find((t) => t.id === activeTab) ?? TAB_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#ffe17c] bg-radial-dots flex justify-center sm:py-6 sm:px-4">
      <div className="w-full sm:max-w-[420px] min-h-screen sm:min-h-[820px] sm:max-h-[900px] bg-white sm:rounded-2xl sm:border-2 sm:border-black sm:nb-shadow-xl flex flex-col overflow-hidden">
        {/* Sticky Mobile Top App Bar */}
        <header className="sticky top-0 z-30 h-16 px-4 bg-[#ffe17c] border-b-2 border-black flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={onBackLanding}
            title="Lihat Halaman Utama"
            className="min-h-[44px] flex items-center gap-2.5 text-left cursor-pointer group min-w-0"
          >
            <span className="w-9 h-9 rounded-lg bg-black flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 text-[#ffe17c] fill-[#ffe17c]" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-extrabold text-black leading-tight truncate group-hover:underline">
                {currentTabMeta.title}
              </p>
              <p className="text-[11px] font-bold text-[#171e19] leading-tight truncate">
                {user.fullName}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[40px] px-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black nb-push inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </header>

        {/* Scrollable Content Viewport */}
        <main className="flex-1 overflow-y-auto px-4 py-4 pb-24 space-y-4 bg-[#ffffff]">
          {children}
        </main>

        {/* Fixed Bottom Tab Navigation (5 tabs) */}
        <nav
          aria-label="Navigasi aplikasi"
          className="sticky bottom-0 z-30 bg-[#171e19] border-t-2 border-black grid grid-cols-5 px-1.5 py-1.5 gap-1 shrink-0"
        >
          {TAB_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[50px] flex flex-col items-center justify-center gap-0.5 rounded-xl border-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#ffe17c] text-black border-black font-extrabold'
                    : 'bg-transparent text-[#b7c6c2] border-transparent hover:text-white'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
