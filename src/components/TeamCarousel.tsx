import { motion } from "framer-motion";
import { Users, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import teamMember1 from "@/assets/compressed-images/tp-khoza.jpg";
import teamMember2 from "@/assets/compressed-images/thembi-mlangeni.jpg";
import teamMember3 from "@/assets/compressed-images/judy-rawson.jpg";
import teamMember4 from "@/assets/compressed-images/phemelo-sekatla.jpg";
import firmLogo from "@/assets/compressed-images/tp-khoza-logo.png";

const teamMembers = [
  { name: "TP Khoza", role: "Director", specialization: "Corporate Litigation & Commercial Strategy", image: teamMember1 },
  { name: "Thembi Mlangeni", role: "Associate", specialization: "Family Law & Mediation", image: teamMember2 },
  { name: "Judy Rawson", role: "Candidate Attorney", specialization: "Property & Conveyancing", image: teamMember3 },
  { name: "Phemelo Sekatla", role: "Client Liaison Officer", specialization: "Commercial Contracts & Compliance", image: teamMember4 },
];

const TeamCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number>(0);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const rafId = useRef<number>(0);

  const scrollByDesktop = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    cancelAnimationFrame(rafId.current);
    const start = container.scrollLeft;
    const amount = 304;
    const target = Math.max(0, Math.min(start + (direction === "right" ? amount : -amount), container.scrollWidth - container.clientWidth));
    const duration = 320;
    const startTime = performance.now();
    const easeInOut = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      container.scrollLeft = start + (target - start) * easeInOut(progress);
      if (progress < 1) rafId.current = requestAnimationFrame(step);
    };
    rafId.current = requestAnimationFrame(step);
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev < teamMembers.length - 1 ? prev + 1 : prev));
  };

  return (
    <section id="team" className="bg-background py-20 md:py-28">
      <div className="section-container">
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow-badge mx-auto mb-4 inline-flex">
            <Users className="h-4 w-4 text-accent" />
            <span>Our Attorneys</span>
          </div>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Meet the Team
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Experienced attorneys dedicated to delivering exceptional legal outcomes for every client.
          </p>
        </motion.div>

        {/* Desktop navigation buttons */}
        <div className="hidden md:flex justify-end gap-2 mb-6">
          <button onClick={() => scrollByDesktop("left")} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-secondary" aria-label="Scroll left">←</button>
          <button onClick={() => scrollByDesktop("right")} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-secondary" aria-label="Scroll right">→</button>
        </div>

        {/* Mobile: single card with button navigation (no swipe). Desktop: scrollable row */}
        {isMobile ? (
          <div className="relative">
            {/* Mobile carousel container - swipe enabled */}
            <div
              className="overflow-hidden"
              onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
              onTouchEnd={(e) => {
                const delta = touchStartX.current - e.changedTouches[0].clientX;
                if (Math.abs(delta) > 50) { if (delta > 0) goToNext(); else goToPrev(); }
              }}
            >
              <motion.div
                className="flex"
                animate={{ x: `calc(-${activeIndex * 100}% - ${activeIndex * 24}px)` }}
                transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              >
                {teamMembers.map((member, i) => (
                  <div
                    key={i}
                    className="w-full flex-shrink-0 px-4 first:pl-0 last:pr-0"
                    style={{ marginRight: i < teamMembers.length - 1 ? "24px" : "0" }}
                  >
                    <div
                      className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <img src={member.image} alt={member.name} className="h-full w-full object-cover" loading="lazy" />
                        <div className="absolute top-2.5 left-2.5">
                          <img src={firmLogo} alt="TP Khoza Attorneys" className="h-6 w-auto opacity-75 drop-shadow-md" />
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="font-heading text-lg font-semibold text-foreground">{member.name}</h3>
                        <p className="mt-0.5 text-sm font-medium text-accent">{member.role}</p>
                        <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{member.specialization}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Mobile navigation buttons */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                onClick={goToPrev}
                disabled={activeIndex === 0}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border/50 bg-card/80 backdrop-blur-sm shadow-lg transition-all duration-200 hover:bg-secondary hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                aria-label="Previous team member"
              >
                <ChevronLeft className="h-5 w-5 text-foreground" />
              </button>
              
              {/* Dots indicator */}
              <div className="flex gap-2">
                {teamMembers.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? "bg-accent w-6"
                        : "bg-border hover:bg-muted-foreground"
                    }`}
                    aria-label={`Go to team member ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={goToNext}
                disabled={activeIndex === teamMembers.length - 1}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border/50 bg-card/80 backdrop-blur-sm shadow-lg transition-all duration-200 hover:bg-secondary hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                aria-label="Next team member"
              >
                <ChevronRight className="h-5 w-5 text-foreground" />
              </button>
            </div>
          </div>
        ) : (
          /* Desktop: scrollable row */
          <div
            ref={scrollRef}
            className="no-scrollbar flex gap-6 overflow-x-auto pb-4 -mx-4 px-4"
          >
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className="w-[280px] flex-shrink-0 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img src={member.image} alt={member.name} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute top-2.5 left-2.5">
                    <img src={firmLogo} alt="TP Khoza Attorneys" className="h-6 w-auto opacity-75 drop-shadow-md" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">{member.role}</p>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{member.specialization}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TeamCarousel;
