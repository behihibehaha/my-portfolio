import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaArrowDown, FaEye, FaEnvelope } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import FloatingShapes from '../components/FloatingShapes';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-primary-bg to-white"
    >
      <FloatingShapes />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 border-t border-transparent">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm border border-gray-100 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm font-medium text-gray-600">
            {t('hero.badge')}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight"
        >
          {t('hero.greeting')}{' '}
          <span className="gradient-text">{t('hero.name')}</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 text-lg sm:text-xl md:text-2xl text-gray-600 font-light max-w-3xl mx-auto"
        >
          {t('hero.title')}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-4 text-base md:text-lg text-gray-500 max-w-2xl mx-auto"
        >
          {t('hero.tagline')}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="portfolio"
            smooth={true}
            offset={-80}
            duration={800}
            className="group flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:bg-primary-dark transition-all duration-300 cursor-pointer"
          >
            <FaEye />
            {t('hero.viewPortfolio')}
          </Link>
          <Link
            to="contact"
            smooth={true}
            offset={-80}
            duration={800}
            className="group flex items-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl shadow-md border border-gray-200 hover:border-primary hover:text-primary hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <FaEnvelope />
            {t('hero.contactMe')}
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <Link
            to="about"
            smooth={true}
            offset={-80}
            duration={800}
            className="cursor-pointer"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-gray-400"
            >
              <span className="text-xs font-medium tracking-widest uppercase mb-1">
                {t('hero.scrollDown')}
              </span>
              <FaArrowDown size={14} />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
