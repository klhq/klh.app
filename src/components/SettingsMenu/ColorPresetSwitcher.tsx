'use client';
import { FC, useState } from 'react';
import { Palette, Check } from 'lucide-react';
import { useTheme } from '@klhapp/theme/react';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import Button from './Button';
import clsx from 'clsx';

const PRESET_LABELS: Record<string, string> = {
  default: 'Default (Purple)',
  meta: 'Meta',
  amazon: 'Amazon',
  apple: 'Apple',
  microsoft: 'Microsoft',
  netflix: 'Netflix',
  spotify: 'Spotify',
  canva: 'Canva',
  'trust-wallet': 'Trust Wallet',
  appier: 'Appier',
};

const ColorPresetSwitcher: FC = () => {
  const [open, setOpen] = useState(false);
  const { theme: activePreset, themes, setTheme } = useTheme();

  const selectPreset = (presetName: string) => {
    setTheme(presetName);
    setOpen(false);
  };

  const label = `Color System (${PRESET_LABELS[activePreset] || activePreset})`;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Tooltip open={open ? false : undefined}>
        <TooltipTrigger
          render={
            <PopoverTrigger
              render={
                <Button
                  aria-label="Switch color preset"
                />
              }
            />
          }
        >
          <Palette className="size-6 transition-all duration-300 group-hover:rotate-12 group-active:scale-90" />
        </TooltipTrigger>
        <TooltipContent side="left">{label}</TooltipContent>
      </Tooltip>

      <PopoverContent
        align="end"
        side="left"
        sideOffset={12}
        className="w-48 p-2 backdrop-blur-md bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-white/10 shadow-xl"
      >
        <div className="mb-1 border-b border-slate-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:border-white/5 dark:text-slate-500">
          Color Scheme
        </div>
        <div className="flex flex-col gap-1 max-h-60 overflow-y-auto">
          {themes.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => selectPreset(name)}
              className={clsx(
                'flex items-center justify-between rounded px-2 py-1.5 text-left text-xs transition-colors cursor-pointer',
                activePreset === name
                  ? 'bg-theme-600 font-semibold text-white dark:bg-theme-500'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
              )}
            >
              <span>{PRESET_LABELS[name] || name}</span>
              {activePreset === name && <Check className="size-3.5 shrink-0" />}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ColorPresetSwitcher;
