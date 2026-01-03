import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';
import BigButton from '../../components/BigButton';
import { typography, spacing, colors, commonStyles } from '../../styles/design-system';
import { flags } from '../../utils/flagData';
import { Flag } from '../../utils/types';
import { useLanguage } from '../../contexts/LanguageContext';
import { AudioPlayer } from '../../utils/AudioPlayer';
import { getCountryName } from '../../utils/countryNames';

const LearnMode: React.FC = () => {
  const router = useRouter();
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [shuffledFlags, setShuffledFlags] = useState<Flag[]>([]);
  const audioPlayer = AudioPlayer.getInstance();

  useEffect(() => {
    setShuffledFlags([...flags].sort(() => Math.random() - 0.5));
  }, []);

  const currentFlag = shuffledFlags[currentIndex] || flags[0];
  const isFirstFlag = currentIndex === 0;
  const isLastFlag = currentIndex === shuffledFlags.length - 1;

  const speakFlagInfo = () => {
    if (isSpeaking) {
      audioPlayer.stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    
    setIsSpeaking(true);
    const countryName = getCountryName(currentFlag, language);
    const description = getDescription();
    const text = language === 'he' 
      ? `זה הדגל של ${countryName}. ${description}`
      : `This is the flag of ${countryName}. ${description}`;
    
    audioPlayer.speak(text, language);
    
    // Reset speaking state after a delay (approximate)
    setTimeout(() => setIsSpeaking(false), 3000);
  };

  const getDisplayCountryName = () => {
    return getCountryName(currentFlag, language);
  };

  const handleNavigation = (direction: 'prev' | 'next') => {
    audioPlayer.stopSpeaking();
    setShowInfo(false);
    setIsSpeaking(false);
    setCurrentIndex(prev => direction === 'next' ? prev + 1 : prev - 1);
  };

  const getDescription = () => {
    if (language === 'he' && currentFlag.descriptionHe) {
      return currentFlag.descriptionHe;
    }
    return currentFlag.description;
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)', backgroundSize: '400% 400%' }}>
      {/* Header - Compact */}
      <div className={`bg-white/95 backdrop-blur-xl flex-shrink-0 ${commonStyles.shadow.medium}`}>
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <BigButton
            onClick={() => router.back()}
            icon="→"
            size="small"
            variant="ghost"
            className="!px-2 !py-1"
          >
            {t('nav.back')}
          </BigButton>
          <h1 className={`${typography.h3} ${colors.text.dark} font-bold whitespace-nowrap`}>
            📚 {t('flags.learn.title')} 📚
          </h1>
          <BigButton
            onClick={() => router.push('/')}
            icon="🏠"
            size="small"
            variant="ghost"
            className="!px-2 !py-1"
          >
            {t('nav.home')}
          </BigButton>
        </div>
      </div>

      {/* Main Content - Takes remaining space, no scroll */}
      <main className="flex-1 overflow-hidden px-4 py-2">
        <div className="h-full flex flex-col items-center max-w-4xl mx-auto">
          <motion.div
            key={currentFlag.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`w-full flex-1 flex flex-col bg-white/95 backdrop-blur-xl ${commonStyles.rounded.large} ${commonStyles.shadow.xl} p-4 sm:p-6`}
          >
            <h2 className={`${typography.h2} ${colors.text.dark} mb-3 text-center font-bold`}>
              🏳️ {getDisplayCountryName()} 🏳️
            </h2>
            
            <div className="flex-1 min-h-0 relative overflow-hidden rounded-xl mb-3 bg-gray-100">
              <img
                src={currentFlag.imageUrl}
                alt={`Flag of ${getDisplayCountryName()}`}
                className="w-full h-full object-contain p-2 sm:p-4"
              />
            </div>
            
            <p className={`${typography.body1} ${colors.text.dark} mb-3 text-center font-semibold`}>
              {getDescription()}
            </p>
            
            <div className="flex justify-center gap-3 flex-wrap mb-3">
              <BigButton
                onClick={speakFlagInfo}
                icon={isSpeaking ? "🔊" : "🔈"}
                size="small"
              >
                {isSpeaking ? t('flags.speaking') : t('flags.speak')}
              </BigButton>
              
              <BigButton
                onClick={() => setShowInfo(!showInfo)}
                icon="ℹ️"
                size="small"
                variant="outline"
              >
                {showInfo ? t('flags.hideInfo') : t('flags.moreInfo')}
              </BigButton>
            </div>

            {/* Info Modal - Fixed position, appears above content */}
            <AnimatePresence>
              {showInfo && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                    onClick={() => setShowInfo(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    className={`fixed top-20 left-1/2 transform -translate-x-1/2 w-[90%] max-w-2xl bg-white/95 backdrop-blur-xl ${commonStyles.rounded.large} ${commonStyles.shadow.xl} p-6 z-50 max-h-[60vh] overflow-y-auto`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4`}>
                      <div>
                        <h3 className={`${typography.h4} text-gray-700 mb-2 font-bold`}>אזור</h3>
                        <p className={`${typography.body2} text-gray-900 font-semibold`}>{currentFlag.region}</p>
                      </div>
                      <div>
                        <h3 className={`${typography.h4} text-gray-700 mb-2 font-bold`}>בירה</h3>
                        <p className={`${typography.body2} text-gray-900 font-semibold`}>{currentFlag.capital}</p>
                      </div>
                      <div>
                        <h3 className={`${typography.h4} text-gray-700 mb-2 font-bold`}>אוכלוסייה</h3>
                        <p className={`${typography.body2} text-gray-900 font-semibold`}>{currentFlag.population}</p>
                      </div>
                      <div>
                        <h3 className={`${typography.h4} text-gray-700 mb-2 font-bold`}>שפה</h3>
                        <p className={`${typography.body2} text-gray-900 font-semibold`}>{currentFlag.language}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <h3 className={`${typography.h4} text-gray-700 mb-2 font-bold`}>עובדה מעניינת</h3>
                        <p className={`${typography.body2} text-gray-900 font-semibold`}>{currentFlag.funFact}</p>
                        {currentFlag.funFactReference && (
                          <a
                            href={currentFlag.funFactReference}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${typography.body3} ${colors.text.accent} underline mt-2 inline-block hover:opacity-80`}
                          >
                            למידע נוסף
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Navigation Buttons - Fixed at bottom */}
            <div className={`flex justify-center gap-3 w-full flex-shrink-0`}>
              <BigButton
                onClick={() => handleNavigation('prev')}
                disabled={isFirstFlag}
                icon="→"
                size="medium"
                variant="outline"
              >
                {t('flags.previous')}
              </BigButton>
              
              <BigButton
                onClick={() => handleNavigation('next')}
                disabled={isLastFlag}
                icon="←"
                size="medium"
                variant="outline"
              >
                {t('flags.next')}
              </BigButton>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default LearnMode; 