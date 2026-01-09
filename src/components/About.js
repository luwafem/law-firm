import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { 
  AnimatedSection, 
  AnimatedTitle, 
  AnimatedCard,
  AnimatedListItem 
} from './animations/AnimatedSection';

const About = () => {
  const { about } = siteConfig;
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const slideInFromLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  };

  const slideInFromRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Column */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div variants={fadeInUp} className="mb-8">
                <AnimatedTitle>
                  <h2 className="text-4xl font-bold text-gray-900 mb-6">{about.title}</h2>
                </AnimatedTitle>
                <motion.div 
                  className="w-16 h-0.5 bg-gray-900 mb-6"
                  initial={{ width: 0 }}
                  whileInView={{ width: 64 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>

              {/* Description with staggered animation */}
              <motion.div className="space-y-6 mb-8">
                {about.description.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    variants={fadeInUp}
                    custom={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="text-gray-700 text-lg leading-relaxed"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </motion.div>

              {/* Features with hover effects */}
              <motion.div 
                className="space-y-4 mb-8"
                variants={containerVariants}
              >
                {about.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    variants={slideInFromLeft}
                    custom={index}
                    onMouseEnter={() => setHoveredFeature(index)}
                    onMouseLeave={() => setHoveredFeature(null)}
                    className="p-4 rounded-lg border border-gray-200 bg-white hover:shadow-lg transition-all duration-300"
                    whileHover={{ x: 10 }}
                  >
                    <div className="flex items-start">
                      <motion.div 
                        className="flex-shrink-0"
                        animate={{
                          scale: hoveredFeature === index ? 1.2 : 1,
                          rotate: hoveredFeature === index ? 5 : 0
                        }}
                      >
                        <div className="w-2 h-2 bg-gray-900 mt-2 mr-4"></div>
                      </motion.div>
                      <div>
                        <motion.h3 
                          className="text-lg font-semibold text-gray-900 mb-2"
                          animate={{
                            color: hoveredFeature === index ? '#111827' : '#374151'
                          }}
                        >
                          {feature.title}
                        </motion.h3>
                        <motion.p 
                          className="text-gray-600"
                          animate={{
                            opacity: hoveredFeature === index ? 1 : 0.8
                          }}
                        >
                          {feature.description}
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Stats */}
              <motion.div 
                className="grid grid-cols-2 gap-8 mt-12"
                variants={containerVariants}
              >
                {about.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    custom={index}
                    className="text-center"
                  >
                    <motion.div 
                      className="text-5xl font-bold text-gray-900 mb-2 relative"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", delay: 0.5 + index * 0.2 }}
                    >
                      {stat.value}
                      <motion.div 
                        className="absolute -inset-4 bg-blue-500/10 rounded-full blur-xl"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.1, 0.2, 0.1]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                    </motion.div>
                    <div className="text-gray-600 uppercase tracking-wider text-sm">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Column */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* Approach Card */}
              <AnimatedCard delay={0.2}>
                <motion.div 
                  className="bg-white p-8 border border-gray-200 rounded-xl shadow-lg"
                  whileHover={{ y: -10 }}
                >
                  <motion.h3 
                    className="text-2xl font-bold text-gray-900 mb-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    Our Approach
                  </motion.h3>
                  
                  <div className="space-y-8">
                    {about.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        variants={slideInFromRight}
                        custom={index}
                        className="pb-8 border-b border-gray-100 last:border-0 last:pb-0"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <motion.div 
                          className="text-xl font-semibold text-gray-900 mb-3"
                          whileHover={{ x: 5 }}
                        >
                          {feature.title}
                        </motion.div>
                        <p className="text-gray-600">{feature.description}</p>
                      </motion.div>
                    ))}
                  </div>
                  
                  <motion.div 
                    className="mt-12 pt-8 border-t border-gray-200"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                  >
                    <motion.a
                      href="#team"
                      className="text-gray-900 font-medium hover:text-gray-700 text-sm uppercase tracking-wider inline-flex items-center group"
                      whileHover={{ x: 5 }}
                    >
                      Meet Our Partners
                      <motion.span 
                        className="ml-2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </motion.a>
                  </motion.div>
                </motion.div>
              </AnimatedCard>
              
              {/* Recognitions Card */}
              <AnimatedCard delay={0.4}>
                <motion.div 
                  className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8 rounded-xl relative overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Animated background elements */}
                  <motion.div 
                    className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"
                    animate={{ 
                      x: [0, 20, 0],
                      y: [0, -20, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  
                  <motion.h3 
                    className="text-xl font-bold mb-6 relative z-10"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    Recognitions & Awards
                  </motion.h3>
                  
                  <motion.ul 
                    className="space-y-4 relative z-10"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {about.recognitions.map((recognition, index) => (
                      <motion.li
                        key={index}
                        variants={fadeInUp}
                        custom={index}
                        className="flex items-center group"
                        whileHover={{ x: 5 }}
                      >
                        <motion.div 
                          className="w-2 h-2 bg-white mr-3 rounded-full"
                          animate={{
                            scale: [1, 1.5, 1]
                          }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                        />
                        <span className="text-gray-300 group-hover:text-white transition-colors">
                          {recognition}
                        </span>
                      </motion.li>
                    ))}
                  </motion.ul>

                  {/* Floating elements */}
                  <motion.div 
                    className="absolute bottom-4 right-4 w-8 h-8 border border-white/20 rounded-full"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      rotate: 360
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                  />
                </motion.div>
              </AnimatedCard>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* Timeline animation */}
        <AnimatedSection delay={0.6}>
          <motion.div 
            className="mt-24 pt-12 border-t border-gray-200"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-between mb-8">
              <motion.h3 
                className="text-2xl font-bold text-gray-900"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                Our Journey
              </motion.h3>
              <motion.div 
                className="text-gray-600"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                Since {about.stats[0].value}
              </motion.div>
            </div>

            {/* Animated timeline bar */}
            <div className="relative h-1 bg-gray-200 rounded-full overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-gray-900 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              
              {/* Milestone markers */}
              {[0, 25, 50, 75, 100].map((position, index) => (
                <motion.div
                  key={index}
                  className="absolute top-1/2 w-4 h-4 bg-white border-2 border-gray-900 rounded-full -translate-y-1/2"
                  style={{ left: `${position}%` }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;