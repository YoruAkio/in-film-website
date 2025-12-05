'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const loadingTexts = [
  'Loading...',
  'Memuat...',
  '読み込み中...',
  'Chargement...',
  'Cargando...',
  'Wird geladen...',
];

interface LoadingProps {
  interval?: number;
}

// @note loading component with animated multilingual text that cycles through different languages
export function Loading({ interval = 1500 }: LoadingProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % loadingTexts.length);
    }, interval);

    return () => clearInterval(timer);
  }, [interval]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <AnimatePresence mode="wait">
        <motion.h2
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="text-2xl md:text-3xl font-bold text-foreground"
        >
          {loadingTexts[currentIndex]}
        </motion.h2>
      </AnimatePresence>
    </div>
  );
}
