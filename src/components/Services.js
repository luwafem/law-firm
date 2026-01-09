import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { AnimatedSection, AnimatedTitle, AnimatedCard, AnimatedButton } from './animations/AnimatedSection';

const Services = () => {
  const { services } = siteConfig;
  const [hoveredCard, setHoveredCard] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <AnimatedTitle>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{services.title}</h2>
            </AnimatedTitle>
            <motion.div 
              className="w-20 h-0.5 bg-gray-900 mx-auto mb-6"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
            <AnimatedTitle delay={0.2}>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                {services.description}
              </p>
            </AnimatedTitle>
          </div>
        </AnimatedSection>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.items.map((service, index) => (
            <AnimatedCard key={index} delay={index * 0.1}>
              <motion.div 
                className="border border-gray-200 p-8 hover:border-gray-400 transition-all duration-300 h-full"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                animate={{
                  borderColor: hoveredCard === index ? '#374151' : '#E5E7EB',
                  boxShadow: hoveredCard === index ? '0 20px 40px rgba(0,0,0,0.1)' : 'none'
                }}
              >
                <motion.div 
                  className="mb-6"
                  animate={{
                    y: hoveredCard === index ? -5 : 0
                  }}
                >
                  <motion.div 
                    className="text-2xl font-bold text-gray-900 mb-4"
                    animate={{
                      color: hoveredCard === index ? '#111827' : '#111827'
                    }}
                  >
                    {service.title}
                  </motion.div>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                </motion.div>
                
                <div className="space-y-3">
                  {service.areas.map((area, idx) => (
                    <motion.div 
                      key={idx} 
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + idx * 0.05 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-gray-900 mr-3"
                        animate={{
                          scale: hoveredCard === index ? 1.5 : 1
                        }}
                      />
                      <span className="text-gray-700">{area}</span>
                    </motion.div>
                  ))}
                </div>
                
                <motion.div 
                  className="mt-8 pt-6 border-t border-gray-200"
                  animate={{
                    borderColor: hoveredCard === index ? '#374151' : '#E5E7EB'
                  }}
                >
                  <motion.a
                    href="#contact"
                    className="text-gray-900 font-medium hover:text-gray-700 text-sm uppercase tracking-wider inline-flex items-center group"
                    whileHover={{ x: 5 }}
                  >
                    Learn More
                    <motion.span 
                      className="ml-2"
                      animate={{ x: hoveredCard === index ? 5 : 0 }}
                    >
                      →
                    </motion.span>
                  </motion.a>
                </motion.div>
              </motion.div>
            </AnimatedCard>
          ))}
        </motion.div>

        {/* CTA Section */}
        <AnimatedSection delay={0.6}>
          <motion.div 
            className="mt-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white p-12 text-center rounded-lg relative overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Animated Background */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-gray-900/20"
              animate={{ 
                x: ['0%', '100%', '0%'],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ duration: 10, repeat: Infinity }}
            />
            
            <div className="relative z-10">
              <motion.h3 
                className="text-2xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {services.cta.title}
              </motion.h3>
              <motion.p 
                className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                {services.cta.description}
              </motion.p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                {services.cta.buttons.map((button, index) => (
                  <AnimatedButton 
                    key={index}
                    delay={0.3 + index * 0.1}
                    className={`px-8 py-4 font-semibold transition-colors text-sm uppercase tracking-wider ${
                      button.primary
                        ? 'bg-white text-gray-900 hover:bg-gray-100'
                        : 'bg-transparent border-2 border-white hover:bg-white/10'
                    }`}
                  >
                    {button.text}
                  </AnimatedButton>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Services;