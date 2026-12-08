import { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { LoginView, RegisterView } from './components/AuthViews';
import { CalendarView } from './components/CalendarView';
import { ContentView } from './components/ContentView';
import { DashboardView } from './components/DashboardView';
import { LandingPage } from './components/LandingPage';
import { MonitoringView } from './components/MonitoringView';
import { ReportView } from './components/ReportView';
import { ToastContainer } from './components/Toast';
import {
  createContent,
  createMonitoringRecord,
  createSchedule,
  deleteContent,
  deleteMonitoringRecord,
  deleteSchedule,
  getContents,
  getCurrentUser,
  getMonitoringRecords,
  getSchedules,
  logoutUser,
  seedDemoDataForUser,
  updateContent,
  updateMonitoringRecord,
  updateSchedule,
} from './storage';
import type {
  AppRoute,
  AppTab,
  ContentItem,
  ContentStatus,
  MonitoringRecord,
  Platform,
  ScheduleItem,
  ToastMessage,
  User,
} from './types';

function parseHashToRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  switch (hash) {
    case 'daftar':
      return 'register';
    case 'masuk':
      return 'login';
    case 'dashboard':
      return 'dashboard';
    case 'kalender':
      return 'kalender';
    case 'konten':
      return 'konten';
    case 'monitor':
      return 'monitor';
    case 'laporan':
      return 'laporan';
    default:
      return 'landing';
  }
}

function routeToHash(route: AppRoute): string {
  switch (route) {
    case 'register':
      return '#/daftar';
    case 'login':
      return '#/masuk';
    case 'dashboard':
      return '#/dashboard';
    case 'kalender':
      return '#/kalender';
    case 'konten':
      return '#/konten';
    case 'monitor':
      return '#/monitor';
    case 'laporan':
      return '#/laporan';
    default:
      return '#/';
  }
}

function isAppTab(route: AppRoute): route is AppTab {
  return (
    route === 'dashboard' ||
    route === 'kalender' ||
    route === 'konten' ||
    route === 'monitor' ||
    route === 'laporan'
  );
}

