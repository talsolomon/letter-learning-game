import React from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import BigButton from '@/components/BigButton';
import { typography, colors, commonStyles, spacing } from '@/styles/design-system';
import { useLanguage } from '@/contexts/LanguageContext';

const CategoryPage: React.FC = () => {
  const router = useRouter();
  const { category } = router.query;
  const { t } = useLanguage();

  const getTitle = () => {
    switch (category) {
      case 'flags':
        return { text: t('main.flags'), icon: '🏳️' };
      case 'letters':
        return { text: t('main.letters'), icon: 'ABC' };
      case 'numbers':
        return { text: t('main.numbers'), icon: '123' };
      default:
        return { text: '', icon: '' };
    }
  };

  const { text, icon } = getTitle();

  if (!text) {
    return null; // or a 404 page
  }

  // Get icons for each category
  const getCategoryIcon = () => {
    switch (category) {
      case 'flags':
        return '🏳️';
      case 'letters':
        return '📚';
      case 'numbers':
        return '🔢';
      default:
        return icon;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)', backgroundSize: '400% 400%' }}>
      {/* Navigation Header */}
      <div className={`absolute top-4 left-4 z-10`}>
        <BigButton
          onClick={() => router.push('/')}
          icon="🏠"
          size="small"
          variant="ghost"
          className="bg-white/90 hover:bg-white"
        >
          {t('nav.home')}
        </BigButton>
      </div>

      <div className={`text-center ${spacing.section.marginBottom} w-full max-w-4xl px-4 relative z-10`}>
        <h1 className={`${typography.h1} ${colors.text.white} mb-8 flex items-center justify-center gap-4 drop-shadow-lg`}>
          <span className="text-6xl sm:text-7xl">{getCategoryIcon()}</span>
          <span className="font-bold">{text}</span>
        </h1>
      </div>

      <div className={`flex flex-row ${spacing.gap.large} w-full max-w-4xl justify-center items-center px-4 relative z-10`}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex-1 max-w-md"
        >
          <div 
            onClick={() => router.push(`/${category}/learn`)}
            className="flex flex-col items-center cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl p-12 shadow-2xl transform transition-all duration-300 hover:scale-110 hover:rotate-2 mb-6 w-full aspect-square flex items-center justify-center">
              <span className="text-9xl">📚</span>
            </div>
            <BigButton
              onClick={() => router.push(`/${category}/learn`)}
              icon="📚"
              size="large"
              className="w-full text-2xl !px-8 !py-6 !h-auto shadow-2xl hover:scale-105 bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500"
            >
              {t('nav.learn')} {text}
            </BigButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="flex-1 max-w-md"
        >
          <div 
            onClick={() => router.push(`/${category}/memory`)}
            className="flex flex-col items-center cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-cyan-400 to-teal-500 rounded-3xl p-12 shadow-2xl transform transition-all duration-300 hover:scale-110 hover:rotate-2 mb-6 w-full aspect-square flex items-center justify-center">
              <span className="text-9xl">🎮</span>
            </div>
            <BigButton
              onClick={() => router.push(`/${category}/memory`)}
              icon="🎮"
              size="large"
              variant="secondary"
              className="w-full text-2xl !px-8 !py-6 !h-auto shadow-2xl hover:scale-105"
            >
              {t('nav.memory')}
            </BigButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CategoryPage; 