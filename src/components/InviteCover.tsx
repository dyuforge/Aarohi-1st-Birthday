import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { LotusMandala, ToranGarland } from './IndianMotifs';

interface InviteCoverProps {
  onOpen: () => void;
}

export function InviteCover({ onOpen }: InviteCoverProps) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 py-10">
      {/* Full-bleed Indian festive background image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${BIRTHDAY_DATA.backgrounds.hero})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#04231F]/85 via-[#062C27]/80 to-[#041E1A]/95" />

      {/* Top Toran */}
      <div className="absolute top-0 left-0 right-0 z-10">
        <ToranGarland />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-md w-full rounded-3xl border border-[#F59E0B]/45 bg-[#062C27]/75 backdrop-blur-md p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
      >
        <div className="flex justify-center mb-3">
          <LotusMandala className="w-16 h-16 animate-[spin_28s_linear_infinite]" />
        </div>

        <p className="text-xs uppercase tracking-[0.28em] text-[#FDE68A] mb-3">
          Shubh Birthday Invite
        </p>

        {/* Kid portrait from internet */}
        <div className="mx-auto w-36 h-44 arch-frame p-1 bg-gradient-to-b from-[#FDE68A] via-[#F59E0B] to-[#B45309] shadow-lg mb-5">
          <img
            src={BIRTHDAY_DATA.portrait}
            alt={BIRTHDAY_DATA.fullName}
            className="w-full h-full object-cover arch-frame"
          />
        </div>

        <h1 className="font-script text-5xl sm:text-6xl text-gold-gradient leading-tight">
          {BIRTHDAY_DATA.childName}
        </h1>
        <p className="font-display text-sm sm:text-base tracking-[0.2em] text-[#FFFDF7]/90 uppercase mt-1">
          Turns One
        </p>

        <p className="text-sm text-[#FDE68A]/85 mt-3 mb-7">
          {BIRTHDAY_DATA.date} · {BIRTHDAY_DATA.city}
        </p>

        <button
          onClick={onOpen}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-[#04231F] shadow-[0_0_30px_rgba(245,158,11,0.45)] hover:scale-105 active:scale-95 transition-transform"
        >
          <Sparkles className="w-4 h-4" />
          Open Invitation
        </button>
      </motion.div>
    </div>
  );
}
