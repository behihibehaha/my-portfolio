import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../components/SectionTitle';
import { FaMapMarkerAlt, FaGlobeAmericas, FaBriefcase, FaCertificate } from 'react-icons/fa';

export default function About() {
  const { t } = useTranslation();

  const stats = [
    { icon: <FaBriefcase />, value: '5+', label: t('about.stats.yearsInIT') },
    { icon: <FaGlobeAmericas />, value: '12+', label: t('about.stats.yearsInJapan') },
    { icon: <FaCertificate />, value: 'JLPT N2', label: t('about.stats.japaneseLevel') },
    { icon: <FaMapMarkerAlt />, value: '4', label: t('about.stats.activeProjects') },
  ];

  const languages = [
    { name: t('about.languages.ja.name'), level: t('about.languages.ja.level'), percent: 95, flag: '🇯🇵' },
    { name: t('about.languages.vi.name'), level: t('about.languages.vi.level'), percent: 100, flag: '🇻🇳' },
    { name: t('about.languages.en.name'), level: t('about.languages.en.level'), percent: 85, flag: '🇬🇧' },
    { name: t('about.languages.zh.name'), level: t('about.languages.zh.level'), percent: 45, flag: '🇨🇳' },
  ];

  const strengths = t('about.strengths', { returnObjects: true });

  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Photo & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
          >
            {/* Profile Image */}
            <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80 mb-8">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-primary-dark rotate-6 opacity-20" />
              <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden shadow-xl flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <span className="text-4xl">👨‍💻</span>
                  </div>
                  <p className="text-gray-600 font-medium">Dang Bao Trung</p>
                  <p className="text-gray-400 text-sm mt-1">{t('about.role')}</p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center p-4 rounded-xl bg-gray-50 hover:bg-primary-bg hover:shadow-md transition-all duration-300"
                >
                  <div className="text-primary text-lg mb-1">{stat.icon}</div>
                  <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-1 whitespace-nowrap">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Bio & Languages */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {t('about.heading')}
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              {t('about.p1')}
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              {t('about.p2')}
            </p>

            {/* Languages */}
            <h4 className="text-lg font-semibold text-gray-900 mb-4">{t('about.langTitle')}</h4>
            <div className="space-y-4">
              {languages.map((lang, i) => (
                <motion.div
                  key={lang.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">
                      {lang.flag} {lang.name}
                    </span>
                    <span className="text-xs text-gray-500">{lang.level}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-primary-light"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Key strengths */}
            <div className="mt-8 flex flex-wrap gap-2">
              {strengths && Array.isArray(strengths) && strengths.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary-bg text-primary border border-primary/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
