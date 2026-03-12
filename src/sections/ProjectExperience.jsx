import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../components/SectionTitle';
import { FaBriefcase, FaChevronRight } from 'react-icons/fa';

export default function ProjectExperience() {
  const { t } = useTranslation();
  const experienceItems = t('experience.items', { returnObjects: true });

  return (
    <section id="experience" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        <div className="space-y-8">
          {Array.isArray(experienceItems) && experienceItems.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative"
            >
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-bg flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <FaBriefcase className="text-primary group-hover:text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{exp.company}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-bg text-primary text-sm font-medium whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">{exp.description}</p>

                {/* Responsibilities */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {Array.isArray(exp.responsibilities) && exp.responsibilities.map((resp, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <FaChevronRight className="text-primary mt-1.5 flex-shrink-0" size={10} />
                      <span className="text-sm text-gray-600">{resp}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {Array.isArray(exp.tags) && exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600 hover:bg-primary-bg hover:text-primary transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
