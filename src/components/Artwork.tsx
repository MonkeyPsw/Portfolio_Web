import { useId } from 'react';
import type { ArtworkKind } from '../data/projects';

export function Artwork({ kind, className = '' }: { kind: ArtworkKind; className?: string }) {
  const uid = useId().replace(/:/g, '');
  const color = kind === 'dimension' ? '#54e0d0' : kind === 'cell' ? '#a99cf5' : '#e8bd7a';
  return (
    <div className={'artwork artwork--' + kind + ' ' + className} aria-label="프로젝트 특징을 표현한 임시 추상 비주얼" role="img">
      <svg viewBox="0 0 800 520" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={uid + 'glow'}><stop stopColor={color} stopOpacity=".17" /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
          <linearGradient id={uid + 'portal'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#54e0d0" /><stop offset="1" stopColor="#a99cf5" /></linearGradient>
          <linearGradient id={uid + 'cell'}><stop stopColor="#a99cf5" stopOpacity=".4" /><stop offset="1" stopColor="#54e0d0" stopOpacity=".06" /></linearGradient>
          <pattern id={uid + 'grid'} width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke={color} strokeOpacity=".09" /></pattern>
        </defs>
        <rect width="800" height="520" fill="#121c2a" />
        <rect width="800" height="520" fill={'url(#' + uid + 'grid)'} />
        <ellipse cx="400" cy="280" rx="330" ry="250" fill={'url(#' + uid + 'glow)'} />
        <g fill="none" stroke={color} strokeOpacity=".25"><path d="M24 52V24h28M748 24h28v28M24 468v28h28M748 496h28v-28" /><path d="M384 36h32M400 20v32M384 484h32M400 468v32" /></g>
        {kind === 'dimension' && <>
          <g stroke="#54e0d0" strokeWidth="1" fill="none" opacity=".24">
            <path d="m70 420 330-190 330 190M70 460l330-190 330 190M150 500l250-150 250 150M400 230v270M150 370l250 150 250-150" />
          </g>
          <g className="art-float">
            <path d="m170 340 190-110 262 152-190 110Z" fill="#1c3040" stroke="#427775" />
            <path d="m170 340 262 152v18L170 359Z" fill="#152c36" stroke="#385f64" />
            <path d="m432 492 190-110v18L432 510Z" fill="#101f2e" stroke="#385f64" />
            <g transform="translate(385 232) rotate(-30) skewX(-10)">
              <rect x="-111" y="-157" width="222" height="292" fill="#141b2e" stroke={'url(#' + uid + 'portal)'} strokeWidth="12" />
              <rect x="-95" y="-141" width="190" height="260" fill={'url(#' + uid + 'glow)'} stroke="#a99cf5" strokeOpacity=".4" />
              <path d="M-88 113 88-135M-88-135 88 113" stroke="#a99cf5" strokeOpacity=".12" />
              <rect x="-80" y="-126" width="160" height="230" fill="none" stroke="#54e0d0" strokeDasharray="5 10" strokeOpacity=".4" />
            </g>
            <g stroke="#a99cf5" strokeWidth="1.5">
              <path d="m520 170 48-28 48 28-48 28Z" fill="#403e63" /><path d="m520 170 48 28v57l-48-28Z" fill="#252d48" /><path d="m568 198 48-28v57l-48 28Z" fill="#1e243d" />
            </g>
            <g stroke="#54e0d0" strokeWidth="1.5">
              <path d="m245 267 25-15 25 15-25 15Z" fill="#54e0d0" fillOpacity=".5" /><path d="m245 267 25 15v31l-25-15Z" fill="#204d50" /><path d="m270 282 25-15v31l-25 15Z" fill="#183a43" />
            </g>
            <path d="m305 374 20-12 20 12-20 12Z" fill="#e9edf5" /><path d="M325 362v-35" stroke="#e9edf5" strokeWidth="5" /><circle cx="325" cy="320" r="6" fill="#e9edf5" />
            <path d="m325 390 39 23 55-31" stroke="#54e0d0" strokeDasharray="5 6" fill="none" />
          </g>
          <g fill="#83a1ad" fontFamily="monospace" fontSize="12"><text x="55" y="85">AXIS / 02 → 03</text><text x="565" y="458">SPACE TRANSITION</text></g>
        </>}
        {kind === 'cell' && <>
          <g fill="none" stroke="#a99cf5"><ellipse cx="400" cy="270" rx="236" ry="142" strokeOpacity=".2" transform="rotate(-25 400 270)" /><ellipse cx="400" cy="270" rx="236" ry="142" strokeOpacity=".2" transform="rotate(25 400 270)" /><circle cx="400" cy="260" r="187" strokeDasharray="3 12" strokeOpacity=".35" /></g>
          <g className="art-float"><path d="M252 223c4-88 107-142 184-116 56 19 122 71 128 139 7 92-80 166-166 155-92-12-151-78-146-178Z" fill={'url(#' + uid + 'cell)'} stroke="#a99cf5" strokeWidth="2" /><path d="M276 222c-4-65 95-121 152-94 52 25 117 65 112 127-7 85-73 133-142 121-72-12-119-70-122-154Z" fill="none" stroke="#a99cf5" strokeOpacity=".35" /><ellipse cx="412" cy="253" rx="60" ry="72" fill="#7566b9" fillOpacity=".35" stroke="#b8a9ff" strokeWidth="2" /><ellipse cx="422" cy="245" rx="30" ry="40" fill="#a99cf5" fillOpacity=".2" /><g fill="#54e0d0" fillOpacity=".45" stroke="#54e0d0"><ellipse cx="318" cy="227" rx="20" ry="9" transform="rotate(35 318 227)" /><ellipse cx="477" cy="324" rx="23" ry="10" transform="rotate(-30 477 324)" /><circle cx="476" cy="190" r="10" /><circle cx="341" cy="322" r="7" /></g></g>
          <g fill="none" stroke="#54e0d0" strokeOpacity=".6"><path d="M485 213h116v-60h50M323 317H196v67h-46" /><circle cx="485" cy="213" r="4" /><circle cx="323" cy="317" r="4" /></g>
          <g fill="#b4a7e8" fontFamily="monospace" fontSize="12"><text x="55" y="85">MICRO / IMMERSION</text><text x="565" y="458">INTERACTION FIELD</text></g>
        </>}
        {kind === 'shooter' && <>
          <g fill="none" stroke="#e8bd7a" strokeOpacity=".25"><circle cx="400" cy="222" r="145" /><circle cx="400" cy="222" r="190" strokeDasharray="8 12" /><path d="M400 40v65M400 339v115M170 222h100M530 222h100" /></g>
          {Array.from({ length: 16 }, (_, i) => <g key={i} transform={'rotate(' + (i * 22.5) + ' 400 222)'}><path d="m395 65 5-15 5 15-5 8Z" fill="#e8bd7a" opacity=".8" /><path d="m397 103 3-10 3 10-3 6Z" fill="#a99cf5" opacity=".8" /></g>)}
          <g className="art-float"><path d="m400 155 44 59-44 44-44-44Z" fill="#443734" stroke="#e8bd7a" strokeWidth="2" /><path d="m400 180 21 33-21 22-21-22Z" fill="#e8bd7a" fillOpacity=".5" /><path d="m400 339 32 65-32-14-32 14Z" fill="#263f49" stroke="#54e0d0" strokeWidth="2" /><path d="M400 399v43" stroke="#54e0d0" strokeWidth="4" strokeDasharray="4 8" /></g>
          <g fill="#bda788" fontFamily="monospace" fontSize="12"><text x="55" y="85">PATTERN / SEQUENCE</text><text x="565" y="458">BULLET GEOMETRY</text></g>
        </>}
      </svg>
      <span className="art-caption"><span className="status-dot" /> CONCEPT VISUAL <span>임시 비주얼</span></span>
    </div>
  );
}
