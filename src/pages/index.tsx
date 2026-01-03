import React from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import BigButton from '../components/BigButton';
import { typography, spacing, colors, commonStyles } from '../styles/design-system';
import { useLanguage } from '../contexts/LanguageContext';

const LandingPage: React.FC = () => {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 text-6xl"
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🌟
        </motion.div>
        <motion.div
          className="absolute top-40 right-20 text-5xl"
          animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute bottom-40 left-20 text-5xl"
          animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
        >
          🎈
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-10 text-6xl"
          animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: 1.5 }}
        >
          🎨
        </motion.div>
      </div>

      <motion.div 
        className={`text-center ${spacing.section.marginBottom} w-full max-w-4xl px-4 relative z-10`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
      >
        <h1 className={`${typography.h1} ${colors.text.white} mb-6 break-words drop-shadow-lg`}>
          🎮 {t('main.title')} 🎮
        </h1>
        <p className={`${typography.body1} ${colors.text.white} break-words drop-shadow-md`}>
          🏳️ 📚 🔢 {t('main.subtitle')} 🏳️ 📚 🔢
        </p>
      </motion.div>
      
      <div className={`flex flex-col sm:flex-row justify-center items-center ${spacing.gap.large} w-full px-4 relative z-10`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex justify-center"
        >
          <div 
            onClick={() => router.push('/flags')}
            className="flex flex-col items-center cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-red-400 to-pink-500 rounded-3xl p-8 shadow-2xl transform transition-all duration-300 hover:scale-110 hover:rotate-2 mb-4 w-48 h-48 flex items-center justify-center">
              <span className="text-8xl">🏳️</span>
            </div>
            <BigButton
              onClick={() => router.push('/flags')}
              icon="🏳️"
              size="large"
              className="text-2xl !px-10 !py-6 !h-auto shadow-2xl hover:scale-105 min-w-[200px]"
            >
              {t('main.flags')}
            </BigButton>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="flex justify-center"
        >
          <div 
            onClick={() => router.push('/letters')}
            className="flex flex-col items-center cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-cyan-400 to-teal-500 rounded-3xl p-8 shadow-2xl transform transition-all duration-300 hover:scale-110 hover:rotate-2 mb-4 w-48 h-48 flex items-center justify-center">
              <span className="text-8xl">📚</span>
            </div>
            <BigButton
              onClick={() => router.push('/letters')}
              icon="📝"
              size="large"
              variant="secondary"
              className="text-2xl !px-10 !py-6 !h-auto shadow-2xl hover:scale-105 min-w-[200px]"
            >
              {t('main.letters')}
            </BigButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, type: "spring" }}
          className="flex justify-center"
        >
          <div 
            onClick={() => router.push('/numbers')}
            className="flex flex-col items-center cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl p-8 shadow-2xl transform transition-all duration-300 hover:scale-110 hover:rotate-2 mb-4 w-48 h-48 flex items-center justify-center">
              <span className="text-8xl">🔢</span>
            </div>
            <BigButton
              onClick={() => router.push('/numbers')}
              icon="🔢"
              size="large"
              className="text-2xl !px-10 !py-6 !h-auto shadow-2xl hover:scale-105 min-w-[200px] bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500"
            >
              {t('main.numbers')}
            </BigButton>
          </div>
        </motion.div>
      </div>

    </div>
  );
};

export default LandingPage; 