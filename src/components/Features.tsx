import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Conversion Figma vers SCSS',
      description:
        'Transformation précise de vos maquettes Figma en fichiers SCSS structurés et optimisés.',
      icon: '🎨',
      gradient: 'from-[#007BFF] to-[#40E0D0]',
    },
    {
      title: 'Intégration Seamless',
      description:
        'Intégration fluide des styles dans votre projet existant avec une architecture modulaire.',
      icon: '🔗',
      gradient: 'from-[#7B1FA2] to-[#007BFF]',
    },
    {
      title: 'Composants Réutilisables',
      description:
        'Création de composants SCSS réutilisables conformes aux guidelines de design.',
      icon: '🧩',
      gradient: 'from-[#40E0D0] to-[#7B1FA2]',
    },
    {
      title: 'Variables & Mixins',
      description:
        'Mise en place de variables et mixins pour faciliter la maintenance et l\'évolution.',
      icon: '⚙️',
      gradient: 'from-[#007BFF] to-[#7B1FA2]',
    },
    {
      title: 'Design Responsive',
      description:
        'Adaptation parfaite à tous les écrans avec un design responsive basé sur les maquettes.',
      icon: '📱',
      gradient: 'from-[#40E0D0] to-[#007BFF]',
    },
    {
      title: 'Documentation Complète',
      description:
        'Documentation détaillée des composants pour une meilleure compréhension du code.',
      icon: '📚',
      gradient: 'from-[#7B1FA2] to-[#40E0D0]',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-24 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Fonctionnalités Principales
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez comment nous transformons vos maquettes Figma en code SCSS
            professionnel
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center text-3xl mb-6 shadow-lg`}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
