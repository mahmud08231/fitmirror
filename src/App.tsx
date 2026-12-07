import { MotionConfig, motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from './components/common/AnimatePresence';
import { Footer } from './components/common/Footer';
import { Navbar } from './components/common/Navbar';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { TryOnPage } from './pages/TryOnPage';
import { WardrobePage } from './pages/WardrobePage';
import { InspirationPage } from './pages/InspirationPage';
import { ProfilePage } from './pages/ProfilePage';

function NotFoundPage() {
  return (
    <div className="page-container flex min-h-[58vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-[10px] uppercase tracking-[0.24em] text-bronze">The page is still getting dressed</p>
      <h1 className="mt-4 font-display text-6xl text-ink">A little off the rack.</h1>
      <p className="mt-3 max-w-sm text-sm leading-6 text-muted">We couldn’t find that page. Let’s take you back to the pieces we know.</p>
      <Link to="/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-xs text-white"><ArrowLeft size={14} /><Home size={14} /> Back home</Link>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/outfits" element={<ExplorePage />} />
          <Route path="/try-on" element={<TryOnPage />} />
          <Route path="/wardrobe" element={<WardrobePage />} />
          <Route path="/inspiration" element={<InspirationPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
      <div id="top" className="min-h-screen bg-canvas">
        <Navbar />
        <main><AnimatedRoutes /></main>
        <Footer />
      </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
