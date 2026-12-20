/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsDown,
  Copy,
  ExternalLink,
  FileImage,
  Flame,
  Flower2,
  Heart,
  HelpCircle,
  Home,
  MapPin,
  MessageCircle,
  Minus,
  MousePointerClick,
  Navigation,
  Phone,
  Plus,
  RotateCcw,
  Share2,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

interface ColorSwatch {
  nameEn: string;
  nameMr: string;
  hex: string;
  textDark?: boolean;
}

interface FestivityItem {
  id: 'haldi' | 'vivaah' | 'mata-pujan';
  titleEn: string;
  titleMr: string;
  subtitleEn: string;
  subtitleMr: string;
  dateEn: string;
  dateMr: string;
  timeEn: string;
  timeMr: string;
  venueEn: string;
  venueMr: string;
  bgGradient: string;
  accentColor: string;
  swatches: ColorSwatch[];
}

// =============================================================================
// YOUTUBE BACKGROUND SONG SEGMENT (10s to 40s ENDLESS LOOP)
// =============================================================================
const YOUTUBE_SONG_ID = 'WE5X7YN8blU';
const SONG_START_SEC = 10;
const SONG_END_SEC = 40;

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    config: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { target: YTPlayerInstance; data: number }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

// =============================================================================
// OFFICIAL WEDDING DETAILS (UPDATED FROM ATTACHED INVITATION CARD)
// =============================================================================
const WEDDING = {
  targetIsoIST: '2027-02-11T12:31:00+05:30',
  tithiEn: 'Magh Shuddha 5, Shaka 1948',
  tithiMr: 'विवाह मिती माघ शु. ०५ शके १९४८',
  dateEn: 'Thursday, 11 February 2027 · 12:31 PM',
  dateMr: 'गुरुवार, दि. ११/०२/२०२७ · दुपारी १२:३१ वाजता',
  venueFull: 'Hanuman Mandir, Sawali, Tal. Kamalnagar, Dist. Bidar',
  venueMr: 'हनुमान मंदिर, सावळी, ता. कमलनगर, जि. बिदर',
  mapsDirectionsUrl: 'https://maps.app.goo.gl/jidwsz4LdbaHNfTK6',
  cardInsideImg: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_12.01.37_AM__1__dde2eb79.jpeg',
  cardCoverImg: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_12.01.37_AM_d075e0b3.jpeg',
  phones: ['8149525392', '9922397775'],
};

const FESTIVITIES: FestivityItem[] = [
  {
    id: 'haldi',
    titleEn: 'Haldi & Devkarya',
    titleMr: 'हळदी व देवकार्य',
    subtitleEn: 'Turmeric, Marigold & Auspicious Home Rituals',
    subtitleMr: 'हळद, देवकार्य आणि कौटुंबिक आनंदोत्सव',
    dateEn: 'Wednesday, 10 February 2027',
    dateMr: 'बुधवार, दि. १०/०२/२०२७',
    timeEn: 'At Home (Swagruhi)',
    timeMr: 'स्वगृही - सावळी',
    venueEn: 'Sawali, Tal. Kamalnagar, Dist. Bidar',
    venueMr: 'ता. कमलनगर, जि. बिदर',
    bgGradient:
      'linear-gradient(155deg, rgba(255,252,240,0.98) 0%, rgba(254,240,199,0.94) 55%, rgba(253,234,179,0.95) 100%)',
    accentColor: '#C98212',
    swatches: [
      { nameEn: 'Marigold', nameMr: 'झेंडू', hex: '#E89D24' },
      { nameEn: 'Turmeric', nameMr: 'हळद', hex: '#F5C542', textDark: true },
      { nameEn: 'Cream', nameMr: 'मलई', hex: '#FDF6E3', textDark: true },
    ],
  },
  {
    id: 'vivaah',
    titleEn: 'Shubh Vivaah',
    titleMr: 'शुभ विवाह',
    subtitleEn: 'Magh Shuddha 5, Shaka 1948',
    subtitleMr: 'माघ शु. ०५ शके १९४८ · शुभ मुहूर्त',
    dateEn: 'Thursday, 11 February 2027',
    dateMr: 'गुरुवार, दि. ११/०२/२०२७',
    timeEn: '12:31 PM Afternoon',
    timeMr: 'दुपारी १२:३१ वाजता',
    venueEn: 'Hanuman Mandir, Sawali, Kamalnagar, Bidar',
    venueMr: 'हनुमान मंदिर, सावळी, ता. कमलनगर, जि. बिदर',
    bgGradient:
      'linear-gradient(155deg, rgba(255,248,246,0.97) 0%, rgba(248,229,231,0.95) 55%, rgba(246,236,219,0.97) 100%)',
    accentColor: '#9B1B30',
    swatches: [
      { nameEn: 'Crimson', nameMr: 'किरमिजी', hex: '#9B1B30' },
      { nameEn: 'Ivory', nameMr: 'हस्तिदंती', hex: '#FAF5EB', textDark: true },
      { nameEn: 'Gold', nameMr: 'सोनेरी', hex: '#C9A24B' },
    ],
  },
  {
    id: 'mata-pujan',
    titleEn: 'Mehendi',
    titleMr: 'मेहंदी',
    subtitleEn: 'Henna Art, Color & Family Joy',
    subtitleMr: 'मेहंदीचे रंग व कौटुंबिक आनंदोत्सव',
    dateEn: 'Wednesday, 10 February 2027',
    dateMr: 'बुधवार, दि. १०/०२/२०२७',
    timeEn: 'At Home (Swagruhi)',
    timeMr: 'स्वगृही - सावळी',
    venueEn: 'Sawali, Tal. Kamalnagar, Dist. Bidar',
    venueMr: 'ता. कमलनगर, जि. बिदर',
    bgGradient:
      'linear-gradient(155deg, rgba(246,251,246,0.98) 0%, rgba(226,238,225,0.95) 55%, rgba(244,239,224,0.97) 100%)',
    accentColor: '#2D5A3D',
    swatches: [
      { nameEn: 'Mehendi', nameMr: 'मेहंदी हिरवा', hex: '#2D5A3D' },
      { nameEn: 'Sage', nameMr: 'सेज हिरवा', hex: '#8CA88E' },
      { nameEn: 'Gold', nameMr: 'सोनेरी', hex: '#C9A24B' },
    ],
  },
];

const PAGES = [
  { id: 'invite', labelEn: 'Invite', labelMr: 'निमंत्रण', icon: Home },
  { id: 'date', labelEn: 'Muhurat', labelMr: 'मुहूर्त', icon: Calendar },
  { id: 'events', labelEn: 'Events', labelMr: 'सोहळे', icon: Sparkles },
  { id: 'varmala', labelEn: 'Varmala', labelMr: 'वरमाला', icon: Flame },
  { id: 'family', labelEn: 'Family', labelMr: 'परिवार', icon: Users },
  { id: 'venue', labelEn: 'Venue', labelMr: 'विवाहस्थळ', icon: MapPin },
  { id: 'thanks', labelEn: 'Regards', labelMr: 'आपले नम्र', icon: Heart },
] as const;

const FAMILY_HOSTS = [
  'गं.भा. गंगाबाई कै. शंकरराव दत्तु तेलंगे',
  'गं.भा. अनुसयाबाई कै. धोंडीबा दत्तु तेलंगे',
];

const FAMILY_MEMBERS = [
  'गं.भा. शेषाबाई कै. राजेंद्रराव शंकरराव तेलंगे',
  'सौ. अंजनाबाई · श्री. कडाजी शंकरराव तेलंगे',
  'कै. संगिताबाई · श्री. धनाजी शंकरराव तेलंगे',
  'सौ. उषा · श्री. दिलीप धोंडीबा तेलंगे',
  'सौ. आशा · श्री. शिवाजी धोंडीबा तेलंगे',
  'सौ. अंजना · श्री. तानाजी धोंडीबा तेलंगे',
  'सौ. सौंदर्या · श्री. अमोल कडाजी तेलंगे',
  'सौ. आकांक्षा · श्री. बालाजी धनाजी तेलंगे',
];

const SENDERS = [
  'श्री. अनंतराव दामोदर बाचीपळे',
  'श्री. ज्ञानोबा गोविंदराव पांचावरे',
  'श्री. रमेश विठ्ठलराव मडिवाळ',
  'श्री. देविदास वैजीनाथ मडिवाळ',
  'श्री. सोपान रघुनाथ तेलंगे',
];

// =============================================================================
// SUBTLE TACTILE WEDDING AUDIO SFX (FALLBACK FLUTE IF YOUTUBE BLOCKED)
// =============================================================================
class SubtleWeddingSfx {
  private ctx: AudioContext | null = null;
  private muted = false;
  private noiseBuffer: AudioBuffer | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    if (!this.noiseBuffer && this.ctx) {
      const len = this.ctx.sampleRate * 1.2;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  private playSilkWhoosh(ctx: AudioContext, duration = 0.55, volume = 0.045) {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const start = ctx.currentTime;
    filter.frequency.setValueAtTime(340, start);
    filter.frequency.exponentialRampToValueAtTime(1600, start + duration * 0.45);
    filter.frequency.exponentialRampToValueAtTime(520, start + duration);
    filter.Q.value = 1.6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(volume, start + duration * 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(start);
    src.stop(start + duration + 0.04);
  }

  private playBell(ctx: AudioContext, freq: number, offset = 0, dur = 1.8, vol = 0.05) {
    const start = ctx.currentTime + offset;
    [1, 2.0, 2.756].forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * ratio, start);
      const peak = vol * (idx === 0 ? 1 : idx === 1 ? 0.3 : 0.16);
      const decay = dur / (1 + idx * 0.55);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(peak, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, start + decay);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + decay + 0.04);
    });
  }

  private playFluteNote(ctx: AudioContext, freq: number, offset: number, dur: number, vol = 0.08) {
    const start = ctx.currentTime + offset;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + 0.08);
    g.gain.setValueAtTime(vol * 0.85, start + dur * 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.06);
  }

  public playOpenShimmer() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playSilkWhoosh(ctx, 0.85, 0.05);
    this.playBell(ctx, 523.25, 0.05, 1.8, 0.04);
  }

  public playFallbackFlute() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    [523.25, 659.25, 783.99, 880, 783.99, 659.25, 587.33, 523.25].forEach((f, i) => {
      this.playFluteNote(ctx, f, i * 0.42, 0.56, 0.075);
    });
  }

  public playAntarpatChime() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playSilkWhoosh(ctx, 0.6, 0.045);
    this.playBell(ctx, 659.25, 0.06, 1.8, 0.048);
  }

  public playAkshataBurst() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playBell(ctx, f, i * 0.09, 1.6, 0.032);
    });
  }

  public playTap() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playBell(ctx, 880, 0, 0.8, 0.028);
  }
}

const sfx = new SubtleWeddingSfx();

// =============================================================================
// HOOKS
// =============================================================================
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

function useTilt3D(maxDeg = 7, disabled = false) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35 });

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (disabled) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      setTilt({
        rx: (0.5 - py) * 2 * maxDeg,
        ry: (px - 0.5) * 2 * maxDeg,
        gx: px * 100,
        gy: py * 100,
      });
    },
    [disabled, maxDeg]
  );

  const onPointerLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35 });
  }, []);

  return { tilt, onPointerMove, onPointerLeave };
}

// =============================================================================
// INLINE SVG ROYAL INDIAN ARTWORK
// =============================================================================
function MarigoldToran({ className = '' }: { className?: string }) {
  const swags = [0, 72, 144, 216, 288];
  return (
    <svg
      viewBox="0 0 360 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`animate-toran pointer-events-none ${className}`}
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <line x1="0" y1="3" x2="360" y2="3" stroke="#C49A45" strokeWidth="1.4" />
      {swags.map((sx) => (
        <g key={sx} transform={`translate(${sx}, 0)`}>
          <path d="M18 4 C14 14 14 22 18 28 C22 22 22 14 18 4 Z" fill="#5D8256" fillOpacity="0.88" />
          <path d="M36 4 C31 15 31 25 36 33 C41 25 41 15 36 4 Z" fill="#4A7044" fillOpacity="0.92" />
          <path d="M54 4 C50 14 50 22 54 28 C58 22 58 14 54 4 Z" fill="#5D8256" fillOpacity="0.88" />
          <path d="M0 4 Q36 28 72 4" stroke="#E0A52E" strokeWidth="1" fill="none" opacity="0.7" />
          <circle cx="0" cy="6" r="4.5" fill="#E89D24" />
          <circle cx="14" cy="14" r="3.6" fill="#F5C542" />
          <circle cx="26" cy="20" r="3.8" fill="#E89D24" />
          <circle cx="36" cy="22" r="4.6" fill="#D94B43" />
          <circle cx="36" cy="22" r="1.8" fill="#FFF3C4" />
          <circle cx="46" cy="20" r="3.8" fill="#E89D24" />
          <circle cx="58" cy="14" r="3.6" fill="#F5C542" />
          <line x1="36" y1="26" x2="36" y2="34" stroke="#C49A45" strokeWidth="0.9" />
          <circle cx="36" cy="36" r="2.6" fill="#E5C268" stroke="#9B6E1B" strokeWidth="0.6" />
        </g>
      ))}
    </svg>
  );
}

function BrassDiya({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="32" cy="22" r="18" fill="#FFD36B" fillOpacity="0.28" className="animate-aura" />
      <g className="animate-flame">
        <path d="M32 8 C26 17 24 24 32 30 C40 24 38 17 32 8 Z" fill="#FF9F29" />
        <path d="M32 14 C29 19 28 24 32 28 C36 24 35 19 32 14 Z" fill="#FFF2A8" />
      </g>
      <path d="M12 34 Q32 30 52 34 C49 46 42 50 32 50 C22 50 15 46 12 34 Z" fill="#D6A440" stroke="#8C621B" strokeWidth="1.2" />
      <ellipse cx="32" cy="34" rx="20" ry="4" fill="#F0CE7D" stroke="#8C621B" strokeWidth="1" />
      <rect x="24" y="50" width="16" height="4" rx="2" fill="#A67824" />
      <ellipse cx="32" cy="56" rx="14" ry="2.2" fill="#C49A45" fillOpacity="0.55" />
    </svg>
  );
}

