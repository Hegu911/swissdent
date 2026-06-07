'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { Shield, Eye, EyeOff, Lock, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';
const MAX_ATTEMPTS = 5;
const LOCKOUT_SECONDS = 60;

export function AdminAuth({ children }: { children: ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);

  const remainingLock = Math.max(0, Math.ceil((lockedUntil - Date.now()) / 1000));

  useEffect(() => {
    if (remainingLock <= 0) return;
    const timer = setInterval(() => {
      if (Date.now() >= lockedUntil) {
        setLockedUntil(0);
        setAttempts(0);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [lockedUntil, remainingLock]);

  if (authed) return <>{children}</>;

  const handleSubmit = () => {
    if (lockedUntil > Date.now()) return;

    if (username === ADMIN_USER && password === ADMIN_PASS) {
      setAuthed(true);
      setError('');
      setAttempts(0);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setPassword('');
      if (newAttempts >= MAX_ATTEMPTS) {
        setLockedUntil(Date.now() + LOCKOUT_SECONDS * 1000);
        setError(`Çox sayda yanlış cəhd. ${LOCKOUT_SECONDS} saniyə gözləyin.`);
      } else {
        setError(`İstifadəçi adı və ya şifrə yanlış. ${MAX_ATTEMPTS - newAttempts} cəhd qaldı.`);
      }
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center p-4">
      <Card className="glass-card max-w-sm w-full">
        <CardContent className="p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-red shadow-lg">
            <Shield className="h-7 w-7 text-white" />
          </div>
          <h2 className="mb-1 text-xl font-heading font-bold text-white">İdarə paneli</h2>
          <p className="mb-6 text-sm text-white/50">İstifadəçi adı və şifrə ilə daxil olun</p>

          <div className="space-y-3 text-left">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
              <Input
                placeholder="İstifadəçi adı"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                className="pl-9 h-11 text-sm bg-white/5 border-white/10 text-white placeholder:text-white/30"
                autoFocus
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
              <Input
                type={showPass ? 'text' : 'password'}
                placeholder="Şifrə"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                className="pl-9 h-11 text-sm bg-white/5 border-white/10 text-white placeholder:text-white/30"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="mt-3 text-sm text-brand-red animate-fade-in">
              {error}
            </p>
          )}

          {remainingLock > 0 && (
            <p className="mt-2 text-xs text-white/40">
              {remainingLock} saniyə sonra yenidən cəhd edə bilərsiniz
            </p>
          )}

          <Button
            className="w-full mt-4 bg-brand-red hover:bg-red-600 text-white h-11"
            onClick={handleSubmit}
            disabled={!username || !password || remainingLock > 0}
          >
            Daxil ol
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
