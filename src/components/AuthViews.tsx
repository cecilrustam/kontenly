import { ArrowLeft, Eye, EyeOff, Lock, Mail, User as UserIcon, Zap } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { loginUser, registerUser } from '../storage';
import type { User } from '../types';

interface AuthShellProps {
  title: string;
  subtitle: string;
  onBackLanding: () => void;
  children: React.ReactNode;
}

function MobileAuthFrame({ title, subtitle, onBackLanding, children }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[#ffe17c] bg-radial-dots flex flex-col items-center justify-center sm:py-8 sm:px-4">
      <div className="w-full sm:max-w-[420px] min-h-screen sm:min-h-[760px] bg-white sm:rounded-2xl sm:border-2 sm:border-black sm:nb-shadow-xl flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="px-4 h-16 bg-[#ffe17c] border-b-2 border-black flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={onBackLanding}
            className="min-h-[44px] px-3 rounded-xl bg-white border-2 border-black nb-push inline-flex items-center gap-1.5 text-xs font-bold text-black cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Beranda</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#ffe17c] fill-[#ffe17c]" />
            </span>
            <span className="font-display text-base font-extrabold text-black">Kontenly</span>
          </div>

          <div className="w-16" aria-hidden="true" />
        </header>

        <div className="flex-1 p-4 sm:p-6 flex flex-col justify-center bg-[#ffffff]">
          <div className="bg-white border-2 border-black rounded-2xl p-5 sm:p-6 nb-shadow-lg space-y-5">
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-black">
                {title}
              </h1>
              <p className="text-sm font-medium text-[#171e19] leading-relaxed">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

interface RegisterViewProps {
  onSuccess: () => void;
  onGoLogin: () => void;
  onBackLanding: () => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

export function RegisterView({
  onSuccess,
  onGoLogin,
  onBackLanding,
  onNotify,
}: RegisterViewProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();

    if (!cleanName || !cleanEmail || !password || !confirmPassword) {
      setError('Semua kolom wajib diisi.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setError('Format email tidak valid.');
      return;
    }

    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Konfirmasi kata sandi tidak sama.');
      return;
    }

    const res = registerUser({
      fullName: cleanName,
      email: cleanEmail,
      password,
    });

    if (!res.ok) {
      setError(res.error);
      return;
    }

    onNotify('success', 'Registrasi berhasil. Silakan masuk dengan akun Anda.');
    onSuccess();
  };

  return (
    <MobileAuthFrame
      title="Buat Akun Kontenly"
      subtitle="Daftar untuk mulai merencanakan jadwal dan memantau performa konten Anda."
      onBackLanding={onBackLanding}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-[#171e19] border-2 border-black text-xs font-bold text-[#ffe17c]"
          >
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="reg-name" className="block text-xs font-bold text-black">
            Nama Lengkap
          </label>
          <div className="relative">
            <UserIcon className="w-4 h-4 text-black absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="reg-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Contoh: Nadia Pratama"
              className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl border-2 border-black bg-white text-sm font-medium text-black placeholder:text-zinc-500 focus:outline-none focus:bg-[#ffe17c]/20"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="reg-email" className="block text-xs font-bold text-black">
            Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-black absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@instansi.id"
              className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl border-2 border-black bg-white text-sm font-medium text-black placeholder:text-zinc-500 focus:outline-none focus:bg-[#ffe17c]/20"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="reg-pass" className="block text-xs font-bold text-black">
            Kata Sandi
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-black absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="reg-pass"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full min-h-[44px] pl-10 pr-11 rounded-xl border-2 border-black bg-white text-sm font-medium text-black placeholder:text-zinc-500 focus:outline-none focus:bg-[#ffe17c]/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 text-black cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="reg-confirm" className="block text-xs font-bold text-black">
            Konfirmasi Kata Sandi
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-black absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="reg-confirm"
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi kata sandi"
              className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl border-2 border-black bg-white text-sm font-medium text-black placeholder:text-zinc-500 focus:outline-none focus:bg-[#ffe17c]/20"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full min-h-[48px] nb-push bg-black text-white text-sm font-bold cursor-pointer"
        >
          Daftar Akun
        </button>

        <p className="text-center text-xs font-medium text-[#171e19] pt-1">
          Sudah punya akun?{' '}
          <button
            type="button"
            onClick={onGoLogin}
            className="font-extrabold text-black underline underline-offset-4 cursor-pointer"
          >
            Masuk di sini
          </button>
        </p>
      </form>
    </MobileAuthFrame>
  );
}

interface LoginViewProps {
  onSuccess: (user: User) => void;
  onGoRegister: () => void;
  onBackLanding: () => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

export function LoginView({
  onSuccess,
  onGoRegister,
  onBackLanding,
  onNotify,
}: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Email dan kata sandi wajib diisi.');
      return;
    }

    const res = loginUser({ email, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }

    onNotify('success', `Selamat datang kembali, ${res.user.fullName}.`);
    onSuccess(res.user);
  };

  return (
    <MobileAuthFrame
      title="Masuk ke Kontenly"
      subtitle="Gunakan email dan kata sandi yang sudah Anda daftarkan."
      onBackLanding={onBackLanding}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-[#171e19] border-2 border-black text-xs font-bold text-[#ffe17c]"
          >
            {error}
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="login-email" className="block text-xs font-bold text-black">
            Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-black absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@instansi.id"
              className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl border-2 border-black bg-white text-sm font-medium text-black placeholder:text-zinc-500 focus:outline-none focus:bg-[#ffe17c]/20"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="login-pass" className="block text-xs font-bold text-black">
            Kata Sandi
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-black absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="login-pass"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full min-h-[44px] pl-10 pr-11 rounded-xl border-2 border-black bg-white text-sm font-medium text-black placeholder:text-zinc-500 focus:outline-none focus:bg-[#ffe17c]/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 text-black cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full min-h-[48px] nb-push bg-[#ffe17c] text-black text-sm font-bold cursor-pointer"
        >
          Masuk
        </button>

        <p className="text-center text-xs font-medium text-[#171e19] pt-1">
          Belum punya akun?{' '}
          <button
            type="button"
            onClick={onGoRegister}
            className="font-extrabold text-black underline underline-offset-4 cursor-pointer"
          >
            Daftar
          </button>
        </p>
      </form>
    </MobileAuthFrame>
  );
}