function GoldArchFrame({
  className = '',
  strokeWidth = 1.4,
  idSuffix = 'main',
}: {
  className?: string;
  strokeWidth?: number;
  idSuffix?: string;
}) {
  const gradMain = `archGoldMain_${idSuffix}`;
  const gradSoft = `archGoldSoft_${idSuffix}`;
  return (
    <svg viewBox="0 0 360 600" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <linearGradient id={gradMain} x1="0" y1="0" x2="360" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EBD296" />
          <stop offset="28%" stopColor="#B88B31" />
          <stop offset="52%" stopColor="#F0DBA2" />
          <stop offset="78%" stopColor="#A67B28" />
          <stop offset="100%" stopColor="#E5C882" />
        </linearGradient>
        <linearGradient id={gradSoft} x1="360" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C49A45" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#E9CE8E" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#9D7426" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="344" height="584" rx="18" stroke={`url(#${gradSoft})`} strokeWidth="0.9" />
      <path
        d="M28 574 L28 214 C28 168 48 134 78 112 C96 99 102 84 114 73 C132 57 158 46 180 28 C202 46 228 57 246 73 C258 84 264 99 282 112 C312 134 332 168 332 214 L332 574 Z"
        stroke={`url(#${gradMain})`}
        strokeWidth={strokeWidth}
      />
      <path
        d="M38 564 L38 218 C38 176 56 144 84 124 C102 111 108 97 120 86 C136 72 160 62 180 44 C200 62 224 72 240 86 C252 97 258 111 276 124 C304 144 322 176 322 218 L322 564 Z"
        stroke={`url(#${gradSoft})`}
        strokeWidth="0.9"
        strokeDasharray="3 4"
      />
      <circle cx="180" cy="18" r="3" fill="#C49A45" />
      <path d="M168 28 Q180 12 192 28" stroke={`url(#${gradMain})`} strokeWidth="1.2" fill="none" />
      <circle cx="28" cy="574" r="2.2" fill="#C49A45" />
      <circle cx="332" cy="574" r="2.2" fill="#C49A45" />
    </svg>
  );
}

function MandalaSvg({ className = '', opacity = 0.3 }: { className?: string; opacity?: number }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ opacity }} aria-hidden="true">
      <circle cx="120" cy="120" r="110" stroke="#C49A45" strokeWidth="0.9" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="96" stroke="#C49A45" strokeWidth="0.8" />
      <circle cx="120" cy="120" r="66" stroke="#B38731" strokeWidth="0.9" />
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <path d="M120 22 C131 44 132 62 120 76 C108 62 109 44 120 22 Z" stroke="#C49A45" strokeWidth="1" fill="#F4D8E0" fillOpacity="0.22" />
          <circle cx="120" cy="14" r="2.2" fill="#C49A45" />
        </g>
      ))}
      {innerPetals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <path d="M120 62 C128 76 128 92 120 102 C112 92 112 76 120 62 Z" stroke="#B38731" strokeWidth="1" fill="#E6DAEE" fillOpacity="0.28" />
        </g>
      ))}
      <circle cx="120" cy="120" r="22" stroke="#C49A45" strokeWidth="1" strokeDasharray="2 3" />
    </svg>
  );
}

function RoseCluster({
  className = '',
  flip = false,
  tone = 'blush',
}: {
  className?: string;
  flip?: boolean;
  tone?: 'blush' | 'lavender';
}) {
  const outer = tone === 'blush' ? '#EAB9C6' : '#D5C3E6';
  const mid = tone === 'blush' ? '#F3CFD8' : '#E5D8F2';
  const inner = tone === 'blush' ? '#DC98AC' : '#B99ED4';
  const bud = tone === 'blush' ? '#D48AA0' : '#B094CC';

  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true">
      <path d="M52 68 C32 54 16 40 10 22 C28 24 44 40 52 68 Z" fill="#A4B7A0" fillOpacity="0.68" />
      <path d="M58 76 C68 50 86 30 108 26 C98 48 80 68 58 76 Z" fill="#96AD93" fillOpacity="0.62" />
      <path d="M46 78 C24 76 10 86 8 102 C28 100 42 92 46 78 Z" fill="#B2C2AD" fillOpacity="0.65" />
      <path d="M64 82 C78 96 98 104 114 96 C100 84 82 78 64 82 Z" fill="#9FB49B" fillOpacity="0.6" />
      <g transform="translate(56, 68)">
        <ellipse cx="-14" cy="-6" rx="16" ry="13" transform="rotate(-24 -14 -6)" fill={outer} fillOpacity="0.92" />
        <ellipse cx="14" cy="-4" rx="16" ry="13" transform="rotate(26 14 -4)" fill={outer} fillOpacity="0.9" />
        <ellipse cx="0" cy="13" rx="17" ry="13" fill={mid} fillOpacity="0.94" />
        <ellipse cx="0" cy="-14" rx="14" ry="11" fill={mid} fillOpacity="0.95" />
        <circle cx="0" cy="0" r="13.5" fill={inner} fillOpacity="0.72" />
        <path d="M-8 -2 C-6 -10 7 -9 8 -1 C9 6 -1 10 -6 4 C-9 0 -4 -5 2 -3 C5 -1 4 3 0 3" stroke="#FCF8F2" strokeWidth="1.25" strokeLinecap="round" fill="none" opacity="0.85" />
      </g>
      <g transform="translate(28, 72) scale(0.62)">
        <circle cx="-8" cy="-4" r="11" fill="#FBF6EF" />
        <circle cx="8" cy="-3" r="11" fill="#F6ECE1" />
        <circle cx="0" cy="8" r="11" fill="#FBF6EF" />
        <circle cx="0" cy="0" r="7" fill="#EAD7B5" />
      </g>
      <g transform="translate(88, 56) scale(0.55)">
        <ellipse cx="0" cy="0" rx="11" ry="14" transform="rotate(25)" fill={bud} fillOpacity="0.88" />
        <ellipse cx="-2" cy="-2" rx="6" ry="9" transform="rotate(25)" fill="#FCF5F6" fillOpacity="0.65" />
      </g>
    </svg>
  );
}

function LotusEmblem({ className = 'w-12 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 46" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M40 6 C32 16 32 28 40 36 C48 28 48 16 40 6 Z" stroke="#C49A45" strokeWidth="1.4" fill="#FCF8F2" fillOpacity="0.7" />
      <path d="M40 35 C27 31 20 20 23 11 C31 15 36 25 40 35 Z" stroke="#C49A45" strokeWidth="1.2" fill="#F8E5EA" fillOpacity="0.6" />
      <path d="M40 35 C53 31 60 20 57 11 C49 15 44 25 40 35 Z" stroke="#C49A45" strokeWidth="1.2" fill="#ECE3F5" fillOpacity="0.6" />
      <path d="M39 36 C24 37 12 31 9 22 C19 22 30 28 39 36 Z" stroke="#B38731" strokeWidth="1.1" fill="none" />
      <path d="M41 36 C56 37 68 31 71 22 C61 22 50 28 41 36 Z" stroke="#B38731" strokeWidth="1.1" fill="none" />
      <path d="M18 41 Q40 35 62 41" stroke="#C49A45" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="40" cy="42" r="1.8" fill="#C49A45" />
    </svg>
  );
}

function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[68px] bg-gradient-to-r from-transparent via-[#C49A45]/60 to-[#C49A45]/80" />
      <svg viewBox="0 0 18 18" className="w-3 h-3 text-[#C49A45] shrink-0" fill="currentColor">
        <path d="M9 1L11.2 6.8L17 9L11.2 11.2L9 17L6.8 11.2L1 9L6.8 6.8L9 1Z" />
      </svg>
      <div className="h-px flex-1 max-w-[68px] bg-gradient-to-l from-transparent via-[#C49A45]/60 to-[#C49A45]/80" />
    </div>
  );
}

function FestivityArtwork({ id, accent }: { id: FestivityItem['id']; accent: string }) {
  if (id === 'vivaah') {
    return (
      <svg viewBox="0 0 100 84" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
        <circle cx="50" cy="42" r="32" stroke={accent} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" />
        <path d="M50 32 C38 22 28 24 22 30 C32 34 40 34 50 32 Z" fill="#6F8E6B" fillOpacity="0.72" />
        <path d="M50 32 C62 22 72 24 78 30 C68 34 60 34 50 32 Z" fill="#6F8E6B" fillOpacity="0.72" />
        <path d="M50 30 C44 18 44 12 50 8 C56 12 56 18 50 30 Z" fill="#5A7A57" fillOpacity="0.78" />
        <ellipse cx="50" cy="28" rx="9" ry="7.5" fill="#9E6C40" />
        <path d="M36 36 Q50 33 64 36 C69 48 66 64 56 68 L44 68 C34 64 31 48 36 36 Z" fill="#C9A24B" fillOpacity="0.88" stroke={accent} strokeWidth="1.2" />
        <ellipse cx="50" cy="36" rx="14" ry="3.2" fill="#E8CE88" stroke={accent} strokeWidth="1" />
        <circle cx="50" cy="51" r="4.5" fill={accent} fillOpacity="0.88" />
        <circle cx="50" cy="51" r="1.8" fill="#FAF5EB" />
        <rect x="38" y="68" width="24" height="4" rx="2" fill={accent} fillOpacity="0.75" />
      </svg>
    );
  }
  if (id === 'haldi') {
    return (
      <svg viewBox="0 0 100 84" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
        <circle cx="50" cy="42" r="32" stroke="#E89D24" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 4" />
        <path d="M16 14 Q50 34 84 14" stroke="#C98212" strokeWidth="1" strokeOpacity="0.45" />
        {[24, 34, 44, 56, 66, 76].map((x, idx) => {
          const y = idx === 0 || idx === 5 ? 18 : idx === 1 || idx === 4 ? 23 : 26;
          return <circle key={x} cx={x} cy={y} r={idx % 2 === 0 ? 4.2 : 3.5} fill={idx % 2 === 0 ? '#E89D24' : '#F5C542'} />;
        })}
        <path d="M24 48 C24 62 34 70 50 70 C66 70 76 62 76 48 Z" fill="#D9A83E" stroke={accent} strokeWidth="1.2" />
        <ellipse cx="50" cy="48" rx="26" ry="7" fill="#FDF3D1" stroke="#C98212" strokeWidth="1.1" />
        <circle cx="40" cy="48" r="5" fill="#E89D24" />
        <circle cx="50" cy="46" r="5.8" fill="#F5C542" />
        <circle cx="60" cy="48" r="4.8" fill="#E89D24" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 84" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
      <circle cx="50" cy="42" r="32" stroke={accent} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" />
      <path d="M50 14 C68 20 74 42 58 60 C52 67 44 68 38 64 C24 54 30 26 50 14 Z" stroke={accent} strokeWidth="1.4" fill="#8CA88E" fillOpacity="0.26" />
      <path d="M50 22 C61 27 65 42 54 54 C49 59 43 60 40 57 C32 50 36 30 50 22 Z" stroke="#C9A24B" strokeWidth="1.1" fill="none" />
      <circle cx="48" cy="43" r="6" fill={accent} fillOpacity="0.72" />
      <circle cx="48" cy="43" r="2.2" fill="#FAF5EB" />
    </svg>
  );
}

function VarmalaStageSvg({ showering }: { showering: boolean }) {
  return (
    <svg viewBox="0 0 320 218" className="w-full max-w-[300px] h-48 mx-auto overflow-visible" fill="none" aria-hidden="true">
      {/* Glowing sacred mandap backdrop halo */}
      <defs>
        <radialGradient id="varmalaHalo" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFE9B5" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#F4D3E0" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F4D3E0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brideSaree" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C82852" />
          <stop offset="100%" stopColor="#8A1031" />
        </linearGradient>
        <linearGradient id="groomSherwani" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="100%" stopColor="#EFE0C6" />
        </linearGradient>
      </defs>

      <circle cx="160" cy="96" r="88" fill="url(#varmalaHalo)" className="animate-aura" />

      {/* Ornate gold mandap arch & marigold toran drape */}
      <path d="M22 200 L22 86 C22 36 82 14 160 10 C238 14 298 36 298 86 L298 200" stroke="#C49A45" strokeWidth="2.4" fill="none" />
      <path d="M34 200 L34 90 C34 48 88 28 160 24 C232 28 286 48 286 90 L286 200" stroke="#E4C476" strokeWidth="1.1" strokeDasharray="4 4" />
      <path d="M28 60 Q94 84 160 28 Q226 84 292 60" stroke="#E89D24" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.72" />
      <path d="M28 66 Q94 90 160 34 Q226 90 292 66" stroke="#D96B84" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" fill="none" opacity="0.85" />

      {/* Soft rose petal floor stage */}
      <ellipse cx="160" cy="196" rx="124" ry="11" fill="#EAB8C7" fillOpacity="0.45" />
      <circle cx="72" cy="194" r="3" fill="#D94B67" opacity="0.65" />
      <circle cx="248" cy="193" r="3.2" fill="#E89D24" opacity="0.65" />
      <circle cx="104" cy="201" r="2.4" fill="#C5A3DE" opacity="0.75" />
      <circle cx="216" cy="200" r="2.6" fill="#D94B67" opacity="0.6" />

      {/* Animated floating love heart between bride and groom */}
      <g className="animate-varmala-heart">
        <path
          d="M160 68 C160 61 150 58 150 66 C150 72 160 77 160 77 C160 77 170 72 170 66 C170 58 160 61 160 68 Z"
          fill={showering ? '#E8264E' : '#C91A40'}
        />
      </g>

      {/* BRIDE (Left) — gently bows & places rose-jasmine varmala around groom's neck */}
      <g className="animate-bride-bow">
        {/* Flowing lavender-blush translucent dupatta behind */}
        <path d="M100 66 C78 96 68 134 72 178 L112 176 L112 96 Z" fill="#E5C9DC" fillOpacity="0.78" />
        {/* Rich crimson & gold embroidered lehenga */}
        <path d="M98 118 L126 118 L142 192 L76 192 Z" fill="url(#brideSaree)" stroke="#C49A45" strokeWidth="1.2" />
        <path d="M80 183 L139 183" stroke="#F0D07D" strokeWidth="2.8" strokeDasharray="5 3" />
        {/* Blouse & golden pallu sash */}
        <path d="M98 92 C98 86 122 86 124 92 L126 120 L98 120 Z" fill="#A61A3E" stroke="#E0BC6B" strokeWidth="0.9" />
        <path d="M100 94 L125 118" stroke="#EED082" strokeWidth="3.5" strokeOpacity="0.9" />
        {/* Neck */}
        <rect x="107" y="80" width="8" height="10" rx="3" fill="#EFC2A0" />
        {/* Head & graceful side profile looking lovingly right */}
        <circle cx="111" cy="68" r="14" fill="#F2C8A8" />
        {/* Hair & jasmine gajra bun */}
        <path d="M97 66 C97 53 116 50 124 62 C116 58 106 59 101 69 C98 73 97 70 97 66 Z" fill="#2A1420" />
        <circle cx="94" cy="68" r="7.5" fill="#2A1420" />
        <path d="M98 60 C92 63 92 72 98 75" stroke="#FFF9EE" strokeWidth="2.8" strokeDasharray="2 2.4" strokeLinecap="round" fill="none" />
        {/* Maang tikka & bindi */}
        <circle cx="121" cy="62" r="1.7" fill="#E8B949" />
        <circle cx="122" cy="66" r="1.3" fill="#B81D3D" />
        {/* Gentle happy closed-smile eye & rosy cheek */}
        <path d="M116 69 Q119 67 121 69" stroke="#3B1E28" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <circle cx="118" cy="73" r="2.2" fill="#E88A9A" fillOpacity="0.45" />
        <path d="M119 76 Q122 78 124 75" stroke="#9B2340" strokeWidth="1.1" strokeLinecap="round" fill="none" />
        {/* Gold jhumka earring */}
        <circle cx="107" cy="74" r="2.1" fill="#E0B44E" />

        {/* Placed varmala resting around bride's neck (appears after groom puts it on) */}
        <g className="animate-garland-bride-neck">
          <path d="M101 89 Q112 118 123 89" stroke="#E89D24" strokeWidth="4.8" strokeLinecap="round" fill="none" />
          <path d="M101 89 Q112 118 123 89" stroke="#DF4E6C" strokeWidth="2.1" strokeDasharray="2.5 5" strokeLinecap="round" fill="none" />
          <circle cx="112" cy="112" r="2.6" fill="#C91A40" />
        </g>

        {/* Animated Bride Arm raising & placing floral varmala around groom's neck */}
        <g className="animate-bride-arm">
          <path d="M118 98 L142 104" stroke="#F2C8A8" strokeWidth="6" strokeLinecap="round" />
          <path d="M135 101 L139 103" stroke="#E8B949" strokeWidth="2.4" />
          {/* Crimson-and-jasmine garland loop held in her hands */}
          <path d="M139 104 C135 126 154 134 158 112" stroke="#D93B60" strokeWidth="5.2" strokeLinecap="round" fill="none" />
          <path d="M139 104 C135 126 154 134 158 112" stroke="#FFF6E8" strokeWidth="2.1" strokeDasharray="2 5.2" strokeLinecap="round" fill="none" />
          <circle cx="147" cy="127" r="3" fill="#E89D24" />
        </g>
      </g>

      {/* GROOM (Right) — gently bows & places marigold-rose varmala around bride's neck */}
      <g className="animate-groom-bow">
        {/* Royal ivory sherwani & gold buttons */}
        <path d="M196 90 C200 84 222 84 226 90 L232 162 L188 162 Z" fill="url(#groomSherwani)" stroke="#C49A45" strokeWidth="1.2" />
        <path d="M192 162 L228 162 L224 192 L196 192 Z" fill="#F4E9D6" stroke="#D5BC8A" strokeWidth="1" />
        {/* Royal crimson-gold stole draped across shoulder */}
        <path d="M222 92 L192 138" stroke="#9B1B30" strokeWidth="6.5" strokeLinecap="round" opacity="0.88" />
        <path d="M222 92 L192 138" stroke="#E8C670" strokeWidth="1.2" strokeDasharray="3 3" strokeLinecap="round" />
        <circle cx="210" cy="108" r="1.4" fill="#C49A45" />
        <circle cx="210" cy="120" r="1.4" fill="#C49A45" />
        <circle cx="210" cy="132" r="1.4" fill="#C49A45" />
        {/* Neck */}
        <rect x="205" y="77" width="9" height="10" rx="3" fill="#E9B892" />
        {/* Head facing lovingly left */}
        <circle cx="209" cy="64" r="14.5" fill="#EFC09B" />
        {/* Royal crimson turban / safa with gold kalgi */}
        <path d="M194 60 C193 43 226 42 227 59 C220 55 204 55 194 60 Z" fill="#A3193B" stroke="#D9B04C" strokeWidth="1.1" />
        <path d="M196 55 Q211 49 225 56" stroke="#EED082" strokeWidth="1.5" fill="none" />
        <path d="M204 46 L199 35 L208 42 Z" fill="#EED082" stroke="#9A6D1D" strokeWidth="0.6" />
        <circle cx="205" cy="47" r="2.2" fill="#FFF3CE" />
        {/* Hair & beard silhouette */}
        <path d="M217 61 C222 65 221 75 212 77 C216 74 218 69 217 61 Z" fill="#2A1420" opacity="0.88" />
        {/* Warm smiling eye */}
        <path d="M200 66 Q203 64 205 66" stroke="#3B1E28" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path d="M197 72 Q200 74 203 72" stroke="#7A3224" strokeWidth="1.2" strokeLinecap="round" fill="none" />

        {/* Placed varmala resting around groom's neck (appears after bride puts it on) */}
        <g className="animate-garland-groom-neck">
          <path d="M198 86 Q210 120 222 86" stroke="#D93B60" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M198 86 Q210 120 222 86" stroke="#FFF6E8" strokeWidth="2.1" strokeDasharray="2.5 5" strokeLinecap="round" fill="none" />
          <circle cx="210" cy="112" r="2.8" fill="#E89D24" />
        </g>

        {/* Animated Groom Arm raising & placing marigold-rose varmala around bride's neck */}
        <g className="animate-groom-arm">
          <path d="M202 98 L178 104" stroke="#EFC09B" strokeWidth="6.2" strokeLinecap="round" />
          <path d="M185 101 L181 103" stroke="#E8B949" strokeWidth="2.4" />
          {/* Marigold-and-rose garland loop held in his hands */}
          <path d="M181 104 C185 126 166 134 162 112" stroke="#E89D24" strokeWidth="5.2" strokeLinecap="round" fill="none" />
          <path d="M181 104 C185 126 166 134 162 112" stroke="#D93B60" strokeWidth="2.2" strokeDasharray="2 5.2" strokeLinecap="round" fill="none" />
          <circle cx="173" cy="127" r="3" fill="#C91A40" />
        </g>
      </g>

      {/* Center Sacred Havan Kund Fire */}
      <g transform="translate(160, 184) scale(0.76)">
        <circle cx="0" cy="-22" r="24" fill="#FFB84D" fillOpacity="0.28" className="animate-aura" />
        <g className="animate-flame">
          <path d="M0 -42 C-12 -24 -14 -10 0 -2 C14 -10 12 -24 0 -42 Z" fill="#F46B2A" />
          <path d="M0 -34 C-8 -20 -9 -10 0 -3 C9 -10 8 -20 0 -34 Z" fill="#FFC542" />
          <path d="M0 -24 C-4 -15 -4 -9 0 -4 C4 -9 4 -15 0 -24 Z" fill="#FFF5C2" />
        </g>
        <polygon points="-28,-4 28,-4 22,10 -22,10" fill="#B66A36" stroke="#7A401B" strokeWidth="1" />
        <polygon points="-34,10 34,10 30,20 -30,20" fill="#9E5728" stroke="#6E3815" strokeWidth="1" />
      </g>

      {/* Subtle GIF-like floating blessing petals */}
      <circle cx="132" cy="48" r="2.6" fill="#E8849C" className="animate-sparkle-float" />
      <circle cx="188" cy="46" r="2.4" fill="#E8B242" className="animate-sparkle-float" style={{ animationDelay: '0.8s' }} />
      <circle cx="160" cy="40" r="2.2" fill="#C8A2DF" className="animate-sparkle-float" style={{ animationDelay: '1.5s' }} />
    </svg>
  );
}

// =============================================================================
// 3D FLOATING ROSE PETALS, AKSHATA & BURST CANVAS
// =============================================================================
interface PetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  rotSpeed: number;
  tiltPhase: number;
  tiltSpeed: number;
  swayPhase: number;
  swayAmp: number;
  color: string;
  alpha: number;
  kind: 'petal' | 'mote' | 'akshata';
  isBurst?: boolean;
  life?: number;
  maxLife?: number;
}

