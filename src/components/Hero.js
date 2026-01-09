import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { AnimatedSection, AnimatedTitle, AnimatedButton, AnimatedStat } from './animations/AnimatedSection';

const Hero = () => {
  const { hero } = siteConfig;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  // Professional law firm images
  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Courtroom Excellence',
      subtitle: 'Decades of successful litigation experience'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1589391886085-8b6b0ac72a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Corporate Advisory',
      subtitle: 'Strategic counsel for complex business matters'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Legal Expertise',
      subtitle: 'Senior Advocates with unparalleled knowledge'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Client Success',
      subtitle: 'Proven track record of favorable outcomes'
    }
  ];

  // Auto slide function
  const autoChangeSlide = useCallback(() => {
    if (autoPlay && !isAnimating) {
      setIsAnimating(true);
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setTimeout(() => setIsAnimating(false), 800);
    }
  }, [autoPlay, isAnimating, slides.length]);

  // Set up auto slide interval
  useEffect(() => {
    const interval = setInterval(autoChangeSlide, 5000);
    return () => clearInterval(interval);
  }, [autoChangeSlide]);

  // Pause auto-play on hover
  const handleMouseEnter = () => setAutoPlay(false);
  const handleMouseLeave = () => setAutoPlay(true);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 1.1
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    })
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0
    }
  };

  const progressBarVariants = {
    hidden: { width: '0%' },
    visible: { width: '100%' }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image Carousel */}
      <div className="absolute inset-0">
        <AnimatePresence custom={direction} mode="wait" initial={false}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.5 },
              scale: { duration: 0.4 }
            }}
            className="absolute inset-0"
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ 
                backgroundImage: `url(${slides[currentSlide].image})`,
                filter: 'brightness(0.7)'
              }}
            >
              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-900/95 via-gray-900/80 to-gray-900/95"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-transparent to-gray-900/70"></div>
            </div>

            {/* Animated Background Elements */}
            <motion.div 
              className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-900/10 rounded-full blur-3xl"
              animate={{ 
                x: [0, 100, 0],
                y: [0, -50, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.div 
              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-800/10 rounded-full blur-3xl"
              animate={{ 
                x: [0, -100, 0],
                y: [0, 50, 0],
                scale: [1, 1.3, 1]
              }}
              transition={{ duration: 25, repeat: Infinity, repeatType: "reverse" }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Bar for Current Slide */}
      <motion.div 
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-gray-900 origin-left z-30"
        key={currentSlide}
        variants={progressBarVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 5, ease: "linear" }}
      />

      {/* Carousel Navigation */}
      <div className="absolute inset-0 z-20">
        {/* Slide Dots - Improved */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative group`}
            >
              <motion.div 
                className={`w-3 h-3 rounded-full transition-all ${
                  currentSlide === index 
                    ? 'bg-white' 
                    : 'bg-white/40 hover:bg-white/60'
                }`}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
                animate={currentSlide === index ? {
                  scale: [1, 1.2, 1],
                  transition: { duration: 2, repeat: Infinity }
                } : {}}
              />
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-gray-900/90 backdrop-blur-sm text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {slides[index].title}
                </div>
              </div>
            </button>
          ))}
        </motion.div>

        {/* Slide Indicator */}
        <motion.div 
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-white/80 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <span className="font-semibold">{currentSlide + 1}</span>
          <span className="mx-2">/</span>
          <span>{slides.length}</span>
        </motion.div>
      </div>

      {/* Content Overlay */}
      <div className="container mx-auto px-4 relative z-10 py-32">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Firm Established */}
          <motion.div variants={itemVariants} className="mb-8">
            <AnimatedTitle>
              <span className="text-sm uppercase tracking-widest text-transparent mb-20 block">
                ESTABLISHED {siteConfig.firm.founded}
              </span>
            </AnimatedTitle>
            
            {/* Main Title with Slide Sync */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-title-${currentSlide}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-white">
                  {hero.title}
                </h1>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          
          {/* Slide Title Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <span className="text-2xl md:text-3xl font-light text-blue-300 mb-2 block">
                {slides[currentSlide].title}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Slide Subtitle Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`subtitle-${currentSlide}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
                {slides[currentSlide].subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Main Description */}
          <AnimatedSection delay={0.4}>
            <motion.p 
              className="text-xl mb-12 text-gray-300 leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              {hero.subtitle}
            </motion.p>
          </AnimatedSection>
          
          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
            variants={containerVariants}
          >
            {hero.ctaButtons.map((button, index) => (
              <AnimatedButton 
                key={index}
                delay={0.6 + index * 0.1}
                className={`px-10 py-4 rounded-lg font-semibold transition-all text-sm uppercase tracking-wider relative overflow-hidden group ${
                  button.primary
                    ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white hover:shadow-2xl'
                    : 'bg-transparent border-2 border-white text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">{button.text}</span>
                {button.primary && (
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                )}
              </AnimatedButton>
            ))}
          </motion.div>

          {/* Navigation Arrows - Moved Here for Better UX */}
          <div className="flex justify-center items-center gap-8 mb-12">
            <motion.button
              onClick={handlePrev}
              className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all group"
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              <svg className="w-6 h-6 text-white group-hover:text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <div className="text-white/70 text-sm">
              Navigate Slides
            </div>

            <motion.button
              onClick={handleNext}
              className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all group"
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              <svg className="w-6 h-6 text-white group-hover:text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Section - Improved */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 border-t border-gray-700/50 pt-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {hero.stats.map((stat, index) => (
            <AnimatedStat key={index} delay={1.2 + index * 0.2}>
              <motion.div 
                className="text-center group"
                whileHover={{ y: -10 }}
              >
                <motion.div 
                  className="text-5xl font-bold mb-3 text-white relative"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    delay: 1.4 + index * 0.2 
                  }}
                >
                  {stat.value}
                  <motion.div 
                    className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-gray-900/10 rounded-full blur-xl opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
                <motion.div 
                  className="text-gray-300 uppercase tracking-wider text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 + index * 0.2 }}
                >
                  {stat.label}
                </motion.div>
              </motion.div>
            </AnimatedStat>
          ))}
        </motion.div>

        {/* Auto-play Indicator */}
        {!autoPlay && (
          <motion.div 
            className="absolute top-8 right-8 bg-gray-900/80 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full flex items-center gap-2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
          >
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            Auto-play paused
          </motion.div>
        )}

        {/* Enhanced Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center">
            <span className="text-white/50 text-xs mb-2 tracking-wider">EXPLORE</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center backdrop-blur-sm">
              <motion.div 
                className="w-1 h-3 bg-gradient-to-b from-blue-400 to-white rounded-full mt-2"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[2px] h-[2px] bg-white/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{ 
            y: [0, -Math.random() * 100 - 50, 0],
            opacity: [0, 1, 0],
            x: [0, Math.random() * 20 - 10, 0]
          }}
          transition={{ 
            duration: Math.random() * 8 + 8,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        />
      ))}

      {/* Slide Progress Indicator for each dot */}
      {slides.map((_, index) => (
        currentSlide === index && (
          <motion.div
            key={`progress-${index}`}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            style={{
              left: `calc(50% + ${(index - (slides.length - 1) / 2) * 24}px)`
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-8 h-1 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
                onAnimationComplete={() => {
                  // This ensures smooth transition to next slide
                  if (currentSlide === index) {
                    handleNext();
                  }
                }}
              />
            </div>
          </motion.div>
        )
      ))}
    </section>
  );
};

export default Hero;