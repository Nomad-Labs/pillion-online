'use client';

import { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import { colors } from '@/lib/colors';

interface FloatingBellProps {
  footerSelector?: string;
}

export default function FloatingBell({ footerSelector = '#notify-section' }: FloatingBellProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      const target = document.querySelector(footerSelector);
      if (!target) {
        setVisible(window.scrollY > 400);
        return;
      }
      const rect = target.getBoundingClientRect();
      const inView = rect.top < window.innerHeight;
      setVisible(window.scrollY > 400 && !inView);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [footerSelector]);

  function handleClick() {
    const target = document.querySelector(footerSelector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <button
      onClick={handleClick}
      aria-label="Get notified about launch"
      className={`fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      style={{ backgroundColor: colors.primary, color: colors.primaryInk }}
    >
      <Bell className="h-6 w-6" />
      <span
        className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full"
        style={{ backgroundColor: colors.accent }}
      >
        <span className="block h-2 w-2 rounded-full bg-white" />
      </span>
    </button>
  );
}
