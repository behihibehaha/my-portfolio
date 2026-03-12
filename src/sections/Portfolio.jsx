import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../components/SectionTitle';
import { FaExternalLinkAlt } from 'react-icons/fa';

export default function Portfolio() {
  const { t } = useTranslation();
  const portfolioItems = t('portfolio.items', { returnObjects: true });

  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'];

  return (
    <section id="portfolio" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title={t('portfolio.title')}
          subtitle={t('portfolio.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Array.isArray(portfolioItems) && portfolioItems.map((project, i) => {
            const projectColor = colors[i % colors.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                {/* Thumbnail */}
                <div
                  className="h-48 relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${projectColor}15, ${projectColor}30)`,
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="text-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div
                        className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center mb-3 shadow-lg"
                        style={{ backgroundColor: projectColor }}
                      >
                        <span className="text-3xl text-white font-bold">
                          {project.title.charAt(0)}
                        </span>
                      </div>
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/80 text-gray-700 backdrop-blur-sm">
                        {project.category}
                      </span>
                    </motion.div>
                  </div>
                  {/* Decorative circles */}
                  <div
                    className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10"
                    style={{ backgroundColor: projectColor }}
                  />
                  <div
                    className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-10"
                    style={{ backgroundColor: projectColor }}
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-medium px-2 py-1 rounded-md bg-primary-bg text-primary">
                      {project.role}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {Array.isArray(project.technologies) && project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-gray-100 text-gray-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Button */}
                  <button className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors group/btn">
                    {t('portfolio.viewDetails')}
                    <FaExternalLinkAlt size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
