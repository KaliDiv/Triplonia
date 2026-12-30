import { ArtworkKey } from '../types/triplonia';

interface DestinationArtworkProps {
  artworkKey: ArtworkKey;
  className?: string;
  ariaLabel: string;
}

/**
 * Refined architectural skyline posters for destination slots beyond the
 * image-generation batch limit. Crisp, atmospheric twilight palettes keep
 * every destination card cohesive with photography.
 */
export function DestinationArtwork({
  artworkKey,
  className = '',
  ariaLabel,
}: DestinationArtworkProps) {
  switch (artworkKey) {
    case 'paris':
      return (
        <svg
          viewBox="0 0 600 450"
          role="img"
          aria-label={ariaLabel}
          preserveAspectRatio="xMidYMid slice"
          className={`w-full h-full ${className}`}
        >
          <defs>
            <linearGradient id="paris-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141936" />
              <stop offset="48%" stopColor="#3B2D6E" />
              <stop offset="78%" stopColor="#9A627A" />
              <stop offset="100%" stopColor="#E9AF75" />
            </linearGradient>
            <linearGradient id="paris-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26254A" />
              <stop offset="100%" stopColor="#0E1226" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#paris-sky)" />
          <circle cx="435" cy="245" r="76" fill="#F6C886" fillOpacity="0.22" />
          <circle cx="435" cy="245" r="38" fill="#FCE0AF" fillOpacity="0.48" />
          {/* Soft Haussmann skyline silhouette */}
          <path
            d="M0 320V270H48V258H88V276H132V252H178V282H215V265H258V285H340V268H382V248H435V275H480V260H530V280H566V266H600V320Z"
            fill="#1D1A38"
            fillOpacity="0.82"
          />
          {/* Eiffel Tower silhouette */}
          <g fill="#121428">
            <path d="M297 72H303L307 156L323 238L364 322H334C328 294 316 276 300 276C284 276 272 294 266 322H236L277 238L293 156L297 72Z" />
            <rect x="282" y="168" width="36" height="6" rx="2" />
            <rect x="268" y="232" width="64" height="8" rx="2" />
            <rect x="299" y="54" width="2" height="22" />
          </g>
          {/* Tower warm deck lights */}
          <rect x="286" y="170" width="28" height="2" fill="#F5B84B" fillOpacity="0.85" />
          <rect x="274" y="235" width="52" height="2.5" fill="#F5B84B" fillOpacity="0.85" />
          {/* Seine river reflection */}
          <rect y="320" width="600" height="130" fill="url(#paris-water)" />
          <path d="M0 342Q150 326 300 342T600 342" stroke="#F5B84B" strokeOpacity="0.24" strokeWidth="1.5" fill="none" />
          <path d="M285 335H315M275 352H325M290 368H310" stroke="#F5B84B" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'toronto':
      return (
        <svg
          viewBox="0 0 600 450"
          role="img"
          aria-label={ariaLabel}
          preserveAspectRatio="xMidYMid slice"
          className={`w-full h-full ${className}`}
        >
          <defs>
            <linearGradient id="tor-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0E1733" />
              <stop offset="52%" stopColor="#25356B" />
              <stop offset="82%" stopColor="#6D5DA8" />
              <stop offset="100%" stopColor="#DF9F77" />
            </linearGradient>
            <linearGradient id="tor-lake" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D264D" />
              <stop offset="100%" stopColor="#0D1226" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#tor-sky)" />
          <circle cx="145" cy="190" r="68" fill="#E8C7FF" fillOpacity="0.14" />
          {/* City towers */}
          <g fill="#121831">
            <rect x="30" y="268" width="44" height="58" />
            <rect x="82" y="236" width="52" height="90" />
            <rect x="142" y="210" width="46" height="116" />
            <rect x="196" y="248" width="38" height="78" />
            <rect x="336" y="220" width="52" height="106" />
            <rect x="396" y="192" width="48" height="134" />
            <rect x="452" y="232" width="42" height="94" />
            <rect x="502" y="255" width="60" height="71" />
            {/* CN Tower */}
            <path d="M279 326L284 156L287 96L290 156L295 326Z" />
            <ellipse cx="287" cy="158" rx="21" ry="8" />
            <rect x="285.5" y="64" width="3" height="36" />
            {/* Rogers Centre dome */}
            <path d="M225 326C225 294 252 280 282 280C308 280 326 294 326 326Z" fill="#182140" />
          </g>
          {/* Subtle glowing tower windows */}
          <g fill="#F5B84B" fillOpacity="0.65">
            <rect x="96" y="250" width="4" height="4" />
            <rect x="108" y="250" width="4" height="4" />
            <rect x="155" y="226" width="5" height="3" />
            <rect x="167" y="240" width="5" height="3" />
            <rect x="408" y="208" width="4" height="4" />
            <rect x="420" y="224" width="4" height="4" />
            <ellipse cx="287" cy="158" rx="14" ry="2.2" fillOpacity="0.9" />
          </g>
          <rect y="324" width="600" height="126" fill="url(#tor-lake)" />
          <path d="M270 340H304M262 356H312M395 344H435M142 348H182" stroke="#F5B84B" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'dubai':
      return (
        <svg
          viewBox="0 0 600 450"
          role="img"
          aria-label={ariaLabel}
          preserveAspectRatio="xMidYMid slice"
          className={`w-full h-full ${className}`}
        >
          <defs>
            <linearGradient id="dub-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B1638" />
              <stop offset="45%" stopColor="#5D3766" />
              <stop offset="76%" stopColor="#C87A5B" />
              <stop offset="100%" stopColor="#F5C672" />
            </linearGradient>
            <linearGradient id="dub-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2C213E" />
              <stop offset="100%" stopColor="#111026" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#dub-sky)" />
          <circle cx="300" cy="272" r="95" fill="#FDE09E" fillOpacity="0.3" />
          <g fill="#19162F">
            <rect x="44" y="256" width="38" height="72" />
            <rect x="92" y="220" width="42" height="108" />
            <rect x="148" y="242" width="34" height="86" />
            <rect x="192" y="198" width="44" height="130" />
            <rect x="370" y="205" width="44" height="123" />
            <rect x="424" y="238" width="36" height="90" />
            <rect x="470" y="218" width="42" height="110" />
            <rect x="522" y="256" width="42" height="72" />
            {/* Burj Khalifa stepped spire */}
            <path d="M298.5 48H301.5L304 128H309L312 184H319L323 236H332L338 286H348L354 328H246L252 286H262L268 236H277L281 184H288L291 128H296L298.5 48Z" />
          </g>
          {/* Golden architectural edge highlight */}
          <path d="M300 50V326" stroke="#F5B84B" strokeOpacity="0.45" strokeWidth="1.5" />
          <g fill="#F5B84B" fillOpacity="0.72">
            <rect x="206" y="218" width="16" height="2" />
            <rect x="206" y="234" width="16" height="2" />
            <rect x="384" y="225" width="16" height="2" />
            <rect x="482" y="236" width="18" height="2" />
          </g>
          <rect y="328" width="600" height="122" fill="url(#dub-water)" />
          <path d="M280 342H320M266 360H334M286 378H314" stroke="#F5B84B" strokeOpacity="0.42" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'amsterdam':
      return (
        <svg
          viewBox="0 0 600 450"
          role="img"
          aria-label={ariaLabel}
          preserveAspectRatio="xMidYMid slice"
          className={`w-full h-full ${className}`}
        >
          <defs>
            <linearGradient id="ams-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#121A3B" />
              <stop offset="56%" stopColor="#32387A" />
              <stop offset="86%" stopColor="#856BB3" />
              <stop offset="100%" stopColor="#EBB896" />
            </linearGradient>
            <linearGradient id="ams-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#20254D" />
              <stop offset="100%" stopColor="#0E1228" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#ams-sky)" />
          {/* Gabled Dutch canal houses */}
          <g fill="#191D3B">
            <path d="M35 316V208H48V192H64V176H80V192H96V208H110V316Z" />
            <path d="M116 316V198L154 166L192 198V316Z" fill="#232248" />
            <path d="M198 316V214C198 190 218 176 238 176C258 176 278 190 278 214V316Z" />
            <path d="M284 316V206H306V184H342V206H364V316Z" fill="#25244C" />
            <path d="M370 316V202L410 162L450 202V316Z" />
            <path d="M456 316V214H482V194H522V214H550V316Z" fill="#212247" />
          </g>
          {/* Warm lit canal house windows */}
          <g fill="#F5B84B" fillOpacity="0.82">
            <rect x="58" y="220" width="14" height="22" rx="1" />
            <rect x="78" y="220" width="14" height="22" rx="1" />
            <rect x="136" y="216" width="14" height="24" rx="1" />
            <rect x="158" y="216" width="14" height="24" rx="1" />
            <rect x="220" y="224" width="14" height="22" rx="1" />
            <rect x="242" y="224" width="14" height="22" rx="1" />
            <rect x="308" y="220" width="14" height="24" rx="1" />
            <rect x="330" y="220" width="14" height="24" rx="1" />
            <rect x="394" y="216" width="14" height="22" rx="1" />
            <rect x="416" y="216" width="14" height="22" rx="1" />
            <rect x="486" y="226" width="14" height="20" rx="1" />
            <rect x="508" y="226" width="14" height="20" rx="1" />
          </g>
          {/* Arched bridge & canal water */}
          <rect y="316" width="600" height="134" fill="url(#ams-water)" />
          <path d="M0 326H600" stroke="#2F335E" strokeWidth="14" />
          <path d="M180 342C220 302 380 302 420 342" stroke="#11152D" strokeWidth="18" fill="none" />
          <path d="M185 335C225 298 375 298 415 335" stroke="#F5B84B" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="6 10" fill="none" />
          <path d="M135 352H172M308 358H344M396 348H432" stroke="#F5B84B" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'rome':
      return (
        <svg viewBox="0 0 600 450" role="img" aria-label={ariaLabel} preserveAspectRatio="xMidYMid slice" className={`w-full h-full ${className}`}>
          <defs>
            <linearGradient id="rome-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D1A3B" />
              <stop offset="55%" stopColor="#7C465A" />
              <stop offset="100%" stopColor="#EBB478" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#rome-sky)" />
          <circle cx="445" cy="215" r="56" fill="#FCE2B4" fillOpacity="0.32" />
          {/* Dome & Colosseum-inspired arches */}
          <path d="M350 280C350 218 395 190 420 190C445 190 490 218 490 280Z" fill="#231D3A" />
          <rect x="415" y="160" width="10" height="34" fill="#231D3A" />
          <path d="M0 450V265H55V252H135V240H285V258H355V280H600V450Z" fill="#18152C" />
          <g fill="#EBB478" fillOpacity="0.48">
            <path d="M156 320V282C156 270 174 270 174 282V320Z" />
            <path d="M188 320V282C188 270 206 270 206 282V320Z" />
            <path d="M220 320V282C220 270 238 270 238 282V320Z" />
            <path d="M252 320V282C252 270 270 270 270 282V320Z" />
          </g>
        </svg>
      );

    case 'oslo':
      return (
        <svg viewBox="0 0 600 450" role="img" aria-label={ariaLabel} preserveAspectRatio="xMidYMid slice" className={`w-full h-full ${className}`}>
          <defs>
            <linearGradient id="oslo-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0E1C36" />
              <stop offset="60%" stopColor="#2E4E7E" />
              <stop offset="100%" stopColor="#A9BBD6" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#oslo-sky)" />
          <path d="M0 295L120 235L245 275L395 218L520 262L600 240V330H0Z" fill="#1C2C4A" />
          {/* Modern angular Oslo Opera House */}
          <path d="M120 330L280 266L470 302L515 330Z" fill="#E8EEF7" fillOpacity="0.92" />
          <path d="M280 266L365 292L310 330Z" fill="#C4D1E3" />
          <rect y="330" width="600" height="120" fill="#101A33" />
          <path d="M180 356H410" stroke="#F5B84B" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'stockholm':
      return (
        <svg viewBox="0 0 600 450" role="img" aria-label={ariaLabel} preserveAspectRatio="xMidYMid slice" className={`w-full h-full ${className}`}>
          <defs>
            <linearGradient id="sth-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141838" />
              <stop offset="56%" stopColor="#3F4280" />
              <stop offset="100%" stopColor="#E6B28D" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#sth-sky)" />
          <path d="M0 326V264H68V242H128V260H186V228H212V132L222 108L232 132V228H264V258H332V240H392V264H452V246H516V270H600V326Z" fill="#1A1D3D" />
          <rect x="218" y="138" width="8" height="24" fill="#F5B84B" fillOpacity="0.82" />
          <rect y="326" width="600" height="124" fill="#10142C" />
          <path d="M195 344H245M210 364H232" stroke="#F5B84B" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'lagos':
      return (
        <svg viewBox="0 0 600 450" role="img" aria-label={ariaLabel} preserveAspectRatio="xMidYMid slice" className={`w-full h-full ${className}`}>
          <defs>
            <linearGradient id="lag-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#12183A" />
              <stop offset="52%" stopColor="#432A7A" />
              <stop offset="100%" stopColor="#F5B84B" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#lag-sky)" />
          <circle cx="430" cy="260" r="64" fill="#FFE0A3" fillOpacity="0.34" />
          {/* Cable-stayed bridge inspired by Lekki-Ikoyi */}
          <path d="M0 318H600V330H0Z" fill="#161936" />
          <path d="M294 318L300 138L306 318Z" fill="#F8FAFC" fillOpacity="0.9" />
          <g stroke="#F8FAFC" strokeOpacity="0.45" strokeWidth="1.2">
            <line x1="300" y1="158" x2="140" y2="318" />
            <line x1="300" y1="184" x2="180" y2="318" />
            <line x1="300" y1="210" x2="220" y2="318" />
            <line x1="300" y1="158" x2="460" y2="318" />
            <line x1="300" y1="184" x2="420" y2="318" />
            <line x1="300" y1="210" x2="380" y2="318" />
          </g>
          <rect y="330" width="600" height="120" fill="#10152B" />
          <path d="M268 352H332M284 374H316" stroke="#F5B84B" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'abuja':
    default:
      return (
        <svg viewBox="0 0 600 450" role="img" aria-label={ariaLabel} preserveAspectRatio="xMidYMid slice" className={`w-full h-full ${className}`}>
          <defs>
            <linearGradient id="abj-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B163A" />
              <stop offset="56%" stopColor="#6B3C75" />
              <stop offset="100%" stopColor="#F5BA62" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="url(#abj-sky)" />
          {/* Monolithic rock silhouette inspired by Zuma & Aso Rock */}
          <path d="M85 335C110 250 185 170 285 162C375 156 445 215 495 335Z" fill="#211A38" />
          <path d="M0 335H600V450H0Z" fill="#12142B" />
          <path d="M36 335V288H92V335M470 335V272H528V335M538 335V294H575V335" fill="#1A1836" />
          <path d="M210 356H390" stroke="#F5B84B" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
