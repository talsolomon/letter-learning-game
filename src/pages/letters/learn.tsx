import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';
import BigButton from '@/components/BigButton';
import { letters } from '@/utils/data/letters';
import { hebrewLetters } from '@/utils/data/hebrewLetters';
import { Letter } from '@/utils/types';
import { useLanguage } from '@/contexts/LanguageContext';
import { AudioPlayer } from '@/utils/AudioPlayer';
import { typography, colors, commonStyles, spacing } from '@/styles/design-system';

const LearnLetters: React.FC = () => {
  const router = useRouter();
  const { t, language } = useLanguage();
  const audioPlayer = AudioPlayer.getInstance();
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showLetterInfo, setShowLetterInfo] = useState(false);
  const [showFunFact, setShowFunFact] = useState(false);
  const [showReference, setShowReference] = useState(false);
  const [showReferenceUrl, setShowReferenceUrl] = useState("");
  
  // Use Hebrew letters by default, English as fallback
  const availableLetters = language === 'he' ? hebrewLetters : letters;
  // Use shuffled letters
  const [shuffledLetters, setShuffledLetters] = useState<Letter[]>(shuffleArray([...availableLetters]));

  // Fisher-Yates shuffle algorithm
  function shuffleArray(array: Letter[]) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

  const currentLetter = shuffledLetters[currentLetterIndex];
  const isFirstLetter = currentLetterIndex === 0;
  const isLastLetter = currentLetterIndex === shuffledLetters.length - 1;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setShowFunFact(false);
      setShowReference(false);
      setShowLetterInfo(false);
    }
  };

  const speakLetterInfo = async () => {
    if (isSpeaking) {
      audioPlayer.stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    const letterToSpeak = currentLetter;
    
    try {
      if (language === 'he') {
        // Speak each part separately with 2 second pauses
        await audioPlayer.speak(letterToSpeak.character, language);
        await new Promise(resolve => setTimeout(resolve, 2000));
        await audioPlayer.speak(letterToSpeak.example, language);
        await new Promise(resolve => setTimeout(resolve, 2000));
        await audioPlayer.speak(letterToSpeak.funFact, language);
      } else {
        const text = `${letterToSpeak.character}. As in ${letterToSpeak.example}. ${letterToSpeak.funFact}`;
        await audioPlayer.speak(text, language);
      }
    } catch (error) {
      console.error('Error speaking:', error);
    } finally {
      setIsSpeaking(false);
    }
  };

  const handleNext = () => {
    if (isSpeaking) {
      audioPlayer.stopSpeaking();
      setIsSpeaking(false);
    }
    if (!isLastLetter) {
      setCurrentLetterIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (isSpeaking) {
      audioPlayer.stopSpeaking();
      setIsSpeaking(false);
    }
    if (!isFirstLetter) {
      setCurrentLetterIndex(prev => prev - 1);
    }
  };

  const handleLetterClick = () => {
    setShowLetterInfo(true);
  };

  const handleCloseInfo = () => {
    setShowLetterInfo(false);
  };

  const handleFunFactClick = () => {
    setShowFunFact(true);
  };

  const handleReferenceClick = () => {
    if (currentLetter.funFactReference) {
      window.open(currentLetter.funFactReference, '_blank');
    }
  };

  const handleRestartWithNewOrder = () => {
    if (isSpeaking) {
      audioPlayer.stopSpeaking();
      setIsSpeaking(false);
    }
    setShuffledLetters(shuffleArray([...availableLetters]));
    setCurrentLetterIndex(0);
  };

  return (
    <div className="min-h-screen p-4 flex flex-col items-center" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)', backgroundSize: '400% 400%' }}>
      {/* Navigation Header */}
      <div className={`w-full bg-white/95 backdrop-blur-xl ${commonStyles.shadow.medium} mb-8 sticky top-0 z-10`}>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <BigButton
              onClick={() => router.push('/letters')}
              icon="←"
              size="small"
              variant="ghost"
            >
              {t('nav.back')}
            </BigButton>
            <h1 className={`${typography.h2} ${colors.text.dark} font-bold`}>
              📚 {t('letters.learn.title')} 📚
            </h1>
          </div>
          <BigButton
            onClick={() => router.push('/')}
            icon="🏠"
            size="small"
            variant="ghost"
          >
            {t('nav.home')}
          </BigButton>
        </div>
      </div>

      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center w-full">
          <div className={`bg-white/95 backdrop-blur-xl ${commonStyles.rounded.large} ${commonStyles.shadow.xl} p-8 w-full max-w-3xl mb-8 flex flex-col items-center justify-between min-h-[420px] sm:min-h-[480px]`}>
            <motion.div
              key={currentLetterIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative cursor-pointer w-full flex flex-col items-center"
              onClick={handleLetterClick}
            >
              <div className="text-9xl sm:text-[11rem] md:text-[13rem] lg:text-[15rem] font-bold text-gray-900 mb-8 drop-shadow-lg" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.3)' }}>
                {currentLetter.character}
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-5 transition-all duration-300 rounded-lg" />
            </motion.div>

            <div className="text-center w-full max-w-2xl">
              <h2 className={`${typography.h3} text-gray-900 mb-4 break-words font-bold drop-shadow-md`}>
                {currentLetter.example}
              </h2>
              <p className={`${typography.body1} text-gray-800 break-words leading-relaxed mb-4 font-semibold`}>
                {currentLetter.funFact}
              </p>
            </div>
            
            <div className="flex-grow"></div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center w-full max-w-3xl mb-6">
            <BigButton
              icon="←"
              onClick={handlePrevious}
              disabled={isFirstLetter}
              size="medium"
              variant="outline"
            >
              {t('flags.previous')}
            </BigButton>
            <BigButton
              icon="🔊"
              onClick={speakLetterInfo}
              size="medium"
            >
              {isSpeaking ? t('letters.listening') : t('letters.listen')}
            </BigButton>
            <BigButton
              icon="→"
              onClick={handleNext}
              disabled={isLastLetter}
              size="medium"
              variant="outline"
            >
              {t('flags.next')}
            </BigButton>
          </div>
        </div>

        <AnimatePresence>
          {showLetterInfo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              onClick={handleOverlayClick}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className={`glass-strong ${commonStyles.rounded.large} p-8 max-w-5xl w-full relative overflow-y-auto max-h-[90vh] ${commonStyles.shadow.xl}`}
                onClick={e => e.stopPropagation()}
              >
                <button
                  onClick={handleCloseInfo}
                  className={`absolute top-4 right-4 ${colors.text.tertiary} hover:${colors.text.accent} text-3xl z-10 ${commonStyles.transition.default}`}
                >
                  ✕
                </button>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pb-4">
                  {/* Left Column: Info */}
                  <div className="space-y-6 flex flex-col">
                    <div>
                      <h3 className={`${typography.h1} text-gray-900 mb-6 font-bold drop-shadow-md`}>{currentLetter.character}</h3>
                      <p className={`${typography.body1} text-gray-800 leading-relaxed font-semibold`}>{currentLetter.funFact}</p>
                    </div>
                    
                    <div className="space-y-6">
                      <div className={`bg-white/95 backdrop-blur-xl p-6 ${commonStyles.rounded.large} shadow-lg`}>
                        <h4 className={`${typography.h4} text-gray-700 mb-3 font-bold`}>דוגמה</h4>
                        <p className={`${typography.body1} text-gray-900 font-semibold`}>{currentLetter.example}</p>
                      </div>
                      
                      <div className={`bg-white/95 backdrop-blur-xl p-6 ${commonStyles.rounded.large} shadow-lg`}>
                        <h4 className={`${typography.h4} text-gray-700 mb-3 font-bold`}>עובדה מעניינת</h4>
                        <p className={`${typography.body1} text-gray-900 font-semibold`}>{currentLetter.funFact}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Column: Letter and Learn More Button */}
                  <div className="flex flex-col items-center justify-start space-y-6 pt-4 md:pt-0">
                    <div className="text-8xl sm:text-9xl md:text-[10rem] lg:text-[12rem] font-bold text-gray-900 mb-8 drop-shadow-lg" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.3)' }}>
                      {currentLetter.character}
                    </div>
                    
                    <div className="w-full max-w-md pt-4">
                      <div className="flex gap-4 justify-center">
                        <BigButton 
                          icon="🌐" 
                          onClick={handleReferenceClick}
                          size="medium"
                        >
                          Learn More
                        </BigButton>
                        <BigButton
                          icon="🔊"
                          onClick={speakLetterInfo}
                          size="medium"
                          variant="secondary"
                        >
                          {isSpeaking ? "Stop" : "Listen"}
                        </BigButton>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LearnLetters; 