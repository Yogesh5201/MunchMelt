import React from 'react';

interface FoodRendererProps {
  foodId: string | null;
  size?: number;
  className?: string;
  animate?: boolean;
  isGhost?: boolean;
  isValidDrop?: boolean;
}

export const FoodRenderer: React.FC<FoodRendererProps> = ({
  foodId,
  size = 40,
  className = '',
  animate = false,
  isGhost = false,
  isValidDrop = true,
}) => {
  if (!foodId) return null;

  const animClass = animate ? 'animate-bounce' : '';
  const ghostOpacity = isGhost
    ? isValidDrop
      ? 'opacity-80 filter brightness-125'
      : 'opacity-60 filter hue-rotate-180 brightness-75'
    : '';

  const renderFoodGraphic = () => {
    switch (foodId) {
      case 'gulab_jamun':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <radialGradient id="gj-grad-v2" cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#A04018" />
                <stop offset="50%" stopColor="#6C2408" />
                <stop offset="90%" stopColor="#3E1204" />
                <stop offset="100%" stopColor="#200800" />
              </radialGradient>
            </defs>
            <ellipse cx="50" cy="78" rx="36" ry="12" fill="#E67E22" opacity="0.4" />
            <circle cx="50" cy="50" r="38" fill="url(#gj-grad-v2)" stroke="#260901" strokeWidth="1.5" />
            <ellipse cx="40" cy="32" rx="14" ry="7" fill="#FFE1B3" opacity="0.75" transform="rotate(-25 40 32)" />
            <circle cx="35" cy="28" r="3.5" fill="#FFFFFF" opacity="0.8" />
            <ellipse cx="52" cy="46" rx="6" ry="2.8" fill="#2ECC71" transform="rotate(-25 52 46)" />
            <ellipse cx="58" cy="54" rx="5" ry="2.2" fill="#FFF9E6" transform="rotate(35 58 54)" />
          </svg>
        );

      case 'jalebi':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="jal-grad-v2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF9F1C" />
                <stop offset="50%" stopColor="#FF5722" />
                <stop offset="100%" stopColor="#D84315" />
              </linearGradient>
            </defs>
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 50 24 C 28 24 22 52 38 66 C 54 78 78 64 74 44 C 70 28 46 32 38 46 C 30 60 52 70 64 58 C 72 48 64 36 50 36 C 38 36 34 50 44 58"
                stroke="#8A1E00" strokeWidth="13" />
              <path d="M 50 24 C 28 24 22 52 38 66 C 54 78 78 64 74 44 C 70 28 46 32 38 46 C 30 60 52 70 64 58 C 72 48 64 36 50 36 C 38 36 34 50 44 58"
                stroke="url(#jal-grad-v2)" strokeWidth="9.5" />
              <path d="M 48 22 C 30 22 25 48 40 60 C 52 70 72 58 70 42 C 68 30 48 34 40 46"
                stroke="#FFF3B0" strokeWidth="2.8" opacity="0.9" />
            </g>
            <circle cx="34" cy="32" r="2" fill="#FFFFFF" />
            <circle cx="62" cy="46" r="2" fill="#FFFFFF" />
          </svg>
        );

      case 'laddoo':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <radialGradient id="lad-grad-v2" cx="35%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#FFCA28" />
                <stop offset="45%" stopColor="#FFA000" />
                <stop offset="85%" stopColor="#E65100" />
                <stop offset="100%" stopColor="#BF360C" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="38" fill="url(#lad-grad-v2)" stroke="#BF360C" strokeWidth="1" />
            <g fill="#FFE082" opacity="0.85">
              <circle cx="36" cy="36" r="4.5" />
              <circle cx="48" cy="32" r="4" />
              <circle cx="60" cy="36" r="4.5" />
              <circle cx="42" cy="46" r="5" />
              <circle cx="54" cy="48" r="5" />
              <circle cx="36" cy="56" r="4" />
              <circle cx="64" cy="56" r="4.5" />
              <circle cx="48" cy="62" r="4" />
            </g>
            <ellipse cx="44" cy="36" rx="7" ry="2.6" fill="#FFFDE7" transform="rotate(-30 44 36)" />
            <ellipse cx="60" cy="48" rx="6" ry="2.4" fill="#2ECC71" transform="rotate(45 60 48)" />
            <ellipse cx="40" cy="30" rx="12" ry="6" fill="#FFFFFF" opacity="0.45" />
          </svg>
        );

      case 'kaju_katli':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="kaju-base-v2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#ECE6D8" />
                <stop offset="100%" stopColor="#D4C8B5" />
              </linearGradient>
              <linearGradient id="silver-vark-v2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="30%" stopColor="#E2E8F0" />
                <stop offset="60%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
            </defs>
            <path d="M 50 18 L 86 50 L 50 78 L 14 50 Z" fill="url(#kaju-base-v2)" stroke="#C5B7A1" strokeWidth="2" />
            <path d="M 36 28 L 74 46 L 54 68 L 26 50 Z" fill="url(#silver-vark-v2)" opacity="0.85" />
            <line x1="50" y1="18" x2="86" y2="50" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
          </svg>
        );

      case 'rasmalai':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <ellipse cx="50" cy="74" rx="42" ry="18" fill="#FFECB3" opacity="0.85" />
            <ellipse cx="50" cy="52" rx="38" ry="28" fill="#FFFDE7" stroke="#FFE082" strokeWidth="2" />
            <path d="M 38 40 Q 48 34 54 44" stroke="#E53935" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <path d="M 52 50 Q 58 60 66 52" stroke="#D32F2F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <ellipse cx="44" cy="50" rx="5" ry="2.2" fill="#2ECC71" transform="rotate(-20 44 50)" />
            <ellipse cx="60" cy="42" rx="4.5" ry="2" fill="#2ECC71" transform="rotate(35 60 42)" />
            <ellipse cx="38" cy="38" rx="12" ry="6" fill="#FFFFFF" opacity="0.7" />
          </svg>
        );

      case 'barfi':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="barfi-pista-v2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#48C774" />
                <stop offset="60%" stopColor="#2BB15C" />
                <stop offset="100%" stopColor="#1C8442" />
              </linearGradient>
            </defs>
            <rect x="18" y="52" width="64" height="22" rx="6" fill="#FFF9E6" stroke="#E0D6C3" strokeWidth="1" />
            <rect x="18" y="30" width="64" height="24" rx="6" fill="url(#barfi-pista-v2)" />
            <path d="M 28 32 L 64 32 L 52 48 L 22 46 Z" fill="#FFFFFF" opacity="0.8" />
            <circle cx="68" cy="38" r="3" fill="#0D5328" />
            <circle cx="48" cy="38" r="2" fill="#0D5328" />
          </svg>
        );

      case 'modak':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="modak-body-v2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#F9FAFB" />
                <stop offset="100%" stopColor="#E5E7EB" />
              </linearGradient>
            </defs>
            <path
              d="M 50 16 C 53 22, 78 52, 76 70 C 74 80, 26 80, 24 70 C 22 52, 47 22, 50 16 Z"
              fill="url(#modak-body-v2)"
              stroke="#D1D5DB"
              strokeWidth="2"
            />
            <path d="M 50 20 Q 38 50 32 72" stroke="#CBD5E1" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 50 20 Q 50 52 50 76" stroke="#CBD5E1" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 50 20 Q 62 50 68 72" stroke="#CBD5E1" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="50" cy="24" r="3.5" fill="#F59E0B" />
          </svg>
        );

      case 'samosa':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="sam-grad-v2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F5B041" />
                <stop offset="40%" stopColor="#E67E22" />
                <stop offset="90%" stopColor="#B95C08" />
                <stop offset="100%" stopColor="#7E3A00" />
              </linearGradient>
            </defs>
            <path d="M 50 16 L 86 74 C 84 82, 16 82, 14 74 Z" fill="url(#sam-grad-v2)" stroke="#934600" strokeWidth="2" />
            <ellipse cx="40" cy="50" rx="7" ry="3.5" fill="#A04000" opacity="0.6" />
            <ellipse cx="64" cy="58" rx="6" ry="3" fill="#873600" opacity="0.6" />
            <circle cx="50" cy="64" r="6" fill="#27AE60" stroke="#1E8449" strokeWidth="1" />
            <circle cx="48" cy="62" r="2" fill="#A9DFBF" />
          </svg>
        );

      case 'kachori':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <radialGradient id="kach-grad-v2" cx="45%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#F5B041" />
                <stop offset="65%" stopColor="#D35400" />
                <stop offset="100%" stopColor="#7E2B00" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="36" fill="url(#kach-grad-v2)" stroke="#873600" strokeWidth="2" />
            <path d="M 38 46 Q 50 40 62 46 Q 50 52 38 46 Z" fill="#5D2600" opacity="0.85" />
            <circle cx="46" cy="38" r="2" fill="#E74C3C" />
            <circle cx="54" cy="58" r="2" fill="#F1C40F" />
            <ellipse cx="40" cy="32" rx="10" ry="5" fill="#FFFFFF" opacity="0.4" />
          </svg>
        );

      case 'dhokla':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="dhokla-grad-v2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF176" />
                <stop offset="50%" stopColor="#FDD835" />
                <stop offset="100%" stopColor="#F57F17" />
              </linearGradient>
            </defs>
            <rect x="20" y="24" width="60" height="54" rx="12" fill="url(#dhokla-grad-v2)" stroke="#E65100" strokeWidth="1.5" />
            <g fill="#F57F17" opacity="0.6">
              <circle cx="34" cy="38" r="3" />
              <circle cx="48" cy="42" r="2.5" />
              <circle cx="66" cy="36" r="3" />
              <circle cx="38" cy="58" r="3" />
              <circle cx="54" cy="56" r="2.5" />
              <circle cx="68" cy="60" r="2" />
            </g>
            <circle cx="38" cy="32" r="2.2" fill="#212121" />
            <circle cx="62" cy="46" r="2.2" fill="#212121" />
            <circle cx="48" cy="64" r="2.2" fill="#212121" />
            <path d="M 44 42 C 54 32, 70 42, 66 52 C 58 56, 46 50, 44 42 Z" fill="#2E7D32" stroke="#1B5E20" strokeWidth="1" />
          </svg>
        );

      case 'pakora':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <radialGradient id="pakora-grad-v2" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#F7DC6F" />
                <stop offset="50%" stopColor="#D4AC0D" />
                <stop offset="85%" stopColor="#9A7D0A" />
                <stop offset="100%" stopColor="#7D6608" />
              </radialGradient>
            </defs>
            <path
              d="M 48 18 C 68 16, 82 28, 84 48 C 86 68, 70 78, 52 80 C 32 82, 18 70, 18 50 C 18 30, 32 20, 48 18 Z"
              fill="url(#pakora-grad-v2)"
              stroke="#7D6608"
              strokeWidth="2"
            />
            {/* Mirchi ring slice inside crisp batter */}
            <ellipse cx="50" cy="46" rx="9" ry="6" fill="#27AE60" stroke="#1E8449" strokeWidth="2" />
            <circle cx="50" cy="46" r="3" fill="#FFF176" />
            <circle cx="36" cy="38" r="2.5" fill="#7D6608" />
            <circle cx="64" cy="58" r="2.5" fill="#7D6608" />
          </svg>
        );

      case 'pani_puri':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <radialGradient id="puri-grad-v2" cx="45%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#F5B041" />
                <stop offset="70%" stopColor="#D35400" />
                <stop offset="100%" stopColor="#873600" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="36" fill="url(#puri-grad-v2)" stroke="#873600" strokeWidth="2" />
            <ellipse cx="50" cy="36" rx="20" ry="12" fill="#5D2600" />
            <ellipse cx="50" cy="40" rx="18" ry="10" fill="#27AE60" />
            <ellipse cx="50" cy="42" rx="14" ry="7" fill="#2ECC71" opacity="0.8" />
            <circle cx="45" cy="40" r="3" fill="#F1C40F" />
            <circle cx="55" cy="42" r="2.5" fill="#F1C40F" />
          </svg>
        );

      case 'momos':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="momo-grad-v2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="70%" stopColor="#F1F5F9" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>
            </defs>
            <path
              d="M 20 62 C 20 38, 50 22, 80 62 C 80 76, 20 76, 20 62 Z"
              fill="url(#momo-grad-v2)"
              stroke="#94A3B8"
              strokeWidth="2"
            />
            <path d="M 30 56 Q 38 34 44 48" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 44 46 Q 50 30 56 46" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 56 46 Q 62 34 70 56" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="50" cy="62" r="5" fill="#E74C3C" />
            <circle cx="49" cy="61" r="2" fill="#F1948A" />
          </svg>
        );

      case 'vada_pav':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="bun-grad-v2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FCEBB6" />
                <stop offset="50%" stopColor="#F5B041" />
                <stop offset="100%" stopColor="#D35400" />
              </linearGradient>
            </defs>
            <path d="M 18 64 Q 50 82 82 64 L 80 76 Q 50 86 20 76 Z" fill="#C0392B" />
            <circle cx="50" cy="54" r="24" fill="#F39C12" stroke="#B9770E" strokeWidth="2" />
            <path d="M 30 54 Q 50 64 70 54" stroke="#C0392B" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 16 54 Q 20 22 50 22 Q 80 22 84 54 Z" fill="url(#bun-grad-v2)" stroke="#B9770E" strokeWidth="2" />
            <path d="M 58 36 Q 76 30 84 42" stroke="#27AE60" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          </svg>
        );

      case 'pav_bhaji':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <radialGradient id="bhaji-grad-v2" cx="45%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#E74C3C" />
                <stop offset="60%" stopColor="#C0392B" />
                <stop offset="100%" stopColor="#922B21" />
              </radialGradient>
            </defs>
            <ellipse cx="50" cy="58" rx="36" ry="24" fill="url(#bhaji-grad-v2)" stroke="#78281F" strokeWidth="2" />
            <rect x="42" y="44" width="16" height="12" rx="2" fill="#F7DC6F" stroke="#F1C40F" strokeWidth="1.5" />
            <path d="M 24 38 A 10 10 0 0 1 36 48 Z" fill="#F1C40F" stroke="#D4AC0D" strokeWidth="1.5" />
            <circle cx="58" cy="42" r="2" fill="#27AE60" />
            <circle cx="38" cy="62" r="2" fill="#27AE60" />
          </svg>
        );

      case 'dosa':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="dosa-grad-v2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F9E79F" />
                <stop offset="50%" stopColor="#F39C12" />
                <stop offset="100%" stopColor="#B9770E" />
              </linearGradient>
            </defs>
            <ellipse cx="74" cy="50" rx="10" ry="18" fill="#935116" stroke="#B9770E" strokeWidth="2" />
            <path d="M 22 34 L 74 34 L 74 66 L 22 66 Z" fill="url(#dosa-grad-v2)" />
            <ellipse cx="22" cy="50" rx="10" ry="16" fill="#F39C12" stroke="#B9770E" strokeWidth="2" />
            <line x1="40" y1="36" x2="40" y2="64" stroke="#7E5109" strokeWidth="2" opacity="0.4" />
            <line x1="54" y1="36" x2="54" y2="64" stroke="#7E5109" strokeWidth="2.5" opacity="0.5" />
            <circle cx="50" cy="30" r="7" fill="#FDFEFE" stroke="#BDC3C7" strokeWidth="1.5" />
            <circle cx="50" cy="30" r="2" fill="#27AE60" />
          </svg>
        );

      case 'chole_bhature':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <radialGradient id="bhatura-grad-v2" cx="45%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FEF9E7" />
                <stop offset="60%" stopColor="#F9E79F" />
                <stop offset="100%" stopColor="#F39C12" />
              </radialGradient>
            </defs>
            <ellipse cx="50" cy="46" rx="36" ry="26" fill="url(#bhatura-grad-v2)" stroke="#D68910" strokeWidth="2" />
            <ellipse cx="44" cy="38" rx="8" ry="4" fill="#F5B041" opacity="0.6" />
            <ellipse cx="32" cy="62" rx="14" ry="10" fill="#5D2600" stroke="#78281F" strokeWidth="2" />
            <circle cx="30" cy="60" r="2.5" fill="#78281F" />
          </svg>
        );

      case 'kulfi':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="kulfi-grad-v2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFF9C4" />
                <stop offset="50%" stopColor="#FFFDE7" />
                <stop offset="100%" stopColor="#FFF59D" />
              </linearGradient>
            </defs>
            <rect x="46" y="60" width="8" height="26" rx="3" fill="#D7CCC8" stroke="#8D6E63" strokeWidth="1" />
            <path d="M 32 20 L 68 20 L 58 64 L 42 64 Z" fill="url(#kulfi-grad-v2)" stroke="#FFE082" strokeWidth="2" />
            <path d="M 38 26 Q 52 34 46 46 Q 56 52 50 60" stroke="#E91E63" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="50" cy="32" r="2.5" fill="#2ECC71" />
            <circle cx="58" cy="42" r="2" fill="#E53935" />
          </svg>
        );

      case 'falooda':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <linearGradient id="fal-glass-v2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F8BBD0" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#FCE4EC" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#F8BBD0" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path d="M 32 24 L 68 24 L 58 76 L 42 76 Z" fill="url(#fal-glass-v2)" stroke="#F48FB1" strokeWidth="2" />
            <path d="M 43 64 L 57 64 L 58 76 L 42 76 Z" fill="#E91E63" />
            <circle cx="46" cy="60" r="1.8" fill="#212121" />
            <circle cx="54" cy="62" r="1.8" fill="#212121" />
            <path d="M 42 50 Q 50 56 58 50" stroke="#FFF176" strokeWidth="2" fill="none" />
            <circle cx="50" cy="22" r="14" fill="#FFFDE7" stroke="#FFE082" strokeWidth="1.5" />
            <circle cx="50" cy="14" r="5" fill="#E53935" />
          </svg>
        );

      case 'ghewar':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            <defs>
              <radialGradient id="ghewar-grad-v2" cx="45%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#FFF59D" />
                <stop offset="60%" stopColor="#FFB300" />
                <stop offset="100%" stopColor="#FF8F00" />
              </radialGradient>
            </defs>
            <ellipse cx="50" cy="50" rx="36" ry="24" fill="url(#ghewar-grad-v2)" stroke="#FF8F00" strokeWidth="2" />
            <ellipse cx="50" cy="50" rx="10" ry="7" fill="#BF360C" />
            <g stroke="#E65100" strokeWidth="1.2" opacity="0.6">
              <circle cx="34" cy="44" r="3" />
              <circle cx="66" cy="44" r="3" />
              <circle cx="40" cy="58" r="3" />
              <circle cx="60" cy="58" r="3" />
            </g>
            <path d="M 34 38 Q 50 32 66 38 Q 62 46 50 44 Q 38 46 34 38 Z" fill="#FFFDE7" />
            <path d="M 44 36 L 56 36 L 52 42 L 42 42 Z" fill="#ECEFF1" opacity="0.9" />
            <circle cx="48" cy="36" r="2" fill="#2ECC71" />
            <circle cx="54" cy="38" r="1.8" fill="#E91E63" />
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="36" fill="#F39C12" />
            <circle cx="50" cy="50" r="28" fill="#D35400" />
            <ellipse cx="40" cy="34" rx="8" ry="4" fill="#FFFFFF" opacity="0.6" />
          </svg>
        );
    }
  };

  return (
    <div
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center select-none pointer-events-none transition-transform ${animClass} ${ghostOpacity} ${className}`}
    >
      {renderFoodGraphic()}
    </div>
  );
};
