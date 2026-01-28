import { motion } from 'framer-motion';
import { Check } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

const Services = () => {
  const serviceCategories = [
    {
      title: 'Hair Services',
      image: 'https://images.unsplash.com/photo-1654403868650-b67027f3627f?crop=entropy&cs=srgb&fm=jpg&q=85',
      services: [
        'Haircut & Styling',
        'Hair Coloring',
        'Highlights & Lowlights',
        'Keratin Treatment',
        'Hair Spa',
        'Hair Smoothening',
        'Hair Extensions',
        'Scalp Treatment'
      ]
    },
    {
      title: 'Makeup Services',
      image: 'https://images.unsplash.com/photo-1512053566926-1985a171b354?crop=entropy&cs=srgb&fm=jpg&q=85',
      services: [
        'Party Makeup',
        'Engagement Makeup',
        'Bridal Makeup',
        'Pre-Bridal Packages',
        'HD Makeup',
        'Airbrush Makeup',
        'Groom Makeup',
        'Fashion Makeup'
      ]
    },
    {
      title: 'Facial & Skin Treatments',
      image: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&q=85',
      services: [
        'Classic Facial',
        'Gold Facial',
        'Diamond Facial',
        'Fruit Facial',
        'Anti-Aging Treatment',
        'Acne Treatment',
        'Skin Brightening',
        'De-Tan Treatment'
      ]
    },
    {
      title: 'Bridal & Groom Packages',
      image: 'https://images.unsplash.com/photo-1589497283482-523bf50168b5?crop=entropy&cs=srgb&fm=jpg&q=85',
      services: [
        'Complete Bridal Package',
        'Pre-Bridal Grooming',
        'Groom Package',
        'Reception Makeup',
        'Mehendi Function',
        'Sangeet Makeup',
        'Bridal Trial',
        'Destination Wedding'
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden" data-testid="services-hero-section">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1512053566926-1985a171b354?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Services"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white"
            data-testid="services-page-title"
          >
            Our <span className="text-gradient-gold">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#A1A1AA] max-w-3xl mx-auto"
          >
            Comprehensive beauty solutions for every occasion
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#050505]" data-testid="services-list-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid gap-12">
            {serviceCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid md:grid-cols-2 gap-8 items-center"
                data-testid={`service-category-${index}`}
              >
                {index % 2 === 0 ? (
                  <>
                    <div className="order-2 md:order-1">
                      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6 text-white">
                        {category.title}
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {category.services.map((service, idx) => (
                          <div key={idx} className="flex items-start space-x-3" data-testid={`service-item-${index}-${idx}`}>
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-5 h-5 bg-gradient-gold rounded-full flex items-center justify-center">
                                <Check size={14} className="text-black" weight="bold" />
                              </div>
                            </div>
                            <span className="text-[#A1A1AA] text-sm">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="order-1 md:order-2">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="rounded-lg w-full h-[400px] object-cover"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <img
                        src={category.image}
                        alt={category.title}
                        className="rounded-lg w-full h-[400px] object-cover"
                      />
                    </div>
                    <div>
                      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6 text-white">
                        {category.title}
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {category.services.map((service, idx) => (
                          <div key={idx} className="flex items-start space-x-3" data-testid={`service-item-${index}-${idx}`}>
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-5 h-5 bg-gradient-gold rounded-full flex items-center justify-center">
                                <Check size={14} className="text-black" weight="bold" />
                              </div>
                            </div>
                            <span className="text-[#A1A1AA] text-sm">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0A0A0A]" data-testid="services-cta-section">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6 text-white">
            Ready to Book Your <span className="text-gradient-gold">Service</span>?
          </h2>
          <p className="text-[#A1A1AA] text-base mb-10">
            Schedule an appointment with our experts today
          </p>
          <Link
            to="/appointment"
            data-testid="services-book-appointment-btn"
            className="px-10 py-4 bg-gradient-gold text-black font-medium rounded-full hover:scale-105 transition-transform duration-300 inline-block"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;