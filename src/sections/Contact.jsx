import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaFileDownload, FaPaperPlane, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../components/SectionTitle';

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Reset status after 5s
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-primary" size={24} />,
      title: t('contact.info.email'),
      value: 'trungdang.bridge@gmail.com',
      link: 'mailto:trungdang.bridge@gmail.com',
      color: 'bg-primary/10',
    },
    {
      icon: <FaLinkedin className="text-blue-500" size={24} />,
      title: t('contact.info.linkedin'),
      value: t('contact.info.connectLinkedin'),
      link: 'https://linkedin.com',
      color: 'bg-blue-500/10',
    },
    {
      icon: <FaGithub className="text-gray-800" size={24} />,
      title: t('contact.info.github'),
      value: t('contact.info.viewGithub'),
      link: 'https://github.com',
      color: 'bg-gray-200',
    },
    {
      icon: <FaMapMarkerAlt className="text-green-500" size={24} />,
      title: t('contact.info.location'),
      value: t('contact.info.locationValue'),
      link: null,
      color: 'bg-green-500/10',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('contact.heading')}</h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                {t('contact.desc')}
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  {info.link ? (
                    <a href={info.link} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 rounded-xl bg-white hover:shadow-md transition-shadow group border border-gray-100">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${info.color}`}>
                        {info.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">{info.title}</h4>
                        <p className="text-gray-500 text-sm mt-1 group-hover:text-primary transition-colors">{info.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${info.color}`}>
                        {info.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">{info.title}</h4>
                        <p className="text-gray-500 text-sm mt-1">{info.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Resume Download */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <a
                href="/cv-dang-bao-trung.pdf" // Placeholder path
                download
                className="inline-flex items-center justify-center w-full gap-2 px-6 py-4 bg-gray-900 text-white font-medium rounded-xl hover:bg-primary transition-colors duration-300 shadow-md hover:shadow-xl"
              >
                <FaFileDownload size={18} />
                {t('contact.downloadCV')}
              </a>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-gray-100 relative"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('contact.formTitle')}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700 block">{t('contact.form.name')}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={t('contact.form.namePlaceholder')}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700 block">{t('contact.form.email')}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={t('contact.form.emailPlaceholder')}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700 block">{t('contact.form.message')}</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder={t('contact.form.messagePlaceholder')}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:bg-primary-dark transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    <FaPaperPlane />
                    {t('contact.form.submit')}
                  </>
                )}
              </button>
            </form>

            {/* Status Messages */}
            <AnimatePresence>
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-x-8 top-8 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-700 shadow-sm"
                >
                  <FaCheckCircle size={20} className="text-green-500" />
                  <p className="text-sm font-medium">{t('contact.alertMessage')}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
