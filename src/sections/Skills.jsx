import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCode, FaDatabase, FaVial, FaRobot, FaCloud, FaLanguage, FaFileAlt, FaTimes, FaCheckCircle } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../components/SectionTitle';

const iconMap = {
  FaCode: FaCode,
  FaDatabase: FaDatabase,
  FaVial: FaVial,
  FaRobot: FaRobot,
  FaCloud: FaCloud,
  FaLanguage: FaLanguage,
  FaFileAlt: FaFileAlt,
};

export default function Skills() {
  const { t } = useTranslation();
  const [selectedSkill, setSelectedSkill] = useState(null);

  // Re-build skills data from translations
  const skillsData = useMemo(() => {
    return [
      { id: 'prog', icon: 'FaCode' },
      { id: 'db', icon: 'FaDatabase' },
      { id: 'qa', icon: 'FaVial' },
      { id: 'ai', icon: 'FaRobot' },
      { id: 'aws', icon: 'FaCloud' },
      { id: 'lang', icon: 'FaLanguage' },
      { id: 'doc', icon: 'FaFileAlt' },
    ].map(skill => ({
      ...skill,
      title: t(`skills.categories.${skill.id}.title`),
      description: t(`skills.categories.${skill.id}.desc`),
      details: t(`skills.categories.${skill.id}.details`, { returnObjects: true }),
    }));
  }, [t]);

  return (
    <section id="skills" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillsData.map((skill, i) => {
            const IconComponent = iconMap[skill.icon] || FaCode;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -8, shadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                onClick={() => setSelectedSkill(skill)}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 hover:border-primary/20 cursor-pointer transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary-bg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <IconComponent className="text-primary group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{skill.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{skill.description}</p>
                <div className="mt-4 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {t('skills.clickDetails')}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedSkill(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white">
                      {(() => {
                        const Icon = iconMap[selectedSkill.icon] || FaCode;
                        return <Icon size={22} />;
                      })()}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{selectedSkill.title}</h3>
                      <p className="text-sm text-gray-500">{selectedSkill.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    <FaTimes size={18} />
                  </button>
                </div>

                <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                  {t('skills.whatICanDo')}
                </h4>
                <ul className="space-y-3">
                  {Array.isArray(selectedSkill.details) && selectedSkill.details.map((detail, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: i * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <FaCheckCircle className="text-primary mt-0.5 flex-shrink-0" size={16} />
                      <span className="text-gray-600 text-sm leading-relaxed">{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