function PetalsCanvas({
  className = '',
  count = 24,
  mode = 'invite',
  burstSignal = 0,
}: {
  className?: string;
  count?: number;
  mode?: 'invite' | 'ambient';
  burstSignal?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<PetalParticle[]>([]);
  const dimsRef = useRef({ w: 400, h: 800 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (burstSignal === 0 || reducedMotion) return;
    const { w, h } = dimsRef.current;
    const cx = w * 0.5;
    const cy = h * 0.36;
    const burstColors = ['#F2B8C9', '#E68FA8', '#DEC7F2', '#E8C56E', '#F4B942', '#FFF3E4'];
    for (let i = 0; i < 64; i++) {
      const angle = (Math.PI * 2 * i) / 64 + (Math.random() - 0.5) * 0.35;
      const speed = 1.6 + Math.random() * 4.6;
      const roll = Math.random();
      const kind: PetalParticle['kind'] = roll < 0.3 ? 'mote' : roll < 0.6 ? 'akshata' : 'petal';
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: kind === 'mote' ? 2 + Math.random() * 2.2 : kind === 'akshata' ? 3.5 + Math.random() * 2 : 6 + Math.random() * 6.5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.16,
        tiltPhase: Math.random() * Math.PI * 2,
        tiltSpeed: 0.08 + Math.random() * 0.08,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.25,
        color: kind === 'mote' ? '#E5BF64' : kind === 'akshata' ? (Math.random() < 0.5 ? '#F7D05A' : '#FCE8B2') : burstColors[Math.floor(Math.random() * burstColors.length)],
        alpha: 0.96,
        kind,
        isBurst: true,
        life: 0,
        maxLife: 115 + Math.random() * 65,
      });
    }
  }, [burstSignal, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;

    const palette = mode === 'invite' ? ['#F2C6D2', '#E8B0C1', '#E2D4EF', '#FBF2E9', '#ECCED8'] : ['#EAB9C6', '#D4C1E6', '#E5C67D', '#F5E4E9'];

    const createParticle = (randomY: boolean): PetalParticle => {
      const { w, h } = dimsRef.current;
      const roll = Math.random();
      const kind: PetalParticle['kind'] = roll < 0.34 ? 'mote' : roll < 0.48 ? 'akshata' : 'petal';
      return {
        x: Math.random() * (w || 400),
        y: randomY ? Math.random() * (h || 800) : -18 - Math.random() * 55,
        vx: (Math.random() - 0.5) * 0.28,
        vy: kind === 'mote' ? 0.16 + Math.random() * 0.22 : 0.38 + Math.random() * 0.55,
        size: kind === 'mote' ? 1.4 + Math.random() * 1.8 : kind === 'akshata' ? 3 + Math.random() * 1.6 : 5.5 + Math.random() * 6.5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
        tiltPhase: Math.random() * Math.PI * 2,
        tiltSpeed: 0.02 + Math.random() * 0.03,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.35 + Math.random() * 0.55,
        color: kind === 'mote' ? '#D8B15B' : kind === 'akshata' ? '#F3C859' : palette[Math.floor(Math.random() * palette.length)],
        alpha: kind === 'mote' ? 0.36 + Math.random() * 0.42 : mode === 'invite' ? 0.56 + Math.random() * 0.26 : 0.28 + Math.random() * 0.2,
        kind,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      dimsRef.current = { w: rect.width, h: rect.height };
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particlesRef.current.length === 0) {
        for (let i = 0; i < count; i++) particlesRef.current.push(createParticle(true));
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const drawParticle = (p: PetalParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      if (p.kind === 'mote') {
        ctx.globalAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.tiltPhase));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'akshata') {
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.85, p.size * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const flipScale = 0.25 + 0.75 * Math.abs(Math.cos(p.tiltPhase));
        ctx.rotate(p.rot);
        ctx.scale(1, flipScale);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.55, p.size * 0.85, p.size * 0.7, 0, p.size * 0.95);
        ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.7, -p.size * 0.95, -p.size * 0.55, 0, -p.size);
        ctx.fill();
      }
      ctx.restore();
    };

    const tick = () => {
      const { w, h } = dimsRef.current;
      ctx.clearRect(0, 0, w, h);
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        if (!reducedMotion) {
          if (p.isBurst) {
            p.life = (p.life ?? 0) + 1;
            p.vy += 0.055;
            p.vx *= 0.985;
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.rotSpeed;
            p.tiltPhase += p.tiltSpeed;
            const ratio = (p.life ?? 0) / (p.maxLife ?? 120);
            p.alpha = Math.max(0, 1 - ratio * ratio);
            if (p.life >= (p.maxLife ?? 120) || p.y > h + 30) {
              list.splice(i, 1);
              continue;
            }
          } else {
            p.swayPhase += 0.015;
            p.tiltPhase += p.tiltSpeed;
            p.rot += p.rotSpeed;
            p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp * 0.55;
            p.y += p.vy;
            if (p.y > h + 24 || p.x < -30 || p.x > w + 30) list[i] = createParticle(false);
          }
        }
        drawParticle(list[i]);
      }
      if (!reducedMotion) rafId = window.requestAnimationFrame(tick);
    };

    tick();
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [count, mode, reducedMotion]);

  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}

// =============================================================================
// FIRST SCREEN: BILINGUAL "WELCOME TO THE MARRIAGE" 3D ANTARPAT GATEFOLD
// =============================================================================
function TempleBell({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 74" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <line x1="18" y1="0" x2="18" y2="28" stroke="#C49A45" strokeWidth="1.4" strokeDasharray="2 2" />
      <circle cx="18" cy="29" r="3.2" fill="#E8C872" stroke="#8C621B" strokeWidth="1" />
      <path d="M18 32 C10 34 8 44 6 54 Q18 59 30 54 C28 44 26 34 18 32 Z" fill="url(#bellGold)" stroke="#8A5E18" strokeWidth="1" />
      <defs>
        <linearGradient id="bellGold" x1="6" y1="32" x2="30" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E1A4" />
          <stop offset="45%" stopColor="#C99A3B" />
          <stop offset="100%" stopColor="#8E6319" />
        </linearGradient>
      </defs>
      <path d="M9 50 Q18 54 27 50" stroke="#FFF4CE" strokeWidth="0.9" strokeOpacity="0.8" fill="none" />
      <circle cx="18" cy="58" r="3.2" fill="#B68329" stroke="#7A5212" strokeWidth="0.8" />
      <path d="M18 61 L16 68 L20 68 Z" fill="#D94B43" fillOpacity="0.85" />
    </svg>
  );
}

const WELCOME_GANPATI_BG = '/src/assets/images/ganpati_bappa_welcome_bg_1797705946916.jpg';

