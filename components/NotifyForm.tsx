'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bell, Loader2, CheckCircle2 } from 'lucide-react';
import { subscribeEmail } from '@/lib/subscribe';
import { colors } from '@/lib/colors';

interface NotifyFormProps {
  variant?: 'card' | 'inline';
  onDone?: () => void;
}

export default function NotifyForm({ variant = 'card', onDone }: NotifyFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    const res = await subscribeEmail(email);
    if (res.ok) {
      setStatus('success');
      setMessage(res.message);
      setEmail('');
      onDone?.();
    } else {
      setStatus('error');
      setMessage(res.message);
    }
  }

  if (status === 'success') {
    return (
      <div
        className="flex items-center gap-3 rounded-xl px-5 py-4"
        style={{ backgroundColor: `${colors.success}15`, border: `1px solid ${colors.success}40` }}
      >
        <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: colors.success }} />
        <p className="text-sm font-medium" style={{ color: colors.ink }}>
          {message}
        </p>
      </div>
    );
  }

  const isInline = variant === 'inline';

  return (
    <form onSubmit={handleSubmit} className={isInline ? 'w-full' : 'w-full max-w-md'}>
      <div
        className={
          isInline
            ? 'flex flex-col gap-3 sm:flex-row'
            : 'flex flex-col gap-3 rounded-xl p-2 sm:flex-row'
        }
        style={
          isInline
            ? undefined
            : { backgroundColor: colors.cloud, border: `1px solid ${colors.line}` }
        }
      >
        <Input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === 'error') setStatus('idle');
          }}
          disabled={status === 'loading'}
          className="h-12 flex-1 border-0 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-0"
          required
          aria-label="Email address"
        />
        <Button
          type="submit"
          disabled={status === 'loading'}
          className="h-12 shrink-0 gap-2 rounded-lg px-6 text-base font-semibold transition-transform hover:scale-[1.02]"
          style={{ backgroundColor: colors.primary, color: colors.primaryInk }}
        >
          {status === 'loading' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Bell className="h-4 w-4" />
          )}
          Notify me
        </Button>
      </div>
      {status === 'error' && (
        <p className="mt-2 text-sm" style={{ color: colors.error }}>
          {message}
        </p>
      )}
    </form>
  );
}
