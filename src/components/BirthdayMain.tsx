import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cake, Calendar, ExternalLink, Heart, MapPin, Music, Pause, Play, RotateCcw, Sparkles, Utensils, Volume2, VolumeX, X } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { BalloonCluster, BuntingFlags, ConfettiDots } from './IndianMotifs';
import { chimeEngine } from '../utils/chimeEngine';

interface BirthdayMainProps {
  onReplayCover: () => void;
}

export function BirthdayMain({ onReplayCover }: BirthdayMainProps) {
  const [audioState, setAudioState] = useState(chimeEngine.getState());
  const [selectedPhoto, setSelectedPhoto] = useState<{ url: string; caption: string } | null>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    return chimeEngine.subscribe(() => setAudioState(chimeEngine.getState()));
  }, []);

  useEffect(() => {
    const target = new Date('2026-12-19T18:00:00+05:30').getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const momentStyles = [
    'from-[#FFE4E6] to-[#FECDD3] border-[#FB7185]/50 text-[#9F1239]',
    'from-[#FEF3C7] to-[#FDE68A] border-[#F59E0B]/50 text-[#92400E]',
    'from-[#CCFBF1] to-[#99F6E4] border-[#14B8A6]/50 text-[#115E59]',
  ];

  const getIcon = (name: 'cake' | 'sparkles' | 'utensils') => {
    if (name === 'cake') return <Cake className="w-6 h-6" />;
    if (name === 'sparkles') return <Sparkles className="w-6 h-6" />;
    return <Utensils className="w-6 h-6" />;
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FFFDF8] text-[#1E1B4B] overflow-x-hidden">
      {/* Floating Music Controller */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-1.5 rounded-full border-2 border-[#FB7185] bg-white/95 p-1.5 shadow-lg backdrop-blur-md">
        <button
          type="button"
          onClick={() => chimeEngine.togglePlay()}
          aria-label={audioState.isPlaying ? 'Pause birthday music' : 'Play birthday music'}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FB7185] to-[#F59E0B] px-3 py-1.5 text-xs font-playful font-semibold text-white"
        >
          {audioState.isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
          <span className="hidden sm:inline">{audioState.isPlaying ? 'Playing' : 'Play Music'}</span>
          <Music className="w-3.5 h-3.5 sm:hidden" />
        </button>
        <button
          type="button"
          onClick={() => chimeEngine.toggleMute()}
          aria-label="Toggle mute"
          className="rounded-full p-1.5 text-[#E11D48] hover:bg-[#FFF1F2] transition"
        >
          {audioState.isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* 1. HERO WITH SOFT PASTEL PINK, CREAM & CHAMPAGNE GOLD */}
      <section className="relative pt-2 pb-16 px-4 bg-gradient-to-b from-[#FFF5F7] via-[#FCE7F3]/50 to-[#FFFDF9] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-12"
          style={{ backgroundImage: `url(${BIRTHDAY_DATA.backgrounds.hero})` }}
        />
        <ConfettiDots />
        <BuntingFlags />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-3xl mx-auto mt-6 rounded-[2.5rem] border-2 border-[#D4AF62]/65 bg-[#FFFDF9]/90 backdrop-blur-md p-8 sm:p-12 text-center shadow-[0_20px_60px_rgba(159,18,57,0.08)]"
        >
          <BalloonCluster className="w-24 h-28 mx-auto -mt-2 mb-2" />

          <p className="text-xs font-playful uppercase tracking-[0.24em] text-[#BE185D] font-semibold">
            {BIRTHDAY_DATA.parents} Invite You
          </p>

          <motion.h1
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 160 }}
            className="font-script text-6xl sm:text-8xl text-confetti-gradient mt-2 leading-none"
          >
            {BIRTHDAY_DATA.childName}
          </motion.h1>

          <p className="font-playful text-xl sm:text-2xl font-bold text-[#4C1D24] mt-2">
            {BIRTHDAY_DATA.turningAge}
          </p>

          <div className="mx-auto my-6 w-44 h-56 sm:w-52 sm:h-64 arch-frame p-1.5 bg-gradient-to-tr from-[#FB7185] via-[#FBBF24] to-[#2DD4BF] shadow-xl">
            <img
              src={BIRTHDAY_DATA.portrait}
              alt={BIRTHDAY_DATA.fullName}
              className="w-full h-full object-cover arch-frame"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF3C7] border border-[#F59E0B]/40 px-4 py-2 font-medium text-[#92400E]">
              <Calendar className="w-4 h-4 text-[#D97706]" />
              {BIRTHDAY_DATA.date} · {BIRTHDAY_DATA.time}
            </span>
            <a
              href={BIRTHDAY_DATA.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#E0F2FE] border border-[#38BDF8]/40 px-4 py-2 font-medium text-[#075985] hover:bg-[#BAE6FD] transition"
            >
              <MapPin className="w-4 h-4 text-[#0284C7]" />
              {BIRTHDAY_DATA.venue}, {BIRTHDAY_DATA.city}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto mt-7">
            {[
              { l: 'Days', v: timeLeft.days, bg: 'bg-[#FFE4E6] text-[#BE123C]' },
              { l: 'Hrs', v: timeLeft.hours, bg: 'bg-[#FEF3C7] text-[#B45309]' },
              { l: 'Min', v: timeLeft.minutes, bg: 'bg-[#CCFBF1] text-[#0F766E]' },
              { l: 'Sec', v: timeLeft.seconds, bg: 'bg-[#EDE9FE] text-[#6D28D9]' },
            ].map((b) => (
              <div key={b.l} className={`rounded-2xl py-3 px-2 ${b.bg}`}>
                <div className="font-playful text-2xl sm:text-3xl font-bold">
                  {String(b.v).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-wider font-semibold">{b.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2. PARTY HIGHLIGHTS WITH SHORT EVENT CONTENTS */}
      <section className="relative py-14 px-4 bg-[#FFFDF8]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playful text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-8">
            Party Highlights
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {BIRTHDAY_DATA.moments.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className={`rounded-3xl border-2 bg-gradient-to-br p-6 flex flex-col items-center gap-2.5 shadow-sm ${
                  momentStyles[idx % momentStyles.length]
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center shadow-sm">
                  {getIcon(item.icon)}
                </div>
                <h3 className="font-playful text-lg font-bold">{item.title}</h3>
                <p className="text-xs font-semibold uppercase tracking-widest opacity-85">
                  {item.time}
                </p>
                <p className="text-xs leading-relaxed opacity-90 mt-1">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LITTLE STAR GALLERY (SINGLE KID) */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-[#F0FDF4] via-[#EFF6FF] to-[#FFF1F2] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${BIRTHDAY_DATA.backgrounds.gallery})` }}
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h2 className="font-playful text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-10">
            Little Star Gallery
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {BIRTHDAY_DATA.gallery.map((photo, idx) => (
              <motion.button
                type="button"
                key={photo.caption}
                onClick={() => setSelectedPhoto(photo)}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                className="group text-center rounded-3xl bg-white p-2.5 border-2 border-[#FBBF24]/45 shadow-md hover:-translate-y-1 transition"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="mt-2.5 mb-1 font-playful text-sm font-semibold text-[#1E1B4B]">
                  {photo.caption}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VENUE MAP & FOOTER */}
      <section className="py-14 px-4 bg-[#FFFDF8] text-center">
        <div className="max-w-xl mx-auto rounded-3xl border-2 border-[#38BDF8]/40 bg-[#F0F9FF] p-8 shadow-sm">
          <h3 className="font-playful text-xl font-bold text-[#0C4A6E]">
            {BIRTHDAY_DATA.venue}
          </h3>
          <p className="text-sm text-[#0369A1] mt-1">
            {BIRTHDAY_DATA.city} · {BIRTHDAY_DATA.date} · {BIRTHDAY_DATA.time}
          </p>
          <a
            href={BIRTHDAY_DATA.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-7 py-3 text-xs sm:text-sm font-playful font-semibold uppercase tracking-wider text-white shadow hover:bg-[#0369A1] transition"
          >
            <MapPin className="w-4 h-4" />
            Google Maps Directions
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <footer className="bg-[#1E1B4B] text-white py-10 px-4 text-center">
        <p className="font-script text-4xl text-[#FDE68A]">Bless Our Little One</p>
        <p className="text-xs uppercase tracking-[0.22em] text-white/75 mt-2">
          {BIRTHDAY_DATA.parents}
        </p>

        <button
          type="button"
          onClick={onReplayCover}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2 text-xs uppercase tracking-wider text-[#FDE68A] hover:bg-white/10 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Replay Invite
        </button>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/65">
          <span className="inline-flex items-center gap-1.5">
            Crafted with <Heart className="w-3 h-3 text-[#FB7185] fill-[#FB7185]" />
          </span>
          <a
            href="https://github.com/dyuforge"
            target="_blank"
            rel="noreferrer"
            className="text-[#FDE68A] hover:underline font-semibold"
          >
            DYUFORGE
          </a>
          <span>·</span>
          <a href="tel:+918088387310" className="text-[#FDE68A] hover:underline">
            8088387310
          </a>
        </div>
      </footer>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-3xl bg-white p-4 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 rounded-full bg-[#FFF1F2] p-1.5 text-[#E11D48]"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.caption}
                className="w-full max-h-[70vh] object-contain rounded-2xl"
              />
              <p className="font-playful text-lg font-semibold text-[#1E1B4B] mt-3">
                {selectedPhoto.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
