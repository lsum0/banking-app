interface Props {
  darkMode: boolean;
  language: 'ar' | 'en';
  onToggleDark: () => void;
  onToggleLang: () => void;
  onQr: () => void;
}

export default function GlobalTools({ darkMode, language, onToggleDark, onToggleLang, onQr }: Props) {
  return (
    <div className="global-tools" dir="ltr">
      {/* Language */}
      <button className="tool-button" onClick={onToggleLang} title="تغيير اللغة">
        <span>{language === 'ar' ? 'EN' : 'ع'}</span>
      </button>

      {/* QR */}
      <button className="tool-button" onClick={onQr} title="رمز QR">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="3" height="3" />
          <rect x="18" y="14" width="3" height="3" />
          <rect x="14" y="18" width="3" height="3" />
          <rect x="18" y="18" width="3" height="3" />
        </svg>
      </button>

      {/* Theme */}
      <button className="tool-button" onClick={onToggleDark} title={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}>
        {/* Moon */}
        <svg className="moon-icon" viewBox="0 0 24 24">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
        {/* Sun */}
        <svg className="sun-icon" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      </button>
    </div>
  );
}
