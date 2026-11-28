'use client';

import { useEffect, useState } from 'react';
import { X, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NotifyForm from './NotifyForm';
import { colors } from '@/lib/colors';

const STORAGE_KEY = 'pillion_popup_seen';

export default function LaunchPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(STORAGE_KEY, '1');
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  function close() {
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 backdrop-blur-sm"
        style={{ backgroundColor: 'rgba(15,23,42,0.45)' }}
        onClick={close}
      />
      <div
        className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl p-8 shadow-2xl"
        style={{ backgroundColor: colors.paper }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
      >
        <button
          onClick={close}
          className="absolute right-4 top-4 rounded-full p-1.5 transition-colors hover:bg-black/5"
          aria-label="Close"
        >
          <X className="h-5 w-5" style={{ color: colors.muted }} />
        </button>

        <div
          className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
          style={{ backgroundColor: `${colors.primary}22` }}
        >
          <Bell className="h-7 w-7" style={{ color: colors.primaryDark }} />
        </div>

        <h2 id="popup-title" className="text-2xl font-bold" style={{ color: colors.ink }}>
          Be the first to ride with Pillion
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: colors.muted }}>
          We&apos;re launching soon. Leave your email and we&apos;ll let you know the moment the
          app goes live &mdash; so you can start sharing free rides right away.
        </p>

        <div className="mt-6">
          <NotifyForm variant="card" />
        </div>

        <p className="mt-4 text-xs" style={{ color: colors.muted }}>
          No spam, just one email when we launch. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}
