import { motion } from 'framer-motion';
import { PartyPopper } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/birthdayData';
import { BalloonCluster, BuntingFlags, ConfettiDots } from './IndianMotifs';

interface InviteCoverProps {
  onOpen: () => void;
}

export function InviteCover({ onOpen }: InviteCoverProps) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 py-10 bg-gradient-to-br from-[#FFF5F7] via-[#FFFDF9] to-[#FCE7F3]">
      {/* Subtle festive background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${BIRTHDAY_DATA.backgrounds.hero})` }}
      />
      <ConfettiDots />

      <div className="absolute top-0 left-0 right-0 z-10">
        <BuntingFlags />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="relative z-10 max-w-md w-full rounded-[2.25rem] border-2 border-[#D4AF62]/65 bg-[#FFFDF9]/92 backdrop-blur-md p-8 text-center shadow-[0_24px_64px_rgba(159,18,57,0.1)]"
      >
        <BalloonCluster className="w-20 h-24 absolute -top-10 -right-5 pointer-events-none hidden sm:block" />

        <span className="inline-block rounded-full bg-[#FFE4E6] text-[#E11D48] px-4 py-1 text-xs font-playful font-semibold tracking-wider uppercase mb-4">
          You&apos;re Invited!
        </span>

        <div className="mx-auto w-36 h-44 arch-frame p-1.5 bg-gradient-to-tr from-[#FB7185] via-[#FBBF24] to-[#2DD4BF] shadow-md mb-5">
          <img
            src={BIRTHDAY_DATA.portrait}
            alt={BIRTHDAY_DATA.fullName}
            className="w-full h-full object-cover arch-frame"
          />
        </div>

        <h1 className="font-script text-6xl text-confetti-gradient leading-tight">
          {BIRTHDAY_DATA.childName}
        </h1>
        <p className="font-playful text-lg font-semibold text-[#1E1B4B] tracking-wide mt-1">
          Turns One!
        </p>

        <p className="text-sm text-[#475569] mt-2 mb-7">
          {BIRTHDAY_DATA.date} · {BIRTHDAY_DATA.city}
        </p>

        <button
          onClick={onOpen}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FB7185] via-[#F59E0B] to-[#14B8A6] px-8 py-3.5 text-sm font-playful font-semibold uppercase tracking-wider text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
        >
          <PartyPopper className="w-4 h-4" />
          Open Celebration
        </button>
      </motion.div>
    </div>
  );
}
