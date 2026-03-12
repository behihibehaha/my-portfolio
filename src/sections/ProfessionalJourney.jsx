import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../components/SectionTitle';

export default function ProfessionalJourney() {
  const { t } = useTranslation();
  const journeyItems = t('journey.items', { returnObjects: true });

  return (
    <section id="journey" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          title={t('journey.title')}
          subtitle={t('journey.subtitle')}
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary/20 via-primary to-primary/20 md:-translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {Array.isArray(journeyItems) && journeyItems.map((item, i) => {
              const isEven = i % 2 === 0;

              return (
                <div key={i} className="relative flex items-center justify-between md:justify-normal w-full overflow-hidden p-2">
                  {/* Timeline Dot */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-white border-4 border-primary shadow-lg md:-translate-x-1/2 z-10"
                  />

                  {/* Content Box */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: i * 0.15 }}
                    className={`pl-16 md:pl-0 w-full md:w-5/12 ${
                      isEven ? 'md:ml-auto md:text-left' : 'md:mr-auto md:text-right'
                    }`}
                  >
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 relative group">
                      {/* Decorative arrow */}
                      <div className={`hidden md:block absolute top-6 w-4 h-4 bg-white border-t border-r border-gray-100 rotate-45 group-hover:border-primary/20 transition-colors ${
                        isEven ? '-left-2 -border-l' : '-right-2'
                      }`} />

                      <span className="inline-block px-3 py-1 bg-primary-bg text-primary text-sm font-bold rounded-full mb-3">
                        {item.year}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
