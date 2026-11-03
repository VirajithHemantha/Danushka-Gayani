import { motion } from 'motion/react';
import { Music, VolumeX, Heart } from 'lucide-react';
import { Hero } from './Hero';
import { FloatingPetals } from './FloatingPetals';
import { CoupleDetails } from './CoupleDetails';
import { CeremonyDetails } from './CeremonyDetails';
import { Location } from './Location';
import { Timeline } from './Timeline';
import { Countdown } from './Countdown';
import { RSVPForm } from './RSVPForm';
import { WishesSection } from './WishesSection';
import { InviteeBanner } from './InviteeBanner';
import { DeferredMount } from './DeferredMount';
import { BottomCornerLily } from './LilyAccent';

interface InvitationContentProps {
  active: boolean;
  eventParam: string;
  fullInviteeName: string;
  eventLabel: string;
  weddingDate: Date;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function InvitationContent({
  active,
  eventParam,
  fullInviteeName,
  eventLabel,
  weddingDate,
  isMusicPlaying,
  onToggleMusic,
}: InvitationContentProps) {
  if (!active) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="font-sans text-stone-800 bg-brand-blush selection:bg-brand-plum/20"
    >
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        onClick={onToggleMusic}
        className="fixed top-6 right-6 z-50 w-12 sm:w-14 h-12 sm:h-14 bg-white/70 backdrop-blur-md rounded-full shadow-[0_8px_30px_rgba(126,95,174,0.15)] flex items-center justify-center border border-brand-lavender/50 text-brand-plum hover:scale-105 transition-all duration-300"
      >
        {isMusicPlaying ? (
          <Music className="w-5 h-5 sm:w-6 sm:h-6" />
        ) : (
          <VolumeX className="w-5 h-5 sm:w-6 sm:h-6" />
        )}
      </motion.button>

      <FloatingPetals />
      <Hero event={eventParam} inviteeName={fullInviteeName} />

      {fullInviteeName && (
        <DeferredMount active={active} delay={80}>
          <InviteeBanner inviteeName={fullInviteeName} eventLabel={eventLabel} />
        </DeferredMount>
      )}

      <DeferredMount active={active} delay={120} minHeight="40vh">
        <div className="py-24 sm:py-32 bg-gradient-to-b from-brand-blush via-white to-brand-blush relative overflow-hidden">
          {/* Watermark Background Image covering full section including padding */}
          <div className="absolute inset-x-0 bottom-0 top-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-10 mix-blend-multiply">
            <img 
              src="/WhatsApp%20Image%202026-07-09%20at%2021.34.28.jpeg" 
              alt="Watermark background" 
              className="w-full h-full object-cover object-top sm:object-center sepia contrast-125" 
            />
          </div>
          {/* Calla lilies tucked into the bottom corners */}
          <BottomCornerLily variant="pair" side="left" sizeClassName="w-14 sm:w-24 lg:w-32" />
          <BottomCornerLily variant="single" side="right" sizeClassName="w-16 sm:w-28 lg:w-40" delay={0.2} />
          <div className="relative z-10">
            <CoupleDetails />
          </div>
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={180} minHeight="40vh">
        <div className="py-24 sm:py-32 bg-white relative overflow-hidden">
          <BottomCornerLily variant="single" side="right" sizeClassName="w-16 sm:w-28 lg:w-44" />
          <div className="relative z-10">
            <CeremonyDetails event={eventParam} />
          </div>
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={240} minHeight="40vh">
        <div className="pt-24 pb-12 sm:py-32 bg-gradient-to-b from-white via-brand-rose/30 to-brand-blush relative overflow-hidden">
          <Location event={eventParam} />
        </div>
      </DeferredMount>



      <DeferredMount active={active} delay={360} minHeight="20vh">
        <div className="py-24 sm:py-32 relative overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="/ChatGPT Image Jul 5, 2026, 02_20_06 AM.png"
              alt="Countdown Background"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto px-6 mb-16 text-center">
            <span className="text-stone-900 uppercase tracking-[0.4em] text-[10px] sm:text-[11px] font-bold drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
              The Wait Is Almost Over
            </span>
          </div>
          <div className="relative z-10">
            <Countdown targetDate={weddingDate} />
          </div>
          <BottomCornerLily variant="pair" side="left" sizeClassName="w-14 sm:w-24 lg:w-32" />
          <BottomCornerLily variant="single" side="right" sizeClassName="w-16 sm:w-28 lg:w-40" delay={0.2} />
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={420} minHeight="30vh">
        <div className="py-24 sm:py-32 bg-brand-blush relative overflow-hidden">
          <div className="relative z-10">
            <RSVPForm inviteeName={fullInviteeName} eventName={eventLabel} />
          </div>
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={480} minHeight="30vh">
        <div className="py-24 sm:py-32 bg-gradient-to-b from-brand-blush to-white relative mt-10 overflow-hidden">
          {/* One soft lily watermark as the section background */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none flex items-end justify-center gap-6 sm:gap-16 opacity-[0.07]">
            <img src="/images/calla-lily-pair.png" alt="" loading="lazy" className="h-[70%] w-auto max-w-none" />
            <img src="/images/calla-lily-single.png" alt="" loading="lazy" className="h-[62%] w-auto max-w-none" />
          </div>
          <div className="relative z-10">
            <WishesSection inviteeName={fullInviteeName} />
          </div>
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={520}>
        <footer className="py-12 bg-white border-t border-brand-lavender/20 text-center relative overflow-hidden mt-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-lavender/10 blur-[80px] rounded-full pointer-events-none" />
          <BottomCornerLily variant="pair" side="left" className="hidden sm:block" sizeClassName="w-20 lg:w-24" />
          <BottomCornerLily variant="single" side="right" className="hidden sm:block" sizeClassName="w-24 lg:w-28" delay={0.15} />
          <Heart className="relative w-6 h-6 mx-auto mb-6 text-brand-plum fill-brand-lavender/20" />
          <p className="relative font-names text-4xl sm:text-5xl text-stone-800 mb-2">Akila & Sanduni</p>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.4em] font-sans text-stone-400 font-semibold block mb-8">
            May 17, 2027
          </span>
          <p className="text-stone-400 text-xs mt-2 font-sans tracking-wider px-6">
            Want a beautiful wedding website like this? Create yours with{' '}
            <a target="_blank" rel="noreferrer" className="text-brand-plum font-semibold hover:text-[#6a4c9c] underline underline-offset-2 transition-colors" href="https://wa.me/94707819074">invitemint</a>
          </p>
        </footer>
      </DeferredMount>
    </motion.div>
  );
}