function WelcomeGate({
  isOpening,
  onEnter,
  onOpenTutorial,
}: {
  isOpening: boolean;
  onEnter: () => void;
  onOpenTutorial: () => void;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const { tilt, onPointerMove, onPointerLeave } = useTilt3D(9, isOpening || reducedMotion);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`absolute inset-0 z-40 perspective-1200 select-none ${isOpening ? 'pointer-events-none' : ''}`} aria-hidden={isOpening}>
      {/* Left 3D Temple Door — seamless full-width website door with portrait-locked Ganpati Bappa left half */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 silk-canvas silk-sheen backface-hidden overflow-hidden ${isOpening ? 'border-r border-[#C49A45]/75' : ''}`}
        style={{
          transformOrigin: 'left center',
          transform: isOpening ? 'rotateY(-118deg) translateX(-4px)' : 'rotateY(0deg)',
          opacity: isOpening ? 0 : 1,
          transition: reducedMotion ? 'opacity 360ms ease' : 'transform 1150ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease 660ms',
          boxShadow: isOpening ? 'inset -28px 0 48px -20px rgba(72, 34, 58, 0.42)' : 'none',
        }}
      >
        {!imgFailed && (
          <>
            {/* Ambient soft silk echo filling wide desktop sides seamlessly */}
            <img
              src={WELCOME_GANPATI_BG}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="hidden sm:block absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-35 pointer-events-none"
            />
            {/* Crisp centered portrait idol anchored to the center door seam */}
            <div
              className="absolute -top-[10%] h-[102%] right-0 w-[min(100vw,520px)] pointer-events-none"
              style={{ transform: 'translateX(50%)' }}
            >
              <img
                src={WELCOME_GANPATI_BG}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center opacity-[0.97] pointer-events-none animate-ken-burns sm:[mask-image:linear-gradient(90deg,transparent_0%,black_18%,black_100%)]"
              />
            </div>
          </>
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,250,244,0.95) 0%, rgba(255,248,242,0.84) 17%, rgba(255,248,242,0.02) 30%, rgba(255,248,242,0.02) 60%, rgba(255,246,242,0.92) 71%, rgba(252,238,242,0.98) 82%, rgba(252,238,242,1) 100%)',
          }}
        />
      </div>

      {/* Right 3D Temple Door — seamless full-width website door with portrait-locked Ganpati Bappa right half */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 silk-canvas silk-sheen backface-hidden overflow-hidden ${isOpening ? 'border-l border-[#C49A45]/75' : ''}`}
        style={{
          transformOrigin: 'right center',
          transform: isOpening ? 'rotateY(118deg) translateX(4px)' : 'rotateY(0deg)',
          opacity: isOpening ? 0 : 1,
          transition: reducedMotion ? 'opacity 360ms ease' : 'transform 1150ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease 660ms',
          boxShadow: isOpening ? 'inset 28px 0 48px -20px rgba(72, 34, 58, 0.42)' : 'none',
        }}
      >
        {!imgFailed && (
          <>
            <img
              src={WELCOME_GANPATI_BG}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="hidden sm:block absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-35 pointer-events-none"
            />
            <div
              className="absolute -top-[10%] h-[102%] left-0 w-[min(100vw,520px)] pointer-events-none"
              style={{ transform: 'translateX(-50%)' }}
            >
              <img
                src={WELCOME_GANPATI_BG}
                alt="Lord Ganesha idol blessing the wedding welcome page"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center opacity-[0.97] pointer-events-none animate-ken-burns sm:[mask-image:linear-gradient(90deg,black_0%,black_82%,transparent_100%)]"
              />
            </div>
          </>
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,250,244,0.95) 0%, rgba(255,248,242,0.84) 17%, rgba(255,248,242,0.02) 30%, rgba(255,248,242,0.02) 60%, rgba(255,246,242,0.92) 71%, rgba(252,238,242,0.98) 82%, rgba(252,238,242,1) 100%)',
          }}
        />
      </div>

      {/* Live 3D Floating Rose Petals, Golden Akshata & Shimmering Motes right OVER the Welcome Page */}
      <PetalsCanvas
        className={`absolute inset-0 w-full h-full z-20 transition-opacity duration-500 ${isOpening ? 'opacity-0' : 'opacity-95'}`}
        count={34}
        mode="invite"
      />

      {/* Soft diagonal silk gleam gliding across the cover */}
      {!isOpening && !reducedMotion && (
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-y-0 w-24 animate-light-sweep"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,248,220,0.48) 50%, transparent 100%)',
            }}
          />
        </div>
      )}

      {/* Golden light bloom burst on opening */}
      {isOpening && !reducedMotion && (
        <div
          className="absolute inset-0 z-50 pointer-events-none animate-golden-flash"
          style={{ background: 'radial-gradient(circle at center, rgba(255,248,214,0.96) 0%, rgba(235,198,112,0.52) 45%, transparent 78%)' }}
        />
      )}

      <button
        type="button"
        onClick={onEnter}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        aria-label="Welcome to the Marriage of Madhav and Samiksha. Tap to enter and play background song."
        className="absolute inset-0 z-30 w-full h-full flex flex-col items-center justify-between px-4 pt-7 pb-3 cursor-pointer focus:outline-none overflow-hidden"
        style={{
          transform: isOpening ? 'scale(1.16) rotateX(8deg)' : undefined,
          opacity: isOpening ? 0 : 1,
          transition: isOpening ? 'transform 820ms cubic-bezier(0.16, 1, 0.3, 1), opacity 540ms ease 120ms' : 'opacity 260ms ease',
        }}
      >
        <MarigoldToran className="absolute top-0 inset-x-0 w-full h-11 z-20" />

        {/* Centered arch & floral shrine framing on wide screens */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[540px] pointer-events-none">
          <TempleBell className="absolute top-7 left-5 w-7 h-14 z-10 pointer-events-none animate-bell-left drop-shadow-[0_4px_8px_rgba(120,76,18,0.3)]" />
          <TempleBell className="absolute top-7 right-5 w-7 h-14 z-10 pointer-events-none animate-bell-right drop-shadow-[0_4px_8px_rgba(120,76,18,0.3)]" />

          {/* 3D tilt-reactive decorative layer (kept separate from text so fonts stay razor-sharp!) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx * 0.7}deg) rotateY(${tilt.ry * 0.7}deg)`,
              transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            aria-hidden="true"
          >
            {/* Interactive pointer-tracking sacred light sheen */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,248,225,0.42) 0%, transparent 48%)`,
              }}
            />

            {/* Radiant rotating Prabhavali halo behind Ganpati Bappa */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden" style={{ transform: 'translateY(-4%)' }}>
              <div
                className="w-[470px] h-[470px] rounded-full opacity-22 animate-rays"
                style={{ background: 'repeating-conic-gradient(from 0deg, rgba(228,188,92,0.48) 0deg 6deg, transparent 6deg 20deg)' }}
              />
              <MandalaSvg className="absolute w-[310px] h-[310px] animate-mandala" opacity={0.28} />
              <MandalaSvg className="absolute w-[235px] h-[235px] animate-mandala-reverse" opacity={0.22} />
            </div>

            {/* Ornate double gold arch frame */}
            <GoldArchFrame
              idSuffix="welcome"
              className="absolute inset-x-2 inset-y-3.5 w-[calc(100%-16px)] h-[calc(100%-28px)] pointer-events-none drop-shadow-[0_6px_20px_rgba(164,120,38,0.34)]"
              strokeWidth={1.85}
            />
          </div>

          {/* Soft floral corners and warm flickering brass diyas */}
          <RoseCluster className="absolute top-8 left-1.5 w-20 h-20 pointer-events-none opacity-92" tone="blush" />
          <RoseCluster className="absolute top-8 right-1.5 w-20 h-20 pointer-events-none opacity-92" flip tone="lavender" />
          <BrassDiya className="absolute bottom-3 left-3.5 w-12 h-12 pointer-events-none drop-shadow-[0_4px_12px_rgba(245,172,56,0.45)]" />
          <BrassDiya className="absolute bottom-3 right-3.5 w-12 h-12 pointer-events-none drop-shadow-[0_4px_12px_rgba(245,172,56,0.45)]" />

          {/* Ambient floating golden sparkles around the sacred frame */}
          <Sparkles className="absolute top-[41%] left-6 w-4 h-4 text-[#C98A1A] animate-sparkle-float pointer-events-none" />
          <Sparkles className="absolute top-[52%] right-6 w-3.5 h-3.5 text-[#D19524] animate-sparkle-float pointer-events-none" style={{ animationDelay: '0.9s' }} />
          <Sparkles className="absolute top-[65%] left-8 w-3 h-3 text-[#B8456A] animate-sparkle-float pointer-events-none" style={{ animationDelay: '1.7s' }} />
        </div>

        {/* Top Sacred Invocation & Bold High-Contrast Welcome Headline */}
        <div className="relative z-10 flex flex-col items-center text-center px-3 antialiased">
          <LotusEmblem className="w-10 h-6" />
          <p className="font-[var(--font-marathi)] text-[11px] font-bold tracking-wide text-[#7A0C2E]">
            ॥ श्री गणेशाय नमः ॥ ॥ श्री खंडोबा प्रसन्न ॥
          </p>
          <p className="font-[var(--font-marathi)] text-[10.5px] font-bold text-[#7A3804]">
            तेलंगे परिवार विवाह सोहळा
          </p>

          <h1 className="font-[var(--font-display)] text-[29px] leading-[1.02] font-bold text-[#240715] mt-0.5 tracking-tight [text-wrap:balance]">
            Welcome to Our
            <span className="block italic text-[#9A1138] font-bold">Wedding Celebration</span>
          </h1>
          <p className="font-[var(--font-marathi)] text-[14.5px] leading-snug font-bold text-[#3D0B22] mt-0.5">
            लग्नसोहळ्यात आपले सहर्ष स्वागत आहे
          </p>
        </div>

        {/* Open Center Showcase Framing Ganpati Bappa Completely Unobstructed */}
        <div className="relative z-10 flex-1 min-h-[250px] w-full pointer-events-none" aria-hidden="true" />

        {/* Bottom Bold Couple Nameplate (pushed cleanly below the idol!), Love Line & Compact Orbiting Seal */}
        <div className="relative z-10 flex flex-col items-center text-center gap-1 px-3 w-full antialiased">
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center gap-2">
              <span
                className="font-[var(--font-display)] text-[31px] font-bold text-[#141414] leading-none tracking-wide"
                style={{ WebkitTextStroke: '0.45px #141414' }}
              >
                Madhav
              </span>
              <Heart className="w-5 h-5 text-[#A61133] fill-[#D41442] animate-heart-beat shrink-0" />
              <span
                className="font-[var(--font-display)] text-[31px] font-bold text-[#141414] leading-none tracking-wide"
                style={{ WebkitTextStroke: '0.45px #141414' }}
              >
                Samiksha
              </span>
            </div>
            <p className="font-[var(--font-marathi)] text-[13.5px] font-bold text-[#2D2926] mt-0.5">
              चि. माधव व चि. सौ. कां. समिक्षा
            </p>
            <p className="text-[11px] font-bold text-[#5C2904] mt-0.5 tabular-nums">
              11 Feb 2027 · 12:31 PM · Hanuman Mandir, Sawali
            </p>
            <p className="font-[var(--font-display)] italic text-[13px] font-bold text-[#7A0E32] tracking-wide">
              Two hearts, one blessing · दोन मनांचे शुभ मिलन
            </p>
          </div>

          <GoldDivider className="w-32 my-0" />

          {/* Clear Tap-Here-to-Open Wax Seal with Pulsing Halo & Pointer Guide */}
          <div className="flex flex-col items-center gap-1">
            <div className="relative flex items-center justify-center">
              <div className="relative w-14 h-14 flex items-center justify-center">
                {/* Pulsing radar ripple showing unmistakably where to tap */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-2 border-[#C49A45] animate-ping opacity-55 pointer-events-none"
                />
                <svg
                  viewBox="0 0 80 80"
                  className="absolute inset-0 w-full h-full animate-orbit-ring pointer-events-none"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="40" cy="40" r="37" stroke="#A87419" strokeWidth="1.5" strokeDasharray="4 6" strokeOpacity="0.9" />
                  <circle cx="40" cy="3" r="2.8" fill="#B8801C" />
                  <circle cx="40" cy="77" r="2.5" fill="#B91C3C" />
                </svg>
                <div className="relative w-11 h-11 rounded-full btn-gold-shimmer animate-seal flex items-center justify-center border-2 border-[#FFF5DC] shadow-[0_6px_18px_-4px_rgba(128,82,20,0.6)]">
                  <span className="font-[var(--font-display)] text-[14px] font-bold tracking-wide text-[#FFFDF8] flex items-center gap-0.5">
                    M
                    <Heart className="w-2.5 h-2.5 fill-[#FFFDF8] text-[#FFFDF8]" />
                    S
                  </span>
                </div>
              </div>

              {/* Animated pointing hand emoji nudging toward the golden seal */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-11 top-1/2 text-[26px] leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)] animate-hand-point select-none"
              >
                👈
              </span>
            </div>

            <div className="flex flex-col items-center gap-0.5">
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#240715] text-[#FFF7E6] border border-[#E8CB86] text-[11.5px] font-bold tracking-[0.08em] uppercase animate-open-blink">
                <span aria-hidden="true" className="text-[13px] leading-none">👆</span>
                <span>Open Here · इथे उघडा</span>
              </span>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-[#5C2904]">
                <Volume2 className="w-3 h-3 text-[#7A3804]" />
                <span>Opens with Wedding Song · संगीतासह उघडा</span>
              </span>
            </div>
          </div>
        </div>
      </button>

      {/* Bottom-Left Opening Tutorial Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenTutorial();
        }}
        className={`absolute bottom-[68px] left-5 sm:bottom-12 sm:left-8 z-40 min-h-[34px] px-3 rounded-full bg-[#FFFDF8]/92 hover:bg-white border border-[#C49A45]/65 text-[#2D2926] text-[11px] font-semibold flex items-center gap-1.5 shadow-md backdrop-blur-sm active:scale-95 transition-all cursor-pointer ${
          isOpening ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <HelpCircle className="w-3.5 h-3.5 text-[#8E5312] shrink-0" />
        <span>How to Open</span>
      </button>

      {/* Bottom Corner Artist Signature */}
      <span
        className={`pointer-events-none absolute bottom-[68px] right-6 sm:bottom-12 sm:right-8 z-40 font-[var(--font-display)] italic text-[11.5px] sm:text-xs font-semibold tracking-wider text-[#2D2926]/90 transition-opacity duration-300 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Art by Indrajeet
      </span>
    </div>
  );
}

// =============================================================================
// COUNTDOWN & .ICS CALENDAR
// =============================================================================
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(WEDDING.targetIsoIST).getTime();
  const diff = target - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

function downloadWeddingIcs() {
  // 11 Feb 2027, 12:31 PM – 4:00 PM IST => 07:01:00Z – 10:30:00Z
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Madhav and Samiksha//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:madhav-samiksha-20270211@shubhvivaah',
    'DTSTAMP:20261219T120000Z',
    'DTSTART:20270211T070100Z',
    'DTEND:20270211T103000Z',
    'SUMMARY:Shubh Vivaah — Madhav & Samiksha (चि. माधव व चि. सौ. कां. समिक्षा)',
    'DESCRIPTION:Wedding ceremony of Madhav (son of Sheshabai & Late Rajendrarao Shankarrao Telange, Sawali) and Samiksha (daughter of Sarita & Santosh Ganeshrao Waghmare, Peth, Latur). गुरुवार दि. ११/०२/२०२७ दुपारी १२:३१ वाजता.',
    `LOCATION:${WEDDING.venueFull}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'madhav-samiksha-wedding.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// =============================================================================
// PAGE 1: COUPLE & FAMILY DETAILS (FROM OFFICIAL CARD)
// =============================================================================
const INVITE_COUPLE_BG = '/src/assets/images/couple_backside_lavender_rose_1797706970279.jpg';

function PageInvite({ onNext, onOpenCardModal }: { onNext: () => void; onOpenCardModal: () => void }) {
  const reducedMotion = usePrefersReducedMotion();
  const tilt = useTilt3D(5.5, reducedMotion);
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <div className="h-full flex flex-col justify-center px-3 py-2 perspective-1000">
      <div
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        className="relative w-full max-w-[440px] mx-auto rounded-[30px] silk-glass px-4 pt-7 pb-6 text-center overflow-hidden animate-float3d"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.tilt.rx}deg) rotateY(${tilt.tilt.ry}deg)`,
          transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Dreamy lavender-rose newlywed backside-view background */}
        {!bgFailed && (
          <img
            src={INVITE_COUPLE_BG}
            alt="Newlywed Indian bride and groom walking away hand in hand in lavender rose attire"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-78 pointer-events-none"
          />
        )}
        {/* Delicate lavender-ivory veil keeping the couple visible & all names razor-sharp */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,248,252,0.82) 0%, rgba(250,242,250,0.68) 38%, rgba(250,240,249,0.66) 66%, rgba(255,248,252,0.86) 100%)',
          }}
        />

        <GoldArchFrame idSuffix="invite" className="absolute inset-x-1.5 inset-y-2 w-[calc(100%-12px)] h-[calc(100%-16px)] pointer-events-none opacity-90" strokeWidth={1.35} />
        <RoseCluster className="absolute -top-2 -left-2 w-20 h-20 pointer-events-none opacity-88" tone="blush" />
        <RoseCluster className="absolute -top-2 -right-2 w-20 h-20 pointer-events-none opacity-88" flip tone="lavender" />

        <div className="relative z-10 flex flex-col items-center antialiased">
          <LotusEmblem className="w-11 h-7 mb-1" />
          <p className="font-[var(--font-marathi)] text-[11px] font-bold text-[#6E1233]">
            ॥ श्री गणेशाय नमः ॥ ॥ श्री खंडोबा प्रसन्न ॥
          </p>
          <p className="font-[var(--font-marathi)] text-[11px] font-semibold text-[#7A3804] mt-0.5">
            स.न.वि.वि. आमचे येथे श्री खंडोबा कृपेने...
          </p>

          <GoldDivider className="w-36 my-2.5" />

          {/* Groom */}
          <div className="space-y-0.5">
            <span className="text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#7A3804]">
              Groom · वर
            </span>
            <h1 className="font-[var(--font-display)] text-[32px] leading-[1.05] font-bold text-[#141414]">
              Madhav Telange
            </h1>
            <p className="font-[var(--font-marathi)] text-[15.5px] font-bold text-[#2D2926]">
              चि. माधव (जेष्ठ चिरंजीव)
            </p>
            <p className="font-[var(--font-marathi)] text-[11px] font-semibold leading-relaxed text-[#3E1A2D]">
              गं.भा. शेषाबाई कै. राजेंद्रराव शंकरराव तेलंगे
              <span className="block text-[#5A2D46]">रा. सावळी, ता. कमलनगर, जि. बिदर</span>
            </p>
            <p className="text-[11px] font-semibold text-[#4E2339]">
              Eldest son of Sheshabai &amp; Late Rajendrarao Telange
            </p>
          </div>

          <div className="my-2.5 flex items-center justify-center gap-3 w-full">
            <div className="h-px flex-1 max-w-[52px] bg-[#9E6E22]/55" />
            <div className="w-8 h-8 rounded-full border border-[#B8842B]/70 bg-[#FFFDF8]/95 flex items-center justify-center shadow-sm">
              <Heart className="w-3.5 h-3.5 text-[#A61133] fill-[#C91A40] animate-heart-beat" />
            </div>
            <div className="h-px flex-1 max-w-[52px] bg-[#9E6E22]/55" />
          </div>

          {/* Bride */}
          <div className="space-y-0.5">
            <span className="text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#7A3804]">
              Bride · वधु
            </span>
            <h2 className="font-[var(--font-display)] text-[32px] leading-[1.05] font-bold text-[#141414]">
              Samiksha Waghmare
            </h2>
            <p className="font-[var(--font-marathi)] text-[15.5px] font-bold text-[#2D2926]">
              चि. सौ. कां. समिक्षा (द्वितीय कन्या)
            </p>
            <p className="font-[var(--font-marathi)] text-[11px] font-semibold leading-relaxed text-[#3E1A2D]">
              सौ. सरीता श्री. संतोष गणेशराव वाघमारे
              <span className="block text-[#5A2D46]">रा. पेठ, ता. जि. लातूर</span>
            </p>
            <p className="text-[11px] font-semibold text-[#4E2339]">
              Second daughter of Sarita &amp; Santosh Waghmare
            </p>
          </div>

          <GoldDivider className="w-36 my-2.5" />

          <p className="font-[var(--font-marathi)] text-[11.5px] font-bold text-[#7A3804]">
            {WEDDING.tithiMr}
          </p>
          <p className="text-[12.5px] font-bold text-[#260817] mt-0.5">{WEDDING.dateEn}</p>
          <p className="font-[var(--font-marathi)] text-[11.5px] font-semibold text-[#4A1C35]">{WEDDING.venueMr}</p>

          <div className="flex items-center gap-2 mt-3.5">
            <button
              type="button"
              onClick={onNext}
              className="min-h-[38px] px-4 rounded-full btn-gold-shimmer text-[#FFFDF8] text-[11px] font-semibold flex items-center gap-1 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <span>Muhurat · मुहूर्त</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenCardModal}
              className="min-h-[38px] px-3.5 rounded-full border border-[#B8842B]/65 bg-[#FFFDF9]/95 text-[#3B182C] text-[11px] font-bold flex items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
            >
              <FileImage className="w-3.5 h-3.5 text-[#8A560B]" />
              <span>Original Card · पत्रिका</span>
            </button>
          </div>
        </div>

        <BrassDiya className="absolute bottom-2 left-2 w-8 h-8 pointer-events-none opacity-90" />
        <BrassDiya className="absolute bottom-2 right-2 w-8 h-8 pointer-events-none opacity-90" />
      </div>
    </div>
  );
}

// =============================================================================
// PAGE 2: ANTARPAT PULL-DOWN COUNTDOWN (11 FEB 2027 · 12:31 PM IST)
// =============================================================================
function PageDate({ onToast, onBurst }: { onToast: (msg: string) => void; onBurst: () => void }) {
  const [revealed, setRevealed] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());
  const startYRef = useRef<number | null>(null);
  const movedRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const revealCard = () => {
    if (revealed) return;
    setRevealed(true);
    onBurst();
    sfx.playAntarpatChime();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (revealed) return;
    e.stopPropagation();
    startYRef.current = e.clientY;
    movedRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || startYRef.current === null || revealed) return;
    e.stopPropagation();
    const dy = e.clientY - startYRef.current;
    if (Math.abs(dy) > 6) movedRef.current = true;
    setDragY(Math.max(0, Math.min(130, dy)));
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.stopPropagation();
    setIsDragging(false);
    if (dragY > 52 || !movedRef.current) revealCard();
    setDragY(0);
    startYRef.current = null;
  };

  const units = [
    { value: timeLeft.days, en: 'Days', mr: 'दिवस' },
    { value: timeLeft.hours, en: 'Hours', mr: 'तास' },
    { value: timeLeft.minutes, en: 'Min', mr: 'मिनिटे' },
    { value: timeLeft.seconds, en: 'Sec', mr: 'सेकंद' },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-4 py-2">
      <div className="text-center mb-3.5">
        <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#8E6B24]">
          Antarpat Reveal · शुभ मुहूर्त
        </span>
        <h2 className="font-[var(--font-display)] text-[31px] font-bold leading-tight text-[#E0A100] drop-shadow-[0_1px_1.5px_rgba(59,34,48,0.3)] mt-0.5">
          Save the Date
        </h2>
        <p className="font-[var(--font-marathi)] text-xs font-semibold text-[#6E445A]">
          {WEDDING.tithiMr} · {WEDDING.tithiEn}
        </p>
      </div>

      <div className="relative rounded-[28px] silk-glass overflow-hidden min-h-[304px] flex flex-col justify-between p-6">
        <div
          className="flex flex-col items-center text-center transition-all duration-500 my-auto"
          style={{
            opacity: revealed ? 1 : Math.min(1, dragY / 85 + 0.14),
            transform: revealed ? 'scale(1)' : `scale(${0.92 + Math.min(0.08, dragY / 1600)})`,
          }}
        >
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8E6B24]">
            {WEDDING.dateEn} IST
          </p>
          <p className="font-[var(--font-marathi)] text-xs font-medium text-[#6A455A] mt-0.5">
            {WEDDING.dateMr}
          </p>

          <GoldDivider className="w-40 my-4" />

          {timeLeft.isPast ? (
            <p className="font-[var(--font-display)] text-2xl font-semibold text-[#3B2230] my-4">
              <span className="font-[var(--font-marathi)]">आज शुभ विवाह आहे!</span> / Today is the Wedding Day!
            </p>
          ) : (
            <div className="grid grid-cols-4 w-full divide-x divide-[#C49A45]/30 my-2">
              {units.map((u) => (
                <div key={u.en} className="flex flex-col items-center px-1">
                  <span className="font-[var(--font-display)] text-[35px] leading-none font-bold tabular-nums text-[#3B2230]">
                    {String(u.value).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#8E6B24] mt-1.5">
                    {u.en}
                  </span>
                  <span className="font-[var(--font-marathi)] text-[10px] font-medium text-[#6B485A] mt-0.5">
                    {u.mr}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="w-full flex flex-col gap-2.5 mt-5">
            <button
              type="button"
              onClick={() => {
                downloadWeddingIcs();
                sfx.playTap();
                onToast('Calendar invite (.ics) downloaded! · डाउनलोड झाले');
              }}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-full btn-gold-shimmer text-[#FFFDF8] text-xs font-semibold tracking-wide flex items-center justify-center gap-2 shadow-[0_10px_22px_-8px_rgba(142,107,36,0.6)] active:scale-[0.98] transition-transform cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">Add to Calendar · कॅलेंडरमध्ये जोडा</span>
            </button>

            {revealed && (
              <button type="button" onClick={() => setRevealed(false)} className="text-[11px] font-medium text-[#7C5A6C] hover:text-[#3B2230] py-1 cursor-pointer">
                Close Antarpat · अंतरपाट पुन्हा लावा
              </button>
            )}
          </div>
        </div>

        <div
          role="button"
          tabIndex={revealed ? -1 : 0}
          aria-label="Pull down or tap to reveal countdown"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              revealCard();
            }
          }}
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center select-none touch-none ${
            revealed ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'
          }`}
          style={{
            background: 'linear-gradient(160deg, #F5DDE6 0%, #E7D2EA 48%, #F3DEC4 100%)',
            transform: `translateY(${revealed ? 150 : dragY}%)`,
            opacity: revealed ? 0 : Math.max(0.18, 1 - dragY / 145),
            transition: isDragging ? 'none' : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
          }}
        >
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-12 pointer-events-none" style={{ background: 'linear-gradient(90deg, rgba(196,154,69,0.16) 0%, rgba(235,212,158,0.5) 50%, rgba(196,154,69,0.16) 100%)', borderLeft: '1px solid rgba(196,154,69,0.45)', borderRight: '1px solid rgba(196,154,69,0.45)' }} />
          <div className="relative z-10 flex flex-col items-center">
            <span className="font-[var(--font-marathi)] text-xs font-semibold text-[#8E6B24] mb-1">
              ॥ अंतरपाट · दुपारी १२:३१ वाजता ॥
            </span>
            <span className="font-[var(--font-display)] text-[34px] font-semibold leading-none text-[#3B2230]">
              11 · 02 · 2027
            </span>
            <p className="text-xs font-semibold text-[#5E384C] mt-2.5">
              Pull down or tap to lift Antarpat
            </p>
            <p className="font-[var(--font-marathi)] text-xs text-[#6B455B] mt-0.5">
              मुहूर्त पाहण्यासाठी खाली खेचा किंवा टॅप करा
            </p>
            <div className="mt-5 w-12 h-12 rounded-full btn-gold-shimmer flex items-center justify-center shadow-[0_8px_18px_-4px_rgba(142,107,36,0.55)] border border-[#FFF4D6] animate-bob">
              <ChevronsDown className="w-5 h-5 text-[#FFF9EE]" />
            </div>
          </div>
        </div>
      </div>

      {/* Sleek Live Countdown / Day-of Banner below Muhurat/Antarpat reveal */}
      <div
        aria-live="polite"
        className="mt-4 rounded-2xl silk-glass border border-[#C49A45]/40 px-4 py-3.5 text-center shadow-[0_10px_28px_-14px_rgba(68,34,52,0.22)]"
      >
        {timeLeft.isPast ? (
          <div className="py-1 flex flex-col items-center gap-0.5">
            <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8E6B24]">
              Shubh Vivah · शुभ दिवस
            </span>
            <p className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#8B0A2B] leading-snug">
              <span className="font-[var(--font-marathi)]">आज शुभ विवाह आहे!</span> / Today is the Wedding Day!
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-center gap-2 mb-2.5">
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8E6B24]">
                Live Countdown · शुभ मुहूर्त
              </span>
              <span className="text-[10px] font-medium text-[#6B485A]">
                · 11 Feb 2027, 12:31 PM IST
              </span>
            </div>
            <div className="grid grid-cols-4 divide-x divide-[#C49A45]/30">
              {units.map((u) => (
                <div key={`live-${u.en}`} className="flex flex-col items-center px-1">
                  <span className="font-[var(--font-display)] text-[28px] sm:text-[32px] leading-none font-bold tabular-nums text-[#3B2230]">
                    {String(u.value).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#8E6B24] mt-1">
                    {u.en}
                  </span>
                  <span className="font-[var(--font-marathi)] text-[10px] font-medium text-[#6B485A] leading-tight">
                    {u.mr}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <p className="text-center text-[11px] text-[#7B5A6B] mt-3">{WEDDING.venueMr}</p>
    </div>
  );
}

// =============================================================================
// PAGE 3: SWIPEABLE 3D FESTIVITIES DECK (WITH REAL CARD DATES)
// =============================================================================
function PageEvents() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({
    haldi: 0,
    vivaah: 0,
    'mata-pujan': 0,
  });

  const startXRef = useRef<number | null>(null);
  const count = FESTIVITIES.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
    sfx.playTap();
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
    sfx.playTap();
  }, [count]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.stopPropagation();
    startXRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || startXRef.current === null) return;
    e.stopPropagation();
    setDragX(Math.max(-180, Math.min(180, e.clientX - startXRef.current)));
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.stopPropagation();
    setIsDragging(false);
    if (dragX < -54) goNext();
    else if (dragX > 54) goPrev();
    setDragX(0);
    startXRef.current = null;
  };

  return (
    <div className="h-full flex flex-col justify-center px-4 py-2">
      <div className="text-center mb-3">
        <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#8E6B24]">
          Schedule · कार्यक्रम पत्रिका
        </span>
        <h2 className="font-[var(--font-display)] text-[30px] font-bold leading-tight text-[#E0A100] drop-shadow-[0_1px_1.5px_rgba(59,34,48,0.3)]">
          Festivities · <span className="font-[var(--font-marathi)]">विवाह सोहळे</span>
        </h2>
        <p className="text-[11px] text-[#7E5E6F] mt-0.5">Swipe cards or tap arrows · कार्ड स्वाइप करा</p>
      </div>

      <div className="relative h-[364px] perspective-1000 select-none">
        {FESTIVITIES.map((item, idx) => {
          const offset = (idx - activeIndex + count) % count;
          const isFront = offset === 0;
          const activeSwatchIdx = selectedSwatches[item.id] ?? 0;
          const activeSwatch = item.swatches[activeSwatchIdx];

          let transform = '';
          let opacity = 1;
          let zIndex = 10;
          if (offset === 0) {
            const rot = isDragging ? dragX * 0.06 : 0;
            transform = `translate3d(${dragX}px, 0px, 0px) rotateZ(${rot}deg) scale(1)`;
            zIndex = 30;
          } else if (offset === 1) {
            transform = 'translate3d(12px, 14px, -40px) rotateZ(2.8deg) scale(0.94)';
            zIndex = 20;
            opacity = 0.88;
          } else {
            transform = 'translate3d(-12px, 28px, -80px) rotateZ(-2.8deg) scale(0.88)';
            zIndex = 10;
            opacity = 0.7;
          }

          return (
            <div
              key={item.id}
              onPointerDown={isFront ? handlePointerDown : undefined}
              onPointerMove={isFront ? handlePointerMove : undefined}
              onPointerUp={isFront ? handlePointerEnd : undefined}
              onPointerCancel={isFront ? handlePointerEnd : undefined}
              className={`absolute inset-x-1 top-0 h-[332px] rounded-[28px] p-5 flex flex-col justify-between overflow-hidden ${
                isFront ? 'cursor-grab active:cursor-grabbing touch-pan-y' : 'pointer-events-none'
              }`}
              style={{
                background: item.bgGradient,
                transform,
                opacity,
                zIndex,
                border: `1px solid ${activeSwatch.hex === '#FAF5EB' || activeSwatch.hex === '#FDF6E3' ? '#C49A45' : activeSwatch.hex}66`,
                boxShadow: isFront ? '0 22px 38px -16px rgba(68, 34, 52, 0.25), 0 0 0 1px rgba(255,255,255,0.75) inset' : '0 12px 24px -14px rgba(68, 34, 52, 0.2)',
                transition: isFront && isDragging ? 'none' : 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease, border-color 300ms ease',
              }}
            >
              <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full blur-3xl pointer-events-none transition-colors duration-500" style={{ backgroundColor: activeSwatch.hex, opacity: 0.24 }} />

              <div className="relative z-10 text-center">
                <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8E6B24] tabular-nums">
                  0{idx + 1} / 0{count}
                </span>
                <h3 className="font-[var(--font-display)] text-[28px] font-semibold leading-tight text-[#3B2230]">
                  {item.titleEn}
                </h3>
                <p className="font-[var(--font-marathi)] text-base font-semibold text-[#5E384C]">
                  {item.titleMr}
                </p>
              </div>

              <div className="relative z-10">
                <FestivityArtwork id={item.id} accent={item.accentColor} />
              </div>

              <div className="relative z-10 text-center border-t border-b border-[#C49A45]/25 py-2 space-y-0.5">
                <p className="text-xs font-semibold text-[#3B2230]">{item.dateEn} · {item.timeEn}</p>
                <p className="font-[var(--font-marathi)] text-[11px] font-medium text-[#5E384C]">{item.dateMr} · {item.timeMr}</p>
                <p className="font-[var(--font-marathi)] text-[10.5px] text-[#7A5969]">{item.venueMr}</p>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-1.5">
                <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#7E5D6B]">Colors · रंग</span>
                <div className="flex items-center gap-2">
                  {item.swatches.map((sw, sIdx) => {
                    const selected = activeSwatchIdx === sIdx;
                    return (
                      <button
                        key={sw.nameEn}
                        type="button"
                        onClick={() => {
                          setSelectedSwatches((prev) => ({ ...prev, [item.id]: sIdx }));
                          sfx.playTap();
                        }}
                        aria-label={`${sw.nameEn} color swatch`}
                        className="cursor-pointer focus:outline-none"
                      >
                        <span
                          className={`block w-6 h-6 rounded-full border transition-transform ${selected ? 'scale-110 ring-2 ring-offset-1 ring-[#C49A45]' : 'hover:scale-105'}`}
                          style={{ backgroundColor: sw.hex, borderColor: sw.textDark ? 'rgba(142,107,36,0.45)' : 'rgba(255,255,255,0.85)' }}
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="text-[10.5px] font-medium text-[#4D3040] truncate max-w-[92px] text-right">
                  {activeSwatch.nameEn} · {activeSwatch.nameMr}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-5 mt-1">
        <button type="button" onClick={goPrev} aria-label="Previous festivity" className="w-10 h-10 rounded-full silk-glass flex items-center justify-center text-[#5A3448] active:scale-95 transition-transform cursor-pointer">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          {FESTIVITIES.map((f, i) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setActiveIndex(i);
                sfx.playTap();
              }}
              aria-label={f.titleEn}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${i === activeIndex ? 'w-7 bg-[#C49A45]' : 'w-2 bg-[#C49A45]/35'}`}
            />
          ))}
        </div>
        <button type="button" onClick={goNext} aria-label="Next festivity" className="w-10 h-10 rounded-full silk-glass flex items-center justify-center text-[#5A3448] active:scale-95 transition-transform cursor-pointer">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

// =============================================================================
// PAGE 4: INTERACTIVE VARMALA & POETIC VERSE (VERBATIM FROM CARD)
// =============================================================================
function PageVarmala({
  blessingsCount,
  onThrowAkshata,
}: {
  blessingsCount: number;
  onThrowAkshata: () => void;
}) {
  const [showering, setShowering] = useState(false);

  const handleAkshata = () => {
    setShowering(true);
    onThrowAkshata();
    window.setTimeout(() => setShowering(false), 1100);
  };

  return (
    <div className="h-full flex flex-col justify-center px-4 py-2">
      <div className="text-center mb-2.5">
        <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#8E6B24]">
          Sacred Union · शुभविवाह सोहळा
        </span>
        <h2 className="font-[var(--font-display)] text-[30px] font-bold leading-tight text-[#E0A100] drop-shadow-[0_1px_1.5px_rgba(59,34,48,0.3)]">
          Varmala &amp; Akshata
        </h2>
      </div>

      <div className="relative rounded-[28px] silk-glass px-4 py-5 text-center overflow-hidden">
        <div className={showering ? 'animate-dhol-bounce' : ''}>
          <VarmalaStageSvg showering={showering} />
        </div>

        {/* Exact heartfelt verse from the printed Marathi wedding card */}
        <blockquote className="font-[var(--font-marathi)] text-[11.5px] leading-relaxed text-[#4E2D3F] bg-[#FFFDF9]/65 rounded-2xl px-3 py-2.5 border border-[#C49A45]/25 mt-2">
          हि साथ आहे आयुष्यभराची... एकमेकांना आणि साऱ्यांना समजून घेण्याची...
          <br />
          जबाबदारीची, कर्तव्याची, सुख समृद्धी आणि भरभराटीची...
          <br />
          पडता पाऊले तुमची... शोभा वाढेल या सोहळ्याची !
          <br />
          <span className="font-semibold text-[#8E2A48]">
            वधूवरांच्या मस्तकी... अक्षता पडू दया... आपल्या शुभाशिर्वादाची !!
          </span>
        </blockquote>

        <p className="text-[11px] text-[#6E445A] mt-2.5 tabular-nums">
          {blessingsCount > 0
            ? `${blessingsCount} Akshata blessing${blessingsCount === 1 ? '' : 's'} showered · मनःपूर्वक धन्यवाद!`
            : 'Tap below to shower Akshata & rose petals'}
        </p>

        <button
          type="button"
          onClick={handleAkshata}
          className="mt-3 w-full min-h-[44px] px-4 rounded-full btn-gold-shimmer text-[#FFFDF8] text-xs font-semibold flex items-center justify-center gap-2 shadow-[0_10px_22px_-8px_rgba(142,107,36,0.65)] active:scale-[0.97] transition-transform cursor-pointer"
        >
          <Flower2 className="w-4 h-4 shrink-0" />
          <span>Shower Akshata &amp; Flowers · अक्षता व पुष्पवृष्टी</span>
        </button>
      </div>
    </div>
  );
}

// =============================================================================
// PAGE 5: FAMILY, HOSTS, KIDS INVITES & SENDERS (FROM PRINTED CARD)
// =============================================================================
function PageFamily({ onOpenCardModal }: { onOpenCardModal: () => void }) {
  return (
    <div className="h-full flex flex-col justify-center px-4 py-2 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <MandalaSvg className="w-80 h-80 animate-mandala-reverse" opacity={0.18} />
      </div>

      <div className="relative z-10 text-center mb-3">
        <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#8E6B24]">
          With Love From · आपले विनीत
        </span>
        <h2 className="font-[var(--font-display)] text-[29px] font-bold leading-tight text-[#E0A100] drop-shadow-[0_1px_1.5px_rgba(59,34,48,0.3)]">
          Telange Family · <span className="font-[var(--font-marathi)]">तेलंगे परिवार</span>
        </h2>
      </div>

      <div className="relative z-10 space-y-2.5">
        {/* Hosts (आपले विनीत) */}
        <div className="rounded-[22px] silk-glass px-4 py-3 text-center">
          <p className="font-[var(--font-marathi)] text-[11px] font-semibold text-[#8E6B24]">
            — आपले विनीत —
          </p>
          {FAMILY_HOSTS.map((h) => (
            <p key={h} className="font-[var(--font-marathi)] text-[11.5px] font-semibold text-[#3B2230] mt-0.5">
              {h}
            </p>
          ))}
          <div className="h-px w-24 mx-auto bg-[#C49A45]/30 my-2" />
          <p className="font-[var(--font-marathi)] text-[10px] text-[#7A5969] mb-1">
            वरील विनंतीस मान देऊन आगत्य यावे ही नम्र विनंती:
          </p>
          <div className="space-y-0.5">
            {FAMILY_MEMBERS.map((m) => (
              <p key={m} className="font-[var(--font-marathi)] text-[10.5px] text-[#4B2C3E] leading-snug">
                {m}
              </p>
            ))}
          </div>
        </div>

        {/* Kids playful invitations */}
        <div className="rounded-[20px] silk-glass px-3.5 py-2.5 text-center space-y-1.5">
          <div>
            <p className="font-[var(--font-marathi)] text-[11px] font-semibold text-[#8E2A48]">
              भाऊच्या लग्नाला यायचं हं!....
            </p>
            <p className="font-[var(--font-marathi)] text-[10px] text-[#5C384C] leading-snug">
              चि. ज्ञानोबा, तानाजी, ओंकार, समर्थ, साईनाथ · कु. राधा, तनुजा, तेजश्विनी, मालिनी
            </p>
          </div>
          <div className="h-px w-16 mx-auto bg-[#C49A45]/25" />
          <div>
            <p className="font-[var(--font-marathi)] text-[11px] font-semibold text-[#8E2A48]">
              मामाच्या लग्नाला यायचं हं!....
            </p>
            <p className="font-[var(--font-marathi)] text-[10px] text-[#5C384C] leading-snug">
              चि. अभिजीत, विश्वजीत, इंद्रजित, सार्थक, गणेश, पृथ्वी, देवांश, विघ्नेश · कु. मधुरा, पुजा, वेदिका
            </p>
          </div>
        </div>

        {/* Senders (प्रेषक) + Contact */}
        <div className="rounded-[20px] silk-glass px-3.5 py-2.5 text-center">
          <p className="font-[var(--font-marathi)] text-[10.5px] font-semibold text-[#8E6B24]">
            — प्रेषक (Senders) —
          </p>
          <p className="font-[var(--font-marathi)] text-[10px] text-[#4D2E3F] leading-relaxed mt-0.5">
            {SENDERS.join(' · ')}
          </p>
          <div className="flex items-center justify-center gap-2 mt-2 flex-wrap">
            {WEDDING.phones.map((num) => (
              <a
                key={num}
                href={`tel:${num}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FFFDF9]/90 border border-[#C49A45]/45 text-[11px] font-semibold text-[#3B2230] tabular-nums"
              >
                <Phone className="w-3 h-3 text-[#8E2A48]" />
                <span>{num}</span>
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenCardModal}
          className="w-full min-h-[40px] rounded-full border border-[#C49A45]/50 bg-[#FFFDF9]/85 text-[#4D2C3E] text-[11px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer"
        >
          <FileImage className="w-3.5 h-3.5 text-[#9E7120]" />
          <span>View Original Printed Card · मूळ पत्रिका पहा</span>
        </button>
      </div>
    </div>
  );
}

// =============================================================================
// PAGE 6: "HOW TO REACH" MAP CARD (HANUMAN MANDIR, SAWALI, KAMALNAGAR, BIDAR)
// =============================================================================
function PageVenue({ onToast }: { onToast: (msg: string) => void }) {
  const [zoomed, setZoomed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(WEDDING.venueFull);
      } else {
        throw new Error('Clipboard unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = WEDDING.venueFull;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    sfx.playTap();
    setCopied(true);
    onToast('Address copied! · पत्ता कॉपी झाला!');
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="h-full flex flex-col justify-center px-4 py-2">
      <div className="text-center mb-3.5">
        <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#8E6B24]">
          Directions · मार्गदर्शक
        </span>
        <h2 className="font-[var(--font-display)] text-[30px] font-bold leading-tight text-[#E0A100] drop-shadow-[0_1px_1.5px_rgba(59,34,48,0.3)]">
          How to Reach
        </h2>
        <p className="font-[var(--font-marathi)] text-sm font-semibold text-[#6E445A]">
          विवाह स्थळ — हनुमान मंदिर, सावळी
        </p>
      </div>

      <div className="rounded-[26px] silk-glass overflow-hidden">
        <div className="relative h-56 w-full overflow-hidden border-b border-[#C49A45]/25 bg-[#F2EDE3]">
          <svg
            viewBox="0 0 360 220"
            className="w-full h-full transition-transform duration-500 ease-out"
            style={{ transform: zoomed ? 'scale(1.38)' : 'scale(1)' }}
            aria-label="Stylized map preview of Hanuman Mandir, Sawali, Kamalnagar, Bidar"
          >
            <rect width="360" height="220" fill="#F4EEE3" />
            <path d="M-10 34 Q80 12 165 44 T370 28 L370 -10 L-10 -10 Z" fill="#E6ECDF" />
            <path d="M-10 162 Q95 135 190 170 T370 155 L370 230 L-10 230 Z" fill="#EAE6D8" />
            <ellipse cx="78" cy="116" rx="48" ry="26" fill="#E3EBD9" opacity="0.7" />
            <ellipse cx="290" cy="92" rx="44" ry="24" fill="#EAE1EA" opacity="0.65" />
            <ellipse cx="180" cy="105" rx="120" ry="62" stroke="#D5C8B0" strokeWidth="0.8" fill="none" strokeDasharray="4 4" />
            <ellipse cx="180" cy="105" rx="76" ry="39" stroke="#C49A45" strokeOpacity="0.28" strokeWidth="0.9" fill="none" />
            <path d="M-10 182 C52 174 100 138 146 116 C180 100 226 96 278 70 C318 50 346 46 372 38" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M-10 182 C52 174 100 138 146 116 C180 100 226 96 278 70 C318 50 346 46 372 38" stroke="#D2A94F" strokeWidth="1.6" strokeDasharray="6 4" strokeLinecap="round" fill="none" />
            <path d="M118 -8 C126 42 148 78 180 105 C216 132 232 174 256 228" stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="round" fill="none" />
            <path d="M118 -8 C126 42 148 78 180 105 C216 132 232 174 256 228" stroke="#C9BFA9" strokeWidth="1" fill="none" />
            <text x="36" y="42" fill="#7D7262" fontSize="9" fontWeight="600" letterSpacing="1.1">BIDAR · KAMALNAGAR</text>
            <text x="272" y="182" fill="#7D7262" fontSize="8.5" fontWeight="500" letterSpacing="0.8">SAWALI</text>
            <circle cx="180" cy="100" r="14" fill="#9B3252" fillOpacity="0.18" className="animate-map-ping" />
            <circle cx="180" cy="100" r="20" stroke="#C49A45" strokeOpacity="0.45" strokeWidth="1" fill="none" />
            <g transform="translate(180, 100)">
              <path d="M0 0 C-10 -12 -14 -20 -14 -28 C-14 -36 -7.7 -42 0 -42 C7.7 -42 14 -36 14 -28 C14 -20 10 -12 0 0 Z" fill="#8E2A48" stroke="#FFFDF9" strokeWidth="2" />
              <circle cx="0" cy="-28" r="5" fill="#F0D79A" />
            </g>
            <g transform="translate(180, 126)">
              <rect x="-82" y="-11" width="164" height="22" rx="11" fill="#FFFBF5" fillOpacity="0.95" stroke="#C49A45" strokeOpacity="0.55" strokeWidth="0.9" />
              <text x="0" y="3.5" textAnchor="middle" fill="#3B2230" fontSize="9.5" fontWeight="600">Hanuman Mandir, Sawali</text>
            </g>
            <g transform="translate(324, 34)">
              <circle r="13" fill="#FFFDF9" fillOpacity="0.88" stroke="#C49A45" strokeOpacity="0.5" strokeWidth="0.8" />
              <path d="M0 -8 L2.5 0 L0 8 L-2.5 0 Z" fill="#C49A45" />
              <path d="M0 -8 L2.5 0 L-2.5 0 Z" fill="#8E2A48" />
            </g>
          </svg>

          <button
            type="button"
            onClick={() => {
              setZoomed((z) => !z);
              sfx.playTap();
            }}
            aria-label={zoomed ? 'Zoom out map' : 'Zoom in map'}
            className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#FFFDF8]/95 border border-[#C49A45]/45 text-[#4A2C3D] flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
          >
            {zoomed ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>

        <div className="p-4">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4.5 h-4.5 text-[#8E2A48] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-[#3B2230] leading-snug">{WEDDING.venueFull}</p>
              <p className="font-[var(--font-marathi)] text-xs text-[#6A4858] leading-snug mt-0.5">{WEDDING.venueMr}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mt-4">
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] px-3 rounded-full border border-[#C49A45]/55 bg-[#FFFDF9]/85 hover:bg-[#FFF9EF] text-[#3B2230] text-[11px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#2D5A3D] shrink-0" /> : <Copy className="w-3.5 h-3.5 text-[#8E6B24] shrink-0" />}
              <span className="truncate">{copied ? 'Copied! · कॉपी झाले' : 'Copy Address · कॉपी'}</span>
            </button>

            <a
              href={WEDDING.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.playTap()}
              className="min-h-[44px] px-3 rounded-full btn-gold-shimmer text-[#FFFDF8] text-[11px] font-semibold flex items-center justify-center gap-1.5 shadow-[0_8px_18px_-8px_rgba(142,107,36,0.65)] active:scale-[0.98] transition-transform"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Directions · दिशा</span>
              <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// PAGE 7: CLOSING / WITH WARM REGARDS
// =============================================================================
function PageThanks({
  onReplay,
  onToast,
  onOpenCardModal,
  onOpenRsvpModal,
}: {
  onReplay: () => void;
  onToast: (msg: string) => void;
  onOpenCardModal: () => void;
  onOpenRsvpModal: () => void;
}) {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareMessage = `You are warmly invited to the wedding of Madhav & Samiksha on Thursday, 11 Feb 2027 at 12:31 PM at Hanuman Mandir, Sawali, Tal. Kamalnagar, Dist. Bidar.\nचि. माधव व चि. सौ. कां. समिक्षा यांच्या शुभविवाहाचे सप्रेम निमंत्रण!`;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(`${shareMessage}\n${shareUrl}`)}`;

  const handleShareInvite = async () => {
    sfx.playTap();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Shubh Vivaah — Madhav & Samiksha',
          text: shareMessage,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as DOMException)?.name === 'AbortError') return;
      }
    }

    const fullText = `${shareMessage}\n${shareUrl}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(fullText);
      } else {
        const ta = document.createElement('textarea');
        ta.value = fullText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      onToast('Invite link copied! · निमंत्रण कॉपी झाले!');
    } catch {
      onToast('Tap WhatsApp to share! · WhatsApp वर शेअर करा');
    }
  };

  return (
    <div className="h-full flex flex-col justify-center px-4 py-2">
      <div className="relative rounded-[30px] silk-glass px-5 py-7 text-center overflow-hidden">
        <GoldArchFrame idSuffix="thanks" className="absolute inset-x-1.5 inset-y-2 w-[calc(100%-12px)] h-[calc(100%-16px)] pointer-events-none opacity-80" strokeWidth={1.3} />
        <RoseCluster className="absolute -bottom-2 -left-2 w-24 h-24 pointer-events-none opacity-90" tone="lavender" />
        <RoseCluster className="absolute -bottom-2 -right-2 w-24 h-24 pointer-events-none opacity-90" flip tone="blush" />

        <div className="relative z-10 flex flex-col items-center">
          <LotusEmblem className="w-14 h-9 mb-2" />
          <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#8E6B24]">
            With Warm Regards · आपले नम्र
          </span>
          <h2 className="font-[var(--font-display)] text-[30px] leading-tight font-semibold text-[#3B2230] mt-2">
            We Look Forward to
            <span className="block italic gold-foil-text font-medium">Celebrating With You</span>
          </h2>
          <p className="font-[var(--font-marathi)] text-[12.5px] leading-relaxed text-[#653F53] mt-2 max-w-[260px]">
            समस्त तेलंगे परिवार बंधु-मित्र, सावळी
          </p>

          <GoldDivider className="w-36 my-3.5" />

          <p className="font-[var(--font-display)] text-xl font-bold text-[#141414]">
            Madhav &amp; Samiksha
          </p>
          <p className="font-[var(--font-marathi)] text-xs font-medium text-[#2D2926]">
            चि. माधव व चि. सौ. कां. समिक्षा · ११ फेब्रुवारी २०२७
          </p>

          <div className="w-full flex flex-col gap-2 mt-5 px-2">
            <button
              type="button"
              onClick={() => {
                sfx.playTap();
                onOpenRsvpModal();
              }}
              className="w-full min-h-[42px] px-4 rounded-full bg-[#256D49] hover:bg-[#1E593B] text-[#FFFDF8] text-xs font-semibold flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>We are coming · आम्ही नक्की येतोय</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleShareInvite}
                className="min-h-[42px] px-3 rounded-full btn-gold-shimmer text-[#FFFDF8] text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-transform cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Share · शेअर करा</span>
              </button>

              <a
                href={whatsappShareHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfx.playTap()}
                className="min-h-[42px] px-3 rounded-full border border-[#256D49]/45 bg-[#FFFDF9]/92 text-[#1F5A3C] text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">WhatsApp</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                downloadWeddingIcs();
                sfx.playTap();
                onToast('Calendar invite (.ics) downloaded! · डाउनलोड झाले');
              }}
              className="w-full min-h-[40px] px-4 rounded-full border border-[#C49A45]/50 bg-[#FFFDF9]/85 text-[#4D2C3E] text-xs font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
            >
              <CalendarPlus className="w-3.5 h-3.5 text-[#9E7120] shrink-0" />
              <span>Save Date (.ics) · तारीख जतन करा</span>
            </button>

            <button
              type="button"
              onClick={onOpenCardModal}
              className="w-full min-h-[40px] px-4 rounded-full border border-[#C49A45]/50 bg-[#FFFDF9]/85 text-[#4D2C3E] text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform cursor-pointer"
            >
              <FileImage className="w-3.5 h-3.5 text-[#9E7120]" />
              <span>Original Card · मूळ पत्रिका पहा</span>
            </button>

            <button
              type="button"
              onClick={onReplay}
              className="w-full min-h-[38px] px-4 rounded-full text-[#6E445A] hover:text-[#3B2230] text-[11px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#A67B28]" />
              <span>Replay Welcome · सुरुवातीपासून पहा</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// ONE-TAP WHATSAPP ATTENDANCE MODAL (TO 8149525392)
// =============================================================================
function RsvpModal({ onClose, onToast }: { onClose: () => void; onToast: (msg: string) => void }) {
  const [status, setStatus] = useState<'attending' | 'unable'>('attending');
  const [guestName, setGuestName] = useState('');

  const cleanName = guestName.trim();
  const rsvpMessage =
    status === 'attending'
      ? `Namaskar! ${cleanName ? `I am ${cleanName}. ` : ''}We are coming! / आम्ही नक्की येतोय!\nEvent: Madhav & Samiksha Wedding — 11 Feb 2027, 12:31 PM at Hanuman Mandir, Sawali.`
      : `Namaskar! ${cleanName ? `I am ${cleanName}. ` : ''}Sorry, we won't be able to attend in person, sending warm blessings to Madhav & Samiksha! / क्षमस्व, उपस्थित राहता येणार नाही. शुभाशीर्वाद!`;

  const whatsappRsvpUrl = `https://wa.me/918149525392?text=${encodeURIComponent(rsvpMessage)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="We are coming"
      className="fixed inset-0 z-[85] bg-[#1E1019]/75 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[390px] rounded-[28px] silk-glass p-5 sm:p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#FFFDF9]/90 border border-[#C49A45]/35 text-[#4D2C3E] flex items-center justify-center hover:bg-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#8E6B24]">
          We are coming · आम्ही नक्की येतोय
        </span>
        <h3 className="font-[var(--font-display)] text-[28px] font-semibold text-[#3B2230] leading-tight mt-1">
          Will You Join Us?
        </h3>
        <p className="font-[var(--font-marathi)] text-xs font-medium text-[#653F53] mt-0.5">
          आपली उपस्थिती आमचा आनंद द्विगुणित करेल
        </p>

        <GoldDivider className="w-32 my-3.5" />

        {/* Attendance Selector */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            type="button"
            onClick={() => setStatus('attending')}
            className={`min-h-[48px] px-2.5 py-2 rounded-2xl border text-xs font-semibold transition-all cursor-pointer ${
              status === 'attending'
                ? 'bg-[#256D49] border-[#256D49] text-[#FFFDF8] shadow-sm'
                : 'bg-[#FFFDF9]/85 border-[#C49A45]/35 text-[#4D2C3E]'
            }`}
          >
            <span className="block font-[var(--font-marathi)]">आम्ही नक्की येतोय</span>
            <span className="block text-[10.5px] opacity-90">We are coming</span>
          </button>
          <button
            type="button"
            onClick={() => setStatus('unable')}
            className={`min-h-[48px] px-2.5 py-2 rounded-2xl border text-xs font-semibold transition-all cursor-pointer ${
              status === 'unable'
                ? 'bg-[#7C3B4D] border-[#7C3B4D] text-[#FFFDF8] shadow-sm'
                : 'bg-[#FFFDF9]/85 border-[#C49A45]/35 text-[#4D2C3E]'
            }`}
          >
            <span className="block font-[var(--font-marathi)]">क्षमस्व, येणार नाही</span>
            <span className="block text-[10.5px] opacity-90">Sending Wishes</span>
          </button>
        </div>

        {/* Name Input */}
        <div className="text-left mb-4">
          <label htmlFor="rsvp-guest-name" className="block text-[11px] font-semibold text-[#5E3A4D] mb-1">
            Your Name · तुमचे नाव
          </label>
          <input
            id="rsvp-guest-name"
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="e.g., Patil Family / पाटील परिवार"
            className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FFFDF9]/95 border border-[#C49A45]/40 text-sm text-[#3B2230] placeholder:text-[#9C7F8E] focus:outline-none focus:border-[#8E6B24]"
          />
        </div>

        <a
          href={whatsappRsvpUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            sfx.playTap();
            onToast('Opening WhatsApp... · WhatsApp उघडत आहे');
          }}
          className="w-full min-h-[44px] px-4 rounded-full bg-[#256D49] hover:bg-[#1E593B] text-[#FFFDF8] text-xs font-semibold flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Send via WhatsApp · 8149525392</span>
        </a>
      </div>
    </div>
  );
}

// =============================================================================
// OPENING TUTORIAL MODAL (HOW TO OPEN & EXPLORE THE INVITATION)
// =============================================================================
function OpeningTutorialModal({
  onClose,
  onOpenInvitation,
}: {
  onClose: () => void;
  onOpenInvitation: () => void;
}) {
  const steps = [
    {
      num: '1',
      titleEn: 'Tap the Golden M ♥ S Seal',
      titleMr: 'सोनेरी M ♥ S सीलवर टॅप करा',
      descEn: 'Tap anywhere on the opening screen or the glowing golden seal to open the wedding doors and start the song.',
      descMr: 'दरवाजे उघडण्यासाठी आणि लग्नगीत सुरू करण्यासाठी सोनेरी सीलवर किंवा स्क्रीनवर कुठेही टॅप करा.',
    },
    {
      num: '2',
      titleEn: 'Scroll Down to Explore',
      titleMr: 'सर्व माहिती पाहण्यासाठी खाली स्क्रोल करा',
      descEn: 'Scroll smoothly to view the live countdown, Muhurat, Haldi & Mehendi, Varmala, Telange Family, and Hanuman Mandir map.',
      descMr: 'शुभ मुहूर्त, हळदी व मेहंदी, वरमाला, तेलंगे परिवार आणि लग्नस्थळाचा नकाशा पाहण्यासाठी खाली स्क्रोल करा.',
    },
    {
      num: '3',
      titleEn: 'Interact & Send Wishes',
      titleMr: 'आशीर्वाद व उपस्थिती कळवा',
      descEn: 'Pull down the Antarpat curtain, shower Akshata blessings, and tap "We are coming" to message us on WhatsApp.',
      descMr: 'अंतरपाट खाली खेचा, अक्षता टाका आणि "आम्ही नक्की येतोय" वर टॅप करून WhatsApp वर कळवा.',
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="How to open the invitation"
      className="fixed inset-0 z-[85] bg-[#1E1019]/75 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[400px] rounded-[28px] silk-glass p-5 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tutorial"
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#FFFDF9]/90 border border-[#C49A45]/35 text-[#4D2C3E] flex items-center justify-center hover:bg-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center">
          <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8E6B24]">
            Quick Guide · मार्गदर्शन
          </span>
          <h3 className="font-[var(--font-display)] text-[27px] font-bold text-[#141414] leading-tight mt-0.5">
            How to Open
          </h3>
          <p className="font-[var(--font-marathi)] text-xs font-semibold text-[#5E3A4D] mt-0.5">
            निमंत्रण पत्रिका कशी उघडायची व पहायची
          </p>
          <GoldDivider className="w-32 my-3" />
        </div>

        <ol className="space-y-2.5 text-left">
          {steps.map((s) => (
            <li
              key={s.num}
              className="flex items-start gap-3 rounded-2xl bg-[#FFFDF9]/90 border border-[#C49A45]/35 p-3"
            >
              <span className="w-7 h-7 rounded-full btn-gold-shimmer text-[#FFFDF8] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                {s.num}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#141414] leading-snug">
                  {s.titleEn}
                </p>
                <p className="font-[var(--font-marathi)] text-[11px] font-semibold text-[#8E5312] leading-snug">
                  {s.titleMr}
                </p>
                <p className="text-[11px] text-[#4D2C3E] leading-relaxed mt-1">
                  {s.descEn}
                </p>
                <p className="font-[var(--font-marathi)] text-[10.5px] text-[#6A455A] leading-snug mt-0.5">
                  {s.descMr}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={onOpenInvitation}
          className="w-full min-h-[44px] mt-4 px-4 rounded-full bg-[#240715] hover:bg-[#3B1024] border border-[#E8CB86]/70 text-[#FFF7E6] text-xs font-bold tracking-wide flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all cursor-pointer"
        >
          <MousePointerClick className="w-4 h-4 text-[#E8CB86] shrink-0" />
          <span>Open Invitation Now · निमंत्रण उघडा</span>
        </button>
      </div>
    </div>
  );
}

// =============================================================================
// LIGHTBOX MODAL FOR ORIGINAL PRINTED WEDDING CARD IMAGES
// =============================================================================
function PrintedCardModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<'inside' | 'cover'>('inside');
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Original printed wedding card"
      className="absolute inset-0 z-[80] bg-[#1E1019]/92 backdrop-blur-md flex flex-col p-3"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 shrink-0">
        <div className="flex items-center gap-1 p-1 rounded-full bg-white/10">
          <button
            type="button"
            onClick={() => setTab('inside')}
            className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
              tab === 'inside' ? 'btn-gold-shimmer text-[#FFFDF8]' : 'text-[#F6E9EE]'
            }`}
          >
            Inside · आतील पान
          </button>
          <button
            type="button"
            onClick={() => setTab('cover')}
            className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
              tab === 'cover' ? 'btn-gold-shimmer text-[#FFFDF8]' : 'text-[#F6E9EE]'
            }`}
          >
            Cover · मुखपृष्ठ
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close printed card viewer"
          className="w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-auto rounded-2xl bg-[#FFFDF8] flex items-center justify-center p-2">
        <img
          src={tab === 'inside' ? WEDDING.cardInsideImg : WEDDING.cardCoverImg}
          alt={tab === 'inside' ? 'Printed Marathi wedding invitation inside spread' : 'Printed Marathi wedding invitation cover'}
          className="max-w-full max-h-full object-contain rounded-lg"
        />
      </div>
    </div>
  );
}

// =============================================================================
// MAIN APP
// =============================================================================
export default function App() {
  const [entered, setEntered] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);
  const [muted, setMuted] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);
  const [blessingsCount, setBlessingsCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [showCardModal, setShowCardModal] = useState(false);
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [showTutorialModal, setShowTutorialModal] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const ytErrorRef = useRef(false);
  const wantsMusicRef = useRef(false);
  const mutedRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  // Load YouTube IFrame Player API & loop STRICTLY 10s → 40s forever
  useEffect(() => {
    let cancelled = false;

    const createPlayer = () => {
      if (cancelled || !ytContainerRef.current || !window.YT?.Player || ytPlayerRef.current) return;
      try {
        ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
          videoId: YOUTUBE_SONG_ID,
          playerVars: {
            autoplay: 1,
            start: SONG_START_SEC,
            end: SONG_END_SEC,
            controls: 0,
            rel: 0,
            playsinline: 1,
            modestbranding: 1,
            enablejsapi: 1,
            iv_load_policy: 3,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              ytReadyRef.current = true;
              event.target.setVolume(88);
              event.target.seekTo(SONG_START_SEC, true);
              if (wantsMusicRef.current && !mutedRef.current) {
                event.target.unMute();
                event.target.playVideo();
              } else {
                event.target.mute();
                event.target.playVideo();
              }
            },
            onStateChange: (event) => {
              const endedState = window.YT?.PlayerState?.ENDED ?? 0;
              if (event.data === endedState) {
                event.target.seekTo(SONG_START_SEC, true);
                if (!mutedRef.current && wantsMusicRef.current) {
                  event.target.playVideo();
                }
              }
            },
            onError: () => {
              ytErrorRef.current = true;
            },
          },
        });
      } catch {
        ytErrorRef.current = true;
      }
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        createPlayer();
      };
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.body.appendChild(tag);
      }
    }

    // Strict 10s → 40s segment loop monitor
    const loopTimer = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (!player || !ytReadyRef.current || ytErrorRef.current) return;
      try {
        const t = player.getCurrentTime();
        if (typeof t === 'number' && !Number.isNaN(t)) {
          if (t >= SONG_END_SEC - 0.15 || t < SONG_START_SEC - 0.5) {
            player.seekTo(SONG_START_SEC, true);
            if (wantsMusicRef.current && !mutedRef.current) {
              player.playVideo();
            }
          }
        }
      } catch {
        // ignore transient player read errors
      }
    }, 280);

    return () => {
      cancelled = true;
      window.clearInterval(loopTimer);
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore cleanup errors
        }
        ytPlayerRef.current = null;
        ytReadyRef.current = false;
      }
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Automatically sync bottom-bar indicator as guest scrolls manually
  useEffect(() => {
    if (!entered) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const idxAttr = entry.target.getAttribute('data-section-idx');
            if (idxAttr !== null) {
              bestIdx = Number(idxAttr);
              bestRatio = entry.intersectionRatio;
            }
          }
        });
        if (bestIdx >= 0) setPageIdx(bestIdx);
      },
      { root: container, threshold: [0.35, 0.55, 0.75] }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [entered]);

  const triggerToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const triggerBurst = useCallback(() => {
    setBurstSignal((b) => b + 1);
  }, []);

  const startLoopingSegment = useCallback(() => {
    wantsMusicRef.current = true;
    const player = ytPlayerRef.current;
    if (player && ytReadyRef.current && !ytErrorRef.current && !mutedRef.current) {
      try {
        player.unMute();
        player.setVolume(88);
        player.seekTo(SONG_START_SEC, true);
        player.playVideo();
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }, []);

  const navigateTo = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(PAGES.length - 1, nextIdx));
      setPageIdx(clamped);
      const target = sectionRefs.current[clamped];
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
      sfx.playTap();
    },
    [reducedMotion]
  );

  const handleEnterWedding = () => {
    if (isOpening || entered) return;
    wantsMusicRef.current = true;

    const ytStarted = startLoopingSegment();
    if (ytErrorRef.current) {
      sfx.playFallbackFlute();
    } else {
      sfx.playOpenShimmer();
      if (!ytStarted) {
        window.setTimeout(() => startLoopingSegment(), 600);
      }
    }

    triggerBurst();
    setIsOpening(true);
    window.setTimeout(
      () => {
        setEntered(true);
        setIsOpening(false);
        setPageIdx(0);
        scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
        triggerToast('Scroll down or tap Next · खाली स्क्रोल करा');
      },
      reducedMotion ? 320 : 1080
    );
  };

  const handleReplay = () => {
    sfx.playTap();
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    setEntered(false);
    setIsOpening(false);
    setPageIdx(0);
  };

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    mutedRef.current = next;
    sfx.setMuted(next);

    const player = ytPlayerRef.current;
    if (player && ytReadyRef.current && !ytErrorRef.current) {
      try {
        if (next) {
          player.mute();
        } else {
          wantsMusicRef.current = true;
          player.unMute();
          player.setVolume(88);
          const t = player.getCurrentTime();
          if (typeof t !== 'number' || t < SONG_START_SEC || t >= SONG_END_SEC) {
            player.seekTo(SONG_START_SEC, true);
          }
          player.playVideo();
        }
      } catch {
        // ignore player errors
      }
    }
  };

  const handleAkshataBlessing = () => {
    setBlessingsCount((c) => c + 1);
    triggerBurst();
    sfx.playAkshataBurst();
    triggerToast('Akshata showered! · अक्षता व शुभाशिर्वाद!');
  };

  const currentPage = PAGES[pageIdx];

  return (
    <div className="relative h-[100dvh] w-full silk-canvas silk-sheen flex flex-col overflow-hidden">
      {/* Off-screen YouTube IFrame Player looping 0:10 to 0:40 */}
      <div className="fixed bottom-0 right-0 w-[200px] h-[200px] opacity-[0.01] pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
        <div ref={ytContainerRef} />
      </div>

      {/* Full-screen ambient floating rose petals & golden sparkles */}
      <PetalsCanvas className="fixed inset-0 w-full h-full z-20 opacity-85" count={32} mode="invite" burstSignal={burstSignal} />

      {entered && <MarigoldToran className="fixed top-0 inset-x-0 w-full h-9 z-30 opacity-90" />}

      {/* Clean Full-Width Responsive Website Navigation Header */}
      <header
        className={`relative z-40 shrink-0 flex items-center justify-between gap-4 px-4 sm:px-8 lg:px-12 pt-5 pb-3 bg-[#FFF9F4]/80 backdrop-blur-md border-b border-[#C49A45]/25 transition-opacity duration-500 ${
          entered ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => navigateTo(0)}
          className="font-[var(--font-display)] text-lg sm:text-xl font-bold tracking-wide text-[#141414] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Madhav &amp; Samiksha
        </button>

        {/* Desktop horizontal website navigation links */}
        <nav aria-label="Primary website sections" className="hidden md:flex items-center gap-5 lg:gap-7">
          {PAGES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => navigateTo(idx)}
              className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                idx === pageIdx
                  ? 'border-[#8B0A2B] text-[#8B0A2B]'
                  : 'border-transparent text-[#5E3A4D] hover:text-[#240715]'
              }`}
            >
              {p.labelEn}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? 'Unmute background song' : 'Mute background song'}
          className="min-h-[36px] px-3.5 rounded-full bg-[#FFFDF9]/95 border border-[#C49A45]/45 text-[#4D2C3E] text-xs font-semibold flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform cursor-pointer whitespace-nowrap shrink-0"
        >
          {muted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#8A697A]" />
              <span>Muted</span>
            </>
          ) : (
            <>
              <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                <span className="w-[2px] h-3 bg-[#8B0A2B] rounded-full animate-sound-bar-1 origin-bottom" />
                <span className="w-[2px] h-3 bg-[#C49A45] rounded-full animate-sound-bar-2 origin-bottom" />
                <span className="w-[2px] h-3 bg-[#8B0A2B] rounded-full animate-sound-bar-3 origin-bottom" />
              </span>
              <span>Music</span>
            </>
          )}
        </button>
      </header>

      {/* Full-Viewport Smooth Vertically Scrollable Wedding Website */}
      <main
        ref={scrollContainerRef}
        className={`relative z-10 flex-1 overflow-y-auto invite-scroll scroll-smooth pb-24 md:pb-12 transition-opacity duration-500 ${
          entered ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-[620px] md:max-w-[680px] mx-auto px-2 sm:px-6 space-y-6 md:space-y-12 pt-4 md:pt-8">
          <section ref={(el) => { sectionRefs.current[0] = el; }} data-section-idx={0} className="min-h-[82vh] flex flex-col justify-center">
            <PageInvite onNext={() => navigateTo(1)} onOpenCardModal={() => setShowCardModal(true)} />
          </section>

          <section ref={(el) => { sectionRefs.current[1] = el; }} data-section-idx={1} className="min-h-[76vh] flex flex-col justify-center">
            <PageDate onToast={triggerToast} onBurst={triggerBurst} />
          </section>

          <section ref={(el) => { sectionRefs.current[2] = el; }} data-section-idx={2} className="min-h-[80vh] flex flex-col justify-center">
            <PageEvents />
          </section>

          <section ref={(el) => { sectionRefs.current[3] = el; }} data-section-idx={3} className="min-h-[76vh] flex flex-col justify-center">
            <PageVarmala blessingsCount={blessingsCount} onThrowAkshata={handleAkshataBlessing} />
          </section>

          <section ref={(el) => { sectionRefs.current[4] = el; }} data-section-idx={4} className="min-h-[82vh] flex flex-col justify-center">
            <PageFamily onOpenCardModal={() => setShowCardModal(true)} />
          </section>

          <section ref={(el) => { sectionRefs.current[5] = el; }} data-section-idx={5} className="min-h-[76vh] flex flex-col justify-center">
            <PageVenue onToast={triggerToast} />
          </section>

          <section ref={(el) => { sectionRefs.current[6] = el; }} data-section-idx={6} className="min-h-[76vh] flex flex-col justify-center pb-6">
            <PageThanks
              onReplay={handleReplay}
              onToast={triggerToast}
              onOpenCardModal={() => setShowCardModal(true)}
              onOpenRsvpModal={() => setShowRsvpModal(true)}
            />
          </section>
        </div>
      </main>

      {/* Mobile-Only Compact Section Navigation Bar (Desktop uses top website navbar) */}
      <nav
        aria-label="Invitation sections"
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-1 pb-2.5 transition-all duration-500 ${
          entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <div className="max-w-[440px] mx-auto rounded-full bg-[#FFFDF9]/92 backdrop-blur-md border border-[#C49A45]/45 shadow-[0_-6px_24px_-12px_rgba(68,34,52,0.22)] flex items-center justify-between px-1.5 py-1">
          <button type="button" onClick={() => navigateTo(pageIdx - 1)} disabled={pageIdx === 0} aria-label="Previous section" className="w-10 h-10 rounded-full flex items-center justify-center text-[#4D2C3E] disabled:opacity-30 active:scale-95 transition-transform cursor-pointer disabled:cursor-default">
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center gap-1 min-w-0 px-2">
            <span className="text-[11px] font-semibold text-[#3B2230] whitespace-nowrap truncate">
              {currentPage.labelEn} · <span className="font-[var(--font-marathi)]">{currentPage.labelMr}</span>
            </span>
            <div className="flex items-center gap-1.5">
              {PAGES.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigateTo(idx)}
                  aria-label={`Go to ${p.labelEn}`}
                  aria-current={idx === pageIdx ? 'page' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === pageIdx ? 'w-5 bg-[#8B0A2B]' : 'w-1.5 bg-[#C49A45]/40 hover:bg-[#C49A45]/70'}`}
                />
              ))}
            </div>
          </div>

          <button type="button" onClick={() => navigateTo(pageIdx + 1)} disabled={pageIdx === PAGES.length - 1} aria-label="Next section" className="w-10 h-10 rounded-full flex items-center justify-center text-[#4D2C3E] disabled:opacity-30 active:scale-95 transition-transform cursor-pointer disabled:cursor-default">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Full-Viewport Opening Welcome Website Hero */}
      {!entered && (
        <WelcomeGate
          isOpening={isOpening}
          onEnter={handleEnterWedding}
          onOpenTutorial={() => setShowTutorialModal(true)}
        />
      )}

      {showCardModal && <PrintedCardModal onClose={() => setShowCardModal(false)} />}

      {showRsvpModal && <RsvpModal onClose={() => setShowRsvpModal(false)} onToast={triggerToast} />}

      {showTutorialModal && (
        <OpeningTutorialModal
          onClose={() => setShowTutorialModal(false)}
          onOpenInvitation={() => {
            setShowTutorialModal(false);
            handleEnterWedding();
          }}
        />
      )}

      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-[76px] md:bottom-8 left-1/2 z-[70] px-4 py-2 rounded-full bg-[#3B2230]/95 text-[#FFFDF8] text-xs font-medium shadow-xl whitespace-nowrap border border-[#C49A45]/45 animate-toast flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#E8CB86] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
