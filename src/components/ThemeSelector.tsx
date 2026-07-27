import React from 'react';
import { THEMES } from '../data/portfolioData';
import { ThemeAccent } from '../types/portfolio';
import { Palette } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: ThemeAccent;
  onSelectTheme: (theme: ThemeAccent) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentTheme, onSelectTheme }) => {
  return (
    <div className="relative group">
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md text-xs text-slate-300">
        <Palette className="w-3.5 h-3.5 text-[var(--accent-color)]" />
        <span className="hidden sm:inline font-medium">Theme:</span>
        <div className="flex items-center gap-1.5 ml-1">
          {THEMES.map((theme) => (
            <button
              key={theme.name}
              onClick={() => onSelectTheme(theme.name)}
              title={theme.label}
              className={`w-4 h-4 rounded-full transition-transform hover:scale-125 focus:outline-none ${
                currentTheme === theme.name ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-110' : 'opacity-70 hover:opacity-100'
              }`}
              style={{ backgroundColor: theme.colorHex }}
              aria-label={`Switch theme to ${theme.label}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
