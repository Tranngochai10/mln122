import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children }) {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#020713]/85 backdrop-blur-lg"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="modal-panel relative w-full max-w-3xl max-h-[85vh] overflow-x-hidden overflow-y-auto rounded-3xl border border-gold-400/20 glass-card shadow-[0_35px_100px_rgba(0,0,0,.65)] z-10 custom-scrollbar flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 p-6 border-b border-white/10 sticky top-0 bg-[#0b1729]/90 backdrop-blur-xl z-10 min-w-0">
              <h3 className="text-2xl font-semibold text-gradient-gold min-w-0 break-words">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="p-2.5 text-slate-400 hover:text-white rounded-xl border border-transparent hover:border-white/10 hover:bg-white/8 transition-all"
                aria-label="Đóng"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 flex-1 text-slate-200 min-w-0 overflow-x-hidden break-words">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
