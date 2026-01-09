import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

const Footer = () => {
  const { footer, firm, contact } = siteConfig;
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setIsSubscribed(false);
      }, 3000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const socialLinks = [
    { name: 'LinkedIn', color: 'hover:text-blue-400' },
    { name: 'Twitter', color: 'hover:text-blue-300' },
    { name: 'Facebook', color: 'hover:text-blue-500' },
    { name: 'Instagram', color: 'hover:text-pink-400' }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-blue-900/10 to-gray-900/10"
          animate={{ 
            x: ['0%', '100%', '0%'],
            y: ['0%', '50%', '0%'],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-r from-gray-900/10 to-blue-900/10"
          animate={{ 
            x: ['0%', '-100%', '0%'],
            y: ['0%', '-50%', '0%'],
            rotate: [360, 180, 0]
          }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Firm Info */}
          <motion.div variants={itemVariants}>
            <motion.div 
              className="mb-8"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="text-4xl font-bold tracking-wider mb-4 inline-block"
                animate={{ 
                  textShadow: [
                    "0 0 0px rgba(255,255,255,0)",
                    "0 0 20px rgba(255,255,255,0.3)",
                    "0 0 0px rgba(255,255,255,0)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {firm.acronym}
              </motion.div>
              <motion.p 
                className="text-gray-400 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {firm.description}
              </motion.p>
            </motion.div>
            
            <motion.div 
              className="space-y-3"
              variants={containerVariants}
            >
              {['NBA Member Firm', 'Solicitors & Barristers', 'RC: 1234567'].map((item, index) => (
                <motion.div
                  key={item}
                  variants={itemVariants}
                  custom={index}
                  className="text-sm text-gray-400 flex items-center"
                >
                  <motion.div 
                    className="w-1 h-1 bg-gray-500 rounded-full mr-3"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  />
                  {item}
                </motion.div>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div 
              className="mt-8 flex space-x-4"
              variants={containerVariants}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  variants={itemVariants}
                  custom={index}
                  className={`w-10 h-10 border border-gray-700 rounded-full flex items-center justify-center ${social.color} transition-colors`}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.name.charAt(0)}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Practice Areas */}
          <motion.div variants={itemVariants}>
            <motion.h4 
              className="text-lg font-bold mb-8 uppercase tracking-wider"
              whileHover={{ x: 5 }}
            >
              Practice Areas
            </motion.h4>
            <motion.ul 
              className="space-y-3"
              variants={containerVariants}
            >
              {footer.practiceAreas.map((area, index) => (
                <motion.li
                  key={area}
                  variants={itemVariants}
                  custom={index}
                >
                  <motion.a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors flex items-center group"
                    whileHover={{ x: 5 }}
                  >
                    <motion.span 
                      className="w-0 h-0.5 bg-white mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300"
                    />
                    {area}
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <motion.h4 
              className="text-lg font-bold mb-8 uppercase tracking-wider"
              whileHover={{ x: 5 }}
            >
              Quick Links
            </motion.h4>
            <motion.ul 
              className="space-y-3"
              variants={containerVariants}
            >
              {footer.quickLinks.map((link, index) => (
                <motion.li
                  key={link}
                  variants={itemVariants}
                  custom={index}
                >
                  <motion.a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors flex items-center group"
                    whileHover={{ x: 5 }}
                  >
                    <motion.span 
                      className="w-0 h-0.5 bg-white mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300"
                    />
                    {link}
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Contact & Newsletter */}
          <motion.div variants={itemVariants}>
            <motion.h4 
              className="text-lg font-bold mb-8 uppercase tracking-wider"
              whileHover={{ x: 5 }}
            >
              Contact
            </motion.h4>
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
            >
              {[
                { label: 'General Inquiries', value: contact.email },
                { label: 'Business Development', value: contact.businessEmail },
                { label: 'Career Opportunities', value: contact.careersEmail }
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  custom={index}
                >
                  <div className="text-sm text-gray-400 mb-1">{item.label}</div>
                  <motion.div 
                    className="text-white"
                    whileHover={{ scale: 1.05 }}
                  >
                    {item.value}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
            
            {/* Newsletter Subscription */}
            <motion.div 
              className="mt-8 pt-8 border-t border-gray-800"
              variants={itemVariants}
              custom={3}
            >
              <div className="text-sm text-gray-400 mb-3">Subscribe to our newsletter</div>
              <form onSubmit={handleSubscribe} className="relative">
                <motion.input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  required
                  whileFocus={{ scale: 1.02 }}
                />
                <motion.button
                  type="submit"
                  className="absolute right-2 top-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isSubscribed ? '✓' : 'Subscribe'}
                </motion.button>
              </form>
              
              {isSubscribed && (
                <motion.div 
                  className="mt-2 text-green-400 text-sm"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  Thank you for subscribing!
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="mt-16 pt-8 border-t border-gray-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div 
              className="text-gray-400 text-sm mb-4 md:mb-0"
              animate={{ 
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              © {new Date().getFullYear()} {firm.name}. All rights reserved.
            </motion.div>
            
            <motion.div 
              className="flex space-x-8"
              variants={containerVariants}
            >
              {['Privacy Policy', 'Terms of Use', 'Disclaimer', 'Sitemap'].map((item, index) => (
                <motion.a
                  key={item}
                  href="#"
                  variants={itemVariants}
                  custom={index}
                  className="text-gray-400 hover:text-white text-sm"
                  whileHover={{ y: -2 }}
                >
                  {item}
                </motion.a>
              ))}
            </motion.div>
          </div>
          
          <motion.div 
            className="mt-8 text-center text-gray-500 text-xs"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
          >
            {footer.disclaimer}
          </motion.div>

          {/* Animated scroll to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 bg-gray-900 border border-gray-700 rounded-full flex items-center justify-center shadow-lg z-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.1, backgroundColor: '#1f2937' }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ↑
            </motion.div>
          </motion.button>
        </motion.div>

        {/* Floating particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{ 
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              x: [0, Math.random() * 20 - 10, 0]
            }}
            transition={{ 
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>
    </footer>
  );
};

export default Footer;