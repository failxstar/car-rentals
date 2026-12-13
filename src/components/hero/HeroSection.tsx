import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowRight, Compass, MessageSquare } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { useBooking } from '../../context/BookingContext';
import { AutomotiveHero3D } from './AutomotiveHero3D';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [scrollProgress, setScrollProgress] = useState(0);
  const { openEnquiry } = useBooking();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProgress(Math.min(1, Math.max(0, latest)));
  });

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[92vh] lg:min-h-[115vh] bg-[#07080A] overflow-x-clip"
    >
      {/* Sticky viewport stage so the 3D scene responds smoothly while scrolling */}
      <div className="sticky top-0 h-[92vh] lg:h-screen w-full overflow-hidden flex items-center">
        <AutomotiveHero3D scrollProgress={scrollProgress} reducedMotion={reducedMotion} />

        {/* Atmospheric vignette ensuring crisp editorial legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(7,8,10,0.94) 0%, rgba(7,8,10,0.72) 42%, rgba(7,8,10,0.18) 78%, rgba(7,8,10,0.4) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, #07080A 0%, transparent 100%)',
          }}
        />

        {/* Hero editorial copy & actions */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 pb-12">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111317]/90 border border-[#D6B46C]/30 text-xs text-[#E8D5A3] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6B46C]" />
              <span>{SITE_CONFIG.brand.demoNote}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-[#F4F2ED] mb-5">
              Private mobility,
              <br />
              <span className="champagne-gradient-text">tailored to every journey.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#9A9FA8] leading-relaxed mb-8 max-w-lg">
              Self-drive hatchbacks, family 7-seater MUVs, highway SUVs, and chauffeur-driven
              executive sedans—backed by transparent daily tariffs and direct concierge
              confirmation.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/fleet"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] font-semibold text-sm transition-colors shadow-[0_0_28px_rgba(214,180,108,0.25)]"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Full Fleet</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111317]/90 hover:bg-[#191C22] border border-[#262A33] hover:border-[#D6B46C]/50 text-[#F4F2ED] font-medium text-sm transition-colors"
              >
                <span>Our Services</span>
              </Link>

              <button
                type="button"
                onClick={() => openEnquiry(null)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-[#E8D5A3] hover:text-[#F4F2ED] hover:bg-white/5 text-sm font-medium transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#D6B46C]" />
                <span>Quick Enquiry</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll progression indicator */}
        <div className="hidden lg:flex absolute bottom-8 right-8 z-10 items-center gap-3 text-xs text-[#9A9FA8]">
          <div className="w-24 h-1 rounded-full bg-[#191C22] overflow-hidden">
            <div
              className="h-full bg-[#D6B46C] transition-[width] duration-150"
              style={{ width: `${Math.max(12, Math.round(scrollProgress * 100))}%` }}
            />
          </div>
          <span className="text-[#9A9FA8]">Studio perspective</span>
        </div>
      </div>
    </section>
  );
}
