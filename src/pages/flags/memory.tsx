import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';
import BigButton from '@/components/BigButton';
import { flags } from '@/utils/flagData';
import { Flag } from '@/utils/types';
import { useLanguage } from '@/contexts/LanguageContext';
import { AudioPlayer } from '@/utils/AudioPlayer';
import { typography, colors, commonStyles, spacing } from '@/styles/design-system';
import { getCountryName } from '@/utils/countryNames';

interface Card {
  id: number;
  flag: Flag;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryGame: React.FC = () => {
  const router = useRouter();
  const { t, language } = useLanguage();
  const audioPlayer = AudioPlayer.getInstance();
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [cardCount, setCardCount] = useState<8 | 16 | 36 | 64>(8);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Initialize game
  useEffect(() => {
    startNewGame();
  }, [cardCount]);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && !gameWon) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, gameWon]);

  const startNewGame = () => {
    // Select random flags based on card count
    const pairCount = cardCount / 2;
    const selectedFlags = [...flags]
      .sort(() => Math.random() - 0.5)
      .slice(0, pairCount);
    
    const cardPairs = selectedFlags.flatMap((flag, index) => [
      { id: index * 2, flag, isFlipped: false, isMatched: false },
      { id: index * 2 + 1, flag, isFlipped: false, isMatched: false }
    ]);

    setCards(cardPairs.sort(() => Math.random() - 0.5));
    setFlippedCards([]);
    setMoves(0);
    setGameWon(false);
    setTimer(0);
    setIsPlaying(true);
  };

  const speakCountryName = (flag: Flag) => {
    const countryName = getCountryName(flag, language);
    audioPlayer.speak(countryName, language);
  };

  const handleCardClick = (cardId: number) => {
    const cardIndex = cards.findIndex(card => card.id === cardId);
    if (cardIndex === -1 || flippedCards.length >= 2 || cards[cardIndex].isFlipped || cards[cardIndex].isMatched) {
      return;
    }

    const newCards = [...cards];
    newCards[cardIndex].isFlipped = true;
    setCards(newCards);
    
    // Speak the country name when card is flipped
    speakCountryName(cards[cardIndex].flag);

    const newFlippedCards = [...flippedCards, cardIndex];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      const [firstCardIndex, secondCardIndex] = newFlippedCards;
      
      if (cards[firstCardIndex].flag.id === cards[secondCardIndex].flag.id) {
        // Match found
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstCardIndex].isMatched = true;
          matchedCards[secondCardIndex].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);

          // Check if all cards are matched
          if (matchedCards.every(card => card.isMatched)) {
            setGameWon(true);
            setIsPlaying(false);
          }
        }, 500);
      } else {
        // No match - wait 1 second before flipping back
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[firstCardIndex].isFlipped = false;
          resetCards[secondCardIndex].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getGridCols = () => {
    switch (cardCount) {
      case 8: return 'grid-cols-2 sm:grid-cols-4';
      case 16: return 'grid-cols-4 sm:grid-cols-4';
      case 36: return 'grid-cols-6 sm:grid-cols-6';
      case 64: return 'grid-cols-8 sm:grid-cols-8';
      default: return 'grid-cols-2 sm:grid-cols-4';
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)', backgroundSize: '400% 400%' }}>
      {/* Navigation Header - Compact */}
      <div className={`w-full bg-white/95 backdrop-blur-xl ${commonStyles.shadow.medium} flex-shrink-0`}>
        <div className="container mx-auto px-2 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BigButton
              onClick={() => router.push('/flags')}
              icon="←"
              size="small"
              variant="ghost"
              className="!px-2 !py-1"
            >
              {t('nav.back')}
            </BigButton>
            <h1 className={`${typography.h3} ${colors.text.dark} whitespace-nowrap font-bold`}>
              🎮 {t('flags.memory.title')} 🎮
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {/* Game Stats - Compact */}
            <div className={`bg-gradient-to-r from-yellow-300 to-orange-300 ${commonStyles.rounded.medium} px-4 py-2 flex gap-4 items-center shadow-lg`}>
              <div className={`${typography.buttonMedium} font-bold ${colors.text.dark} whitespace-nowrap`}>
                🎯 {moves}
              </div>
              <div className={`${typography.buttonMedium} font-bold ${colors.text.dark} whitespace-nowrap`}>
                ⏰ {formatTime(timer)}
              </div>
            </div>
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
      </div>

      {/* Card Count Selection - Compact */}
      <div className="flex justify-center gap-2 py-2 flex-shrink-0 flex-wrap">
        {[8, 16, 36, 64].map((count) => (
          <button
            key={count}
            onClick={() => setCardCount(count as 8 | 16 | 36 | 64)}
            className={`px-4 py-2 ${commonStyles.rounded.full} ${typography.buttonMedium} ${commonStyles.transition.default} font-bold ${
              cardCount === count
                ? `bg-gradient-to-r from-pink-400 to-rose-400 text-white ${commonStyles.shadow.large} scale-110`
                : `bg-white/90 text-gray-800 hover:bg-white hover:shadow-lg hover:scale-105`
            }`}
          >
            {count}
          </button>
        ))}
      </div>

      {/* Game Board - Takes remaining space */}
      <div className="flex-1 overflow-hidden px-2 pb-2">
        <div className={`grid ${getGridCols()} gap-1 h-full w-full place-items-center`}>
          {cards.map((card) => (
            <motion.div
              key={card.id}
              className={`h-full w-full cursor-pointer ${commonStyles.rounded.medium} ${commonStyles.shadow.small} overflow-hidden ${
                card.isMatched ? 'opacity-75' : ''
              }`}
              onClick={() => handleCardClick(card.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="w-full h-full relative"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: card.isFlipped ? 180 : 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Card Back */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-orange-400 to-pink-500 flex items-center justify-center backface-hidden shadow-lg border-4 border-white"
                  style={{ transform: 'rotateY(0deg)' }}
                >
                  <span className="text-3xl sm:text-4xl">🌟</span>
                </motion.div>
                
                {/* Card Front */}
                <motion.div 
                  className="absolute inset-0 bg-white flex flex-col items-center justify-center backface-hidden p-2 shadow-lg border-4 border-blue-300"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <img
                    src={card.flag.flagUrl}
                    alt={`Flag of ${getCountryName(card.flag, language)}`}
                    className="w-full h-full object-contain"
                  />
                  {card.isMatched && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-green-200/90 border-4 border-green-400 rounded-lg">
                      <span className="text-3xl mb-1">😊</span>
                      <p className={`${typography.body3} font-semibold ${colors.text.dark} text-center px-1`}>
                        {getCountryName(card.flag, language)}
                      </p>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Game Controls - Fixed at bottom */}
      <div className="flex justify-center py-2 flex-shrink-0">
        <BigButton
          icon="🔄"
          onClick={startNewGame}
          size="small"
        >
          {t('flags.newGame')}
        </BigButton>
      </div>

        {/* Win Message */}
        <AnimatePresence>
          {gameWon && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            >
              <motion.div
                className={`glass-strong ${commonStyles.rounded.large} p-8 max-w-md w-full text-center ${commonStyles.shadow.xl}`}
                initial={{ y: 20 }}
                animate={{ y: 0 }}
              >
                <h2 className={`${typography.h2} ${colors.text.primary} mb-4`}>
                  🎉 {t('flags.congratulations')} 🎉
                </h2>
                <p className={`${typography.body1} ${colors.text.secondary} mb-6`}>
                  {t('flags.won').replace('{moves}', moves.toString()).replace('{time}', formatTime(timer))}
                </p>
                <div className="flex justify-center gap-4">
                  <BigButton
                    icon="🔄"
                    onClick={startNewGame}
                    size="large"
                  >
                    {t('flags.playAgain')}
                  </BigButton>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
    </div>
  );
};

export default MemoryGame; 