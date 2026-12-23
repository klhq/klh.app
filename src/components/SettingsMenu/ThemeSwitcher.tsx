'use client';
import { FC } from 'react';
import { Moon, Sun, SunMoon } from 'lucide-react';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import { trackEvent } from '@/lib/analytics';
import { useTheme } from '@klhapp/theme/react';
import Button from './Button';
import clsx from 'clsx';

const CYCLE: Record<string, string> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
};

const LABELS: Record<string, string> = {
  system: 'System theme',
  light: 'Light theme',
  dark: 'Dark theme',
};

const ThemeSwitcher: FC = () => {
  const { mode, setMode } = useTheme();

  const handleToggle = () => {
    const next = (CYCLE[mode] ?? 'system') as 'system' | 'light' | 'dark';
    setMode(next);
    trackEvent('theme_toggle', { theme: next });
  };

  const label = LABELS[mode] ?? 'Toggle theme';

  const iconClasses =
    'absolute inset-0 size-6 transition-all duration-300 group-hover:rotate-12 group-active:scale-90';

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            onClick={handleToggle}
            aria-label={label}
          />
        }
      >
        <div className="relative size-6">
          <SunMoon
            className={clsx(
              iconClasses,
              mode === 'system' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
            )}
          />
          <Sun
            className={clsx(
              iconClasses,
              mode === 'light' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
            )}
          />
          <Moon
            className={clsx(
              iconClasses,
              mode === 'dark' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
            )}
          />
        </div>
      </TooltipTrigger>
      <TooltipContent side="left">{label}</TooltipContent>
    </Tooltip>
  );
};

export default ThemeSwitcher;
