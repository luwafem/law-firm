import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { 
  AnimatedSection, 
  AnimatedTitle, 
  AnimatedCard,
  AnimatedButton 
} from './animations/AnimatedSection';

const Team = () => {
  const { team } = siteConfig;
  const [activeMember, setActiveMember] = useState(null);
  const [filter, setFilter] = useState('all');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300
      }
    },
    hover: {
      y: -15,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    }
  };

  const detailVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { 
      opacity: 1, 
      height: "auto",
      transition: {
        duration: 0.4,
        ease: "easeInOut"
      }
    }
  };

  // Generate random colors for member initials
  const getRandomColor = (index) => {
    const colors = [
      'from-blue-600 to-blue-800',
      'from-gray-700 to-gray-900',
      'from-gray-800 to-gray-900',
      'from-blue-700 to-blue-900'
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="team" className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <AnimatedTitle>
              <motion.h2 
                className="text-4xl font-bold text-gray-900 mb-6"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {team.title}
              </motion.h2>
            </AnimatedTitle>
            <motion.div 
              className="w-20 h-0.5 bg-gray-900 mx-auto mb-6"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <AnimatedTitle delay={0.3}>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                {team.description}
              </p>
            </AnimatedTitle>
          </div>
        </AnimatedSection>

        {/* Filter Tabs */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-white rounded-lg p-1 shadow-sm border border-gray-200 inline-flex">
            {['all', 'partners', 'associates', 'counsel'].map((tab) => (
              <motion.button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-6 py-2 rounded-md text-sm uppercase tracking-wider font-medium transition-all ${
                  filter === tab 
                    ? 'bg-gray-900 text-white shadow-md' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Team Grid with Stagger Animation */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {team.members.map((member, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              custom={index}
              className="relative"
              onMouseEnter={() => setActiveMember(index)}
              onMouseLeave={() => setActiveMember(null)}
            >
              <motion.div 
                className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
                animate={activeMember === index ? "hover" : "visible"}
              >
                {/* Animated Gradient Background */}
                <motion.div 
                  className={`h-64 relative overflow-hidden bg-gradient-to-br ${getRandomColor(index)}`}
                  animate={{
                    scale: activeMember === index ? 1.1 : 1
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Floating initials */}
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center"
                    animate={{
                      y: activeMember === index ? -10 : 0
                    }}
                  >
                    <motion.div 
                      className="text-6xl font-bold text-white/30"
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: index * 0.1 }}
                    >
                      {member.name.charAt(0)}
                    </motion.div>
                  </motion.div>

                  {/* Hover overlay */}
                  <AnimatePresence>
                    {activeMember === index && (
                      <motion.div 
                        className="absolute inset-0 bg-black/20"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Badge */}
                  <motion.div 
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {member.role.split(' ')[0]}
                  </motion.div>
                </motion.div>

                {/* Member Info */}
                <motion.div className="p-6">
                  <motion.h3 
                    className="text-lg font-bold text-gray-900 mb-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    {member.name}
                  </motion.h3>
                  <motion.div 
                    className="text-sm text-gray-600 mb-3 uppercase tracking-wider"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {member.role}
                  </motion.div>
                  <motion.div 
                    className="text-gray-700 mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                  >
                    {member.specialization}
                  </motion.div>
                  <motion.div 
                    className="text-sm text-gray-500 mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                  >
                    {member.experience}
                  </motion.div>
                  
                  {/* Expandable Details */}
                  <AnimatePresence>
                    {activeMember === index && (
                      <motion.div
                        variants={detailVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="border-t border-gray-100 pt-4 mt-4"
                      >
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                          Credentials
                        </div>
                        <div className="text-sm text-gray-700">
                          {member.credentials}
                        </div>
                        <motion.div 
                          className="flex space-x-3 mt-4"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          <motion.button 
                            className="text-xs text-gray-600 hover:text-gray-900"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            View Profile
                          </motion.button>
                          <motion.button 
                            className="text-xs text-gray-600 hover:text-gray-900"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            Contact
                          </motion.button>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Always visible link */}
                  <motion.div 
                    className="mt-6 pt-4 border-t border-gray-100"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.6 }}
                  >
                    <motion.a
                      href="#contact"
                      className="text-gray-900 text-sm uppercase tracking-wider hover:text-gray-700 inline-flex items-center"
                      whileHover={{ x: 5 }}
                    >
                      Contact
                      <motion.span 
                        className="ml-2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.1 }}
                      >
                        →
                      </motion.span>
                    </motion.a>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Floating elements */}
              <motion.div 
                className="absolute -top-2 -right-2 w-4 h-4 bg-gray-900 rounded-full"
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Associates Section */}
        <AnimatedSection delay={0.6}>
          <motion.div 
            className="mt-20 text-center relative"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {/* Background Pattern */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-gray-900/5 to-gray-900/5 rounded-3xl -m-8 blur-3xl"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.05, 0.1, 0.05]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            
            <div className="relative z-10">
              <motion.h3 
                className="text-2xl font-bold text-gray-900 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {team.cta.title}
              </motion.h3>
              <motion.p 
                className="text-gray-600 max-w-3xl mx-auto mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                {team.cta.description}
              </motion.p>
              
              <AnimatedButton 
                delay={0.2}
                className="bg-gray-900 text-white px-8 py-4 rounded-sm hover:bg-gray-800 transition-colors text-sm uppercase tracking-wider relative overflow-hidden group"
              >
                <span className="relative z-10">{team.cta.buttonText}</span>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatedButton>
            </div>

            {/* Animated dots pattern */}
            <div className="absolute -top-8 -left-8 w-16 h-16">
              {Array.from({ length: 9 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-gray-300 rounded-full"
                  style={{
                    left: `${(i % 3) * 20}px`,
                    top: `${Math.floor(i / 3) * 20}px`
                  }}
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.7, 0.3]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    delay: i * 0.1 
                  }}
                />
              ))}
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Team;