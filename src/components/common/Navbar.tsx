import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Menu, Sparkles, UserRound, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { AnimatePresence } from './AnimatePresence';

const links = [
  { to: '/outfits', label: 'Explore' },
  { to: '/inspiration', label: 'Occasions' },
  { to: '/try-on', label: 'Virtual try-on' },
];

function Brand() {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="FitMirror AI home">
      <span className="relative grid h-9 w-9 place-items-center rounded-full border border-ink/15 transition group-hover:border-bronze">
        <span className="absolute h-[19px] w-[19px] rounded-full border border-bronze" />
        <span className="absolute h-[11px] w-[11px] rounded-full border border-ink" />
      </span>
      <span className="font-display text-[27px] font-semibold leading-none tracking-[-0.045em] text-ink">fitmirror<span className="ml-1 text-[9px] font-sans font-medium uppercase tracking-[0.16em] text-bronze">AI</span></span>
    </Link>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { savedLooks, favorites } = useApp();
  const navLinkClass = ({ isActive }: { isActive: boolean }) => `relative py-2 text-[12px] font-medium tracking-wide transition ${isActive ? 'text-ink' : 'text-muted hover:text-ink'} after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-bronze after:transition-transform ${isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-canvas/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Brand />
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map((link) => <NavLink key={link.to} to={link.to} className={navLinkClass}>{link.label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link to="/wardrobe" className="relative grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-stone" aria-label={`My wardrobe, ${savedLooks.length} saved looks and ${favorites.length} favourites`}>
            <Heart size={17} strokeWidth={1.6} />
            {(savedLooks.length + favorites.length > 0) && <span className="absolute right-[5px] top-[5px] h-1.5 w-1.5 rounded-full bg-bronze" />}
          </Link>
          <Link to="/profile" className="grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-stone" aria-label="Your profile"><UserRound size={17} strokeWidth={1.6} /></Link>
          <Link to="/try-on" className="ml-2 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[11px] font-medium tracking-wide text-white transition hover:bg-bronze">
            <Sparkles size={14} /> Try your look
          </Link>
        </div>
        <button type="button" className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-stone md:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="absolute inset-x-0 top-full border-b border-line bg-canvas px-5 pb-6 pt-3 shadow-soft md:hidden" aria-label="Mobile navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            <div className="mx-auto flex max-w-[1440px] flex-col">
              {links.map((link) => <NavLink key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className={({ isActive }) => `border-b border-line py-4 text-sm ${isActive ? 'text-bronze' : 'text-ink'}`}>{link.label}</NavLink>)}
              <Link to="/wardrobe" onClick={() => setMenuOpen(false)} className="border-b border-line py-4 text-sm text-ink">My wardrobe <span className="text-muted">({savedLooks.length})</span></Link>
              <Link to="/profile" onClick={() => setMenuOpen(false)} className="py-4 text-sm text-ink">Profile</Link>
              <Link to="/try-on" onClick={() => setMenuOpen(false)} className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-xs text-white"><Sparkles size={14} /> Start a try-on</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
