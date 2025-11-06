import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

const fruits = [
  { emoji: '🍎', name: 'Apple', color: '#ff6b6b' },
  { emoji: '🍊', name: 'Orange', color: '#ff9f43' },
  { emoji: '🍋', name: 'Lemon', color: '#ffd93d' },
  { emoji: '🍌', name: 'Banana', color: '#fee440' },
  { emoji: '🍉', name: 'Watermelon', color: '#ff6b9d' },
  { emoji: '🍇', name: 'Grapes', color: '#a55eea' },
  { emoji: '🍓', name: 'Strawberry', color: '#fc5c65' },
  { emoji: '🥝', name: 'Kiwi', color: '#6bcf7f' },
  { emoji: '🍑', name: 'Peach', color: '#ffbe76' },
  { emoji: '🍍', name: 'Pineapple', color: '#f9ca24' },
  { emoji: '🥭', name: 'Mango', color: '#ffa502' },
  { emoji: '🍒', name: 'Cherry', color: '#eb3b5a' },
];

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  const [currentFruitIndex, setCurrentFruitIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Change fruit every 1400ms
    const interval = setInterval(() => {
      setCurrentFruitIndex((prev) => {
        // Pick a random fruit that's different from current
        let newIndex;
        do {
          newIndex = Math.floor(Math.random() * fruits.length);
        } while (newIndex === prev && fruits.length > 1);
        return newIndex;
      });
    }, 1400);

    // Stop loading animation after 4.5 seconds
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 4500);

    return () => {
      clearInterval(interval);
      clearTimeout(loadingTimer);
    };
  }, []);

  const currentFruit = fruits[currentFruitIndex];

  return (
    <div className="h-full bg-gradient-to-b from-red-600 to-red-700 flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Animated background circles */}
      <motion.div 
        className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-20 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Logo and tagline */}
      <motion.div 
        className="text-center mb-8 sm:mb-16 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-white text-4xl sm:text-6xl mb-3">Freshly</h1>
        <p className="text-white/90 text-sm sm:text-base">Your fresh fruit at doorstep</p>
      </motion.div>
      
      {/* Animated fruit display - LEGO style */}
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 mb-8 sm:mb-16 z-10 flex items-center justify-center">
        {/* Background circle with fruit color */}
        <motion.div
          key={`bg-${currentFruitIndex}`}
          className="absolute inset-0 rounded-full"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ 
            scale: 1, 
            opacity: 0.2,
            backgroundColor: currentFruit.color,
          }}
          exit={{ scale: 1.2, opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
        
        {/* Rotating fruit emoji */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentFruitIndex}
            className="absolute inset-0 flex flex-col items-center justify-center"
            initial={{ 
              rotateY: -90,
              opacity: 0,
              scale: 0.5,
            }}
            animate={{ 
              rotateY: 0,
              opacity: 1,
              scale: 1,
            }}
            exit={{ 
              rotateY: 90,
              opacity: 0,
              scale: 0.5,
            }}
            transition={{ 
              duration: 0.7,
              ease: "easeInOut"
            }}
          >
            <div className="text-9xl sm:text-[12rem] leading-none">
              {currentFruit.emoji}
            </div>
            <motion.div 
              className="text-white text-xl sm:text-2xl mt-4 px-6 py-2 bg-white/20 rounded-full backdrop-blur-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {currentFruit.name}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Pulsing dots indicator */}
        {isLoading && (
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-white rounded-full"
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Get Started Button */}
      <motion.button
        onClick={onGetStarted}
        className="bg-white text-red-600 px-12 sm:px-16 py-3 sm:py-4 rounded-full hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl z-10 relative overflow-hidden group"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 20 : 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="relative z-10">Get Started</span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 group-hover:opacity-10"
          initial={false}
        />
      </motion.button>

      {/* Fun fact or tagline that changes with fruit */}
      <motion.p
        key={`fact-${currentFruitIndex}`}
        className="text-white/70 text-xs sm:text-sm mt-6 text-center max-w-xs z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        Fresh {currentFruit.name.toLowerCase()}s delivered daily
      </motion.p>
    </div>
  );
}
