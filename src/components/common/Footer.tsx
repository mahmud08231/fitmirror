import { ArrowUpRight, Instagram, MoveUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label="FitMirror AI home">
              <span className="relative grid h-9 w-9 place-items-center rounded-full border border-white/30"><span className="absolute h-[19px] w-[19px] rounded-full border border-bronze" /><span className="absolute h-[11px] w-[11px] rounded-full border border-white" /></span>
              <span className="font-display text-[27px] font-semibold tracking-[-0.045em]">fitmirror<span className="ml-1 text-[9px] font-sans font-medium uppercase tracking-[0.16em] text-bronze">AI</span></span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">See it. Try it. Love it. Before you buy it. A calmer way to find the look that feels like you.</p>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Visit Instagram" className="mt-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition hover:border-bronze hover:text-bronze"><Instagram size={16} /></a>
          </div>
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">Discover</p>
            <div className="flex flex-col gap-3 text-sm text-white/75"><Link className="hover:text-bronze" to="/outfits">Explore outfits</Link><Link className="hover:text-bronze" to="/inspiration">Occasion edit</Link><Link className="hover:text-bronze" to="/try-on">Virtual try-on studio</Link></div>
          </div>
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">Your space</p>
            <div className="flex flex-col gap-3 text-sm text-white/75"><Link className="hover:text-bronze" to="/wardrobe">Saved looks</Link><Link className="hover:text-bronze" to="/profile">Your profile</Link><Link className="hover:text-bronze" to="/profile">Privacy settings</Link></div>
          </div>
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">A note from us</p>
            <p className="text-sm leading-6 text-white/60">The studio's current preview is a sample reference. It is not an AI edit of your own photo.</p>
            <Link to="/try-on" className="mt-4 inline-flex items-center gap-1 text-xs text-bronze">How the studio works <ArrowUpRight size={14} /></Link>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-6 text-[10px] text-white/40 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} FitMirror AI. Made for more considered getting dressed.</span>
          <a href="#top" className="inline-flex items-center gap-2 transition hover:text-white">Back to top <MoveUpRight size={12} /></a>
        </div>
      </div>
    </footer>
  );
}
