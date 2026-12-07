import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { AnimatePresence } from './AnimatePresence';
import { useEscapeKey } from '../../hooks/useEscapeKey';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  width?: 'md' | 'lg';
  label: string;
}

export function Modal({ open, onClose, children, width = 'lg', label }: ModalProps) {
  useEscapeKey(onClose, open);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-ink/55 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
          role="presentation"
        >
          <motion.section
            aria-label={label}
            aria-modal="true"
            className={`relative my-auto w-full ${width === 'md' ? 'max-w-lg' : 'max-w-4xl'} overflow-hidden rounded-3xl bg-canvas shadow-2xl`}
            initial={{ opacity: 0, y: 22, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            role="dialog"
          >
            <button type="button" onClick={onClose} aria-label="Close dialog" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-stone">
              <X size={18} />
            </button>
            {children}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