export default function App() {
  const [user, setUser] = useState<User | null>(() => getCurrentUser());
  const [route, setRoute] = useState<AppRoute>(() => {
    const existingUser = getCurrentUser();
    const initialRoute = parseHashToRoute();
    if (existingUser) {
      return isAppTab(initialRoute) ? initialRoute : 'dashboard';
    }
    return isAppTab(initialRoute) ? 'login' : initialRoute;
  });

  const [contents, setContents] = useState<ContentItem[]>(() =>
    user ? getContents(user.id) : []
  );
  const [schedules, setSchedules] = useState<ScheduleItem[]>(() =>
    user ? getSchedules(user.id) : []
  );
  const [monitoring, setMonitoring] = useState<MonitoringRecord[]>(() =>
    user ? getMonitoringRecords(user.id) : []
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback((type: 'success' | 'error' | 'info', text: string) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, type, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const refreshUserData = useCallback((userId: string) => {
    setContents(getContents(userId));
    setSchedules(getSchedules(userId));
    setMonitoring(getMonitoringRecords(userId));
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const targetHash = routeToHash(route);
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashToRoute();
      const currentSession = getCurrentUser();
      if (isAppTab(parsed) && !currentSession) {
        setRoute('login');
      } else {
        setRoute(parsed);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleLoginSuccess = (loggedUser: User) => {
    setUser(loggedUser);
    refreshUserData(loggedUser.id);
    navigate('dashboard');
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setContents([]);
    setSchedules([]);
    setMonitoring([]);
    notify('info', 'Anda telah keluar dari akun.');
    navigate('landing');
  };

  const handleSeedDemoData = () => {
    if (!user) return;
    seedDemoDataForUser(user.id);
    refreshUserData(user.id);
    notify('success', 'Data contoh berhasil ditambahkan ke workspace Anda.');
  };

  const handleCreateContent = (input: {
    title: string;
    caption: string;
    platform: Platform;
    status: ContentStatus;
  }) => {
    if (!user) return;
    createContent(user.id, input);
    refreshUserData(user.id);
  };

  const handleUpdateContent = (
    id: string,
    patch: Partial<Pick<ContentItem, 'title' | 'caption' | 'platform' | 'status'>>
  ) => {
    if (!user) return;
    updateContent(user.id, id, patch);
    refreshUserData(user.id);
  };

  const handleDeleteContent = (id: string) => {
    if (!user) return;
    deleteContent(user.id, id);
    refreshUserData(user.id);
  };

  const handleCreateSchedule = (input: {
    contentId: string;
    date: string;
    time: string;
    platform: Platform;
  }) => {
    if (!user) return;
    createSchedule(user.id, input);
    refreshUserData(user.id);
  };

  const handleUpdateSchedule = (
    id: string,
    patch: { contentId: string; date: string; time: string; platform: Platform }
  ) => {
    if (!user) return;
    updateSchedule(user.id, id, patch);
    refreshUserData(user.id);
  };

  const handleDeleteSchedule = (id: string) => {
    if (!user) return;
    deleteSchedule(user.id, id);
    refreshUserData(user.id);
  };

  const handleCreateMonitoring = (input: {
    contentId: string;
    recordedDate: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
  }) => {
    if (!user) return;
    createMonitoringRecord(user.id, input);
    refreshUserData(user.id);
  };

  const handleUpdateMonitoring = (
    id: string,
    patch: {
      contentId: string;
      recordedDate: string;
      views: number;
      likes: number;
      comments: number;
      shares: number;
    }
  ) => {
    if (!user) return;
    updateMonitoringRecord(user.id, id, patch);
    refreshUserData(user.id);
  };

  const handleDeleteMonitoring = (id: string) => {
    if (!user) return;
    deleteMonitoringRecord(user.id, id);
    refreshUserData(user.id);
  };

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {route === 'landing' && (
        <LandingPage
          onGoRegister={() => navigate('register')}
          onGoLogin={() => navigate('login')}
          isAuthenticated={Boolean(user)}
          onGoDashboard={() => navigate('dashboard')}
        />
      )}

      {route === 'register' && (
        <RegisterView
          onSuccess={() => navigate('login')}
          onGoLogin={() => navigate('login')}
          onBackLanding={() => navigate('landing')}
          onNotify={notify}
        />
      )}

      {route === 'login' && (
        <LoginView
          onSuccess={handleLoginSuccess}
          onGoRegister={() => navigate('register')}
          onBackLanding={() => navigate('landing')}
          onNotify={notify}
        />
      )}

      {isAppTab(route) && user && (
        <AppShell
          user={user}
          activeTab={route}
          onSelectTab={(tab) => navigate(tab)}
          onLogout={handleLogout}
          onBackLanding={() => navigate('landing')}
        >
          {route === 'dashboard' && (
            <DashboardView
              user={user}
              contents={contents}
              schedules={schedules}
              onNavigateTab={(tab) => navigate(tab)}
              onSeedDemoData={handleSeedDemoData}
            />
          )}

          {route === 'kalender' && (
            <CalendarView
              contents={contents}
              schedules={schedules}
              onCreateSchedule={handleCreateSchedule}
              onUpdateSchedule={handleUpdateSchedule}
              onDeleteSchedule={handleDeleteSchedule}
              onNavigateTab={(tab) => navigate(tab)}
              onNotify={notify}
            />
          )}

          {route === 'konten' && (
            <ContentView
              contents={contents}
              onCreateContent={handleCreateContent}
              onUpdateContent={handleUpdateContent}
              onDeleteContent={handleDeleteContent}
              onNotify={notify}
            />
          )}

          {route === 'monitor' && (
            <MonitoringView
              contents={contents}
              records={monitoring}
              onCreateRecord={handleCreateMonitoring}
              onUpdateRecord={handleUpdateMonitoring}
              onDeleteRecord={handleDeleteMonitoring}
              onNavigateTab={(tab) => navigate(tab)}
              onNotify={notify}
            />
          )}

          {route === 'laporan' && (
            <ReportView
              contents={contents}
              records={monitoring}
              onNavigateTab={(tab) => navigate(tab)}
            />
          )}
        </AppShell>
      )}
    </>
  );
}
