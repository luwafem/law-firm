import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { 
  AnimatedSection, 
  AnimatedTitle, 
  AnimatedCard,
  AnimatedButton 
} from './animations/AnimatedSection';

const Contact = () => {
  const { contact } = siteConfig;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setIsSubmitting(false);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6
      }
    })
  };

  const officeCardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.2,
        type: "spring",
        damping: 25
      }
    }),
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400
      }
    }
  };

  const successVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: {
        type: "spring",
        damping: 15
      }
    },
    exit: { 
      scale: 0, 
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <AnimatedTitle>
              <motion.h2 
                className="text-4xl font-bold text-gray-900 mb-6"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Contact Us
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
                Schedule a consultation with our legal team or inquire about our services.
              </p>
            </AnimatedTitle>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Office Locations */}
          <div>
            <motion.div 
              className="mb-12"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Office Locations</h3>
              <div className="space-y-8">
                {contact.offices.map((office, index) => (
                  <motion.div
                    key={index}
                    variants={officeCardVariants}
                    custom={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover="hover"
                    className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    <motion.div 
                      className="text-lg font-semibold text-gray-900 mb-3 flex items-center"
                      whileHover={{ x: 5 }}
                    >
                      <motion.div 
                        className="w-3 h-3 bg-gray-900 rounded-full mr-3"
                        animate={{ 
                          scale: [1, 1.5, 1],
                          opacity: [0.7, 1, 0.7]
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                      />
                      {office.city}
                    </motion.div>
                    <motion.div 
                      className="text-gray-600 mb-2 space-y-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.2 + 0.3 }}
                    >
                      <div className="flex items-start">
                        <motion.div 
                          className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        />
                        <span>{office.address}</span>
                      </div>
                      <div className="flex items-start">
                        <motion.div 
                          className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: 2 }}
                        />
                        <span>{office.phone}</span>
                      </div>
                      <div className="flex items-start">
                        <motion.div 
                          className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: 4 }}
                        />
                        <span className="text-sm text-gray-500">{office.hours}</span>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Emergency Contact */}
            <AnimatedCard delay={0.6}>
              <motion.div 
                className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8 rounded-xl relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
              >
                {/* Animated background */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-gray-900/20"
                  animate={{ 
                    x: ['0%', '100%', '0%'],
                    opacity: [0.1, 0.3, 0.1]
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                />
                
                <div className="relative z-10">
                  <motion.h3 
                    className="text-xl font-bold mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    Emergency Contact
                  </motion.h3>
                  <motion.div 
                    className="text-2xl font-light mb-4"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", delay: 0.2 }}
                  >
                    {contact.secondaryPhone}
                  </motion.div>
                  <motion.p 
                    className="text-gray-300 text-sm"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    Available 24/7 for urgent legal matters requiring immediate attention.
                  </motion.p>
                  
                  {/* Animated phone icon */}
                  <motion.div 
                    className="mt-6 w-12 h-12 border-2 border-white/30 rounded-full flex items-center justify-center"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ 
                      scale: { duration: 2, repeat: Infinity },
                      rotate: { duration: 4, repeat: Infinity }
                    }}
                  >
                    <motion.div 
                      className="w-6 h-6 bg-white rounded-full"
                      animate={{ 
                        scale: [1, 0.8, 1]
                      }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </AnimatedCard>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <AnimatedCard delay={0.3}>
              <motion.div 
                className="bg-white p-12 rounded-xl border border-gray-200 shadow-lg relative overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {/* Success message */}
                {isSubmitted && (
                  <motion.div 
                    className="absolute inset-0 bg-green-50 flex items-center justify-center z-20"
                    variants={successVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <div className="text-center p-8">
                      <motion.div 
                        className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 360]
                        }}
                        transition={{ 
                          scale: { duration: 0.5 },
                          rotate: { duration: 0.5, ease: "easeInOut" }
                        }}
                      >
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                      <p className="text-gray-600">We'll contact you within 24 hours.</p>
                    </div>
                  </motion.div>
                )}

                <motion.h3 
                  className="text-2xl font-bold text-gray-900 mb-8"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  Request Consultation
                </motion.h3>
                
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { name: 'name', label: 'Full Name *', type: 'text', placeholder: 'John Doe' },
                      { name: 'email', label: 'Email Address *', type: 'email', placeholder: 'john@example.com' },
                      { name: 'phone', label: 'Phone Number *', type: 'tel', placeholder: '+234 801 234 5678' },
                      { name: 'company', label: 'Company', type: 'text', placeholder: 'Company Name' }
                    ].map((field, index) => (
                      <motion.div
                        key={field.name}
                        variants={formVariants}
                        custom={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                      >
                        <label className="block text-gray-700 mb-3 text-sm uppercase tracking-wider">
                          {field.label}
                        </label>
                        <motion.input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none rounded-lg transition-all duration-300"
                          placeholder={field.placeholder}
                          required={field.name !== 'company'}
                          whileFocus={{ scale: 1.02 }}
                        />
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    variants={formVariants}
                    custom={4}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <label className="block text-gray-700 mb-3 text-sm uppercase tracking-wider">
                      Subject *
                    </label>
                    <motion.select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none rounded-lg transition-all duration-300"
                      required
                      whileFocus={{ scale: 1.02 }}
                    >
                      <option value="">Select subject</option>
                      <option value="corporate">Corporate Law</option>
                      <option value="energy">Energy & Resources</option>
                      <option value="real-estate">Real Estate</option>
                      <option value="dispute">Dispute Resolution</option>
                      <option value="regulatory">Regulatory</option>
                      <option value="other">Other Inquiry</option>
                    </motion.select>
                  </motion.div>

                  <motion.div
                    variants={formVariants}
                    custom={5}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <label className="block text-gray-700 mb-3 text-sm uppercase tracking-wider">
                      Message *
                    </label>
                    <motion.textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none rounded-lg transition-all duration-300 resize-none"
                      required
                      placeholder="Please describe your legal matter..."
                      whileFocus={{ scale: 1.02 }}
                    />
                  </motion.div>

                  <motion.div 
                    className="flex items-center pt-4 border-t border-gray-200"
                    variants={formVariants}
                    custom={6}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <motion.input
                      type="checkbox"
                      id="consent"
                      className="w-4 h-4 text-gray-900 focus:ring-gray-900 rounded"
                      required
                      whileFocus={{ scale: 1.1 }}
                    />
                    <label htmlFor="consent" className="ml-3 text-gray-600 text-sm">
                      I agree to the terms and conditions and understand that this communication does not establish an attorney-client relationship.
                    </label>
                  </motion.div>

                  <motion.div
                    variants={formVariants}
                    custom={7}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <AnimatedButton 
                      type="submit"
                      disabled={isSubmitting}
                      className={`relative overflow-hidden bg-gray-900 text-white px-10 py-4 rounded-lg hover:bg-gray-800 transition-colors text-sm uppercase tracking-wider w-full ${
                        isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                      }`}
                    >
                      {isSubmitting ? (
                        <motion.div className="flex items-center justify-center">
                          <motion.div 
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-3"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          Processing...
                        </motion.div>
                      ) : (
                        'Submit Inquiry'
                      )}
                      {!isSubmitting && (
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.4 }}
                        />
                      )}
                    </AnimatedButton>
                  </motion.div>
                </form>

                {/* Animated form background elements */}
                <motion.div 
                  className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 20, repeat: Infinity }}
                />
                <motion.div 
                  className="absolute -bottom-20 -left-20 w-40 h-40 bg-gray-900/5 rounded-full blur-3xl"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    rotate: [360, 180, 0]
                  }}
                  transition={{ duration: 25, repeat: Infinity }}
                />
              </motion.div>
            </AnimatedCard>

            {/* Map Visualization Animation */}
            <motion.div 
              className="mt-12 bg-gray-900 text-white p-8 rounded-xl relative overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-lg font-semibold">Nationwide Coverage</h4>
                <motion.div 
                  className="text-sm text-gray-300"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  All 36 States
                </motion.div>
              </div>
              
              {/* Animated map dots */}
              <div className="relative h-32">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`
                    }}
                    animate={{ 
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: Math.random() * 2
                    }}
                  />
                ))}
                
                {/* Pulsing center dot */}
                <motion.div 
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full"
                  animate={{ 
                    scale: [1, 2, 1],
                    opacity: [1, 0, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div 
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-white/30 rounded-full"
                  animate={{ 
                    scale: [1, 3, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;