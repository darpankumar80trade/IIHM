import { motion } from 'framer-motion';
import { Trophy, Users, Sparkle, Heart } from '@phosphor-icons/react';

const About = () => {
  const stats = [
    { icon: <Users size={32} />, value: '10,000+', label: 'Happy Clients' },
    { icon: <Trophy size={32} />, value: '15+', label: 'Years Experience' },
    { icon: <Sparkle size={32} />, value: '500+', label: 'Trained Students' },
    { icon: <Heart size={32} />, value: '100%', label: 'Satisfaction' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden" data-testid="about-hero-section">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1694485190402-3ed8f6e85350?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="About"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white"
            data-testid="about-page-title"
          >
            About <span className="text-gradient-gold">IIHM BY MANAN</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#A1A1AA] max-w-3xl mx-auto"
          >
            Where passion meets perfection in beauty and grooming
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-[#050505]" data-testid="story-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6 text-white">
                Our <span className="text-gradient-gold">Story</span>
              </h2>
              <p className="text-[#A1A1AA] text-base mb-6">
                IIHM BY MANAN was founded with a vision to create a space where beauty meets artistry. What started as a small salon has grown into a renowned destination for premium beauty services and professional education.
              </p>
              <p className="text-[#A1A1AA] text-base mb-6">
                Our journey has been marked by dedication to excellence, continuous learning, and an unwavering commitment to client satisfaction. Today, we stand as a trusted name in the beauty industry, serving thousands of clients and training the next generation of beauty professionals.
              </p>
              <p className="text-[#A1A1AA] text-base">
                Led by experienced professionals, our team combines technical expertise with creative vision to deliver results that exceed expectations.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1728488447889-13f95adcf5a0?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Our Story"
                className="rounded-lg w-full h-[500px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-[#0A0A0A]" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
                data-testid={`stat-card-${index}`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-gold rounded-full text-black mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-[#A1A1AA] text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#050505]" data-testid="why-choose-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-4 text-white">
              Why Choose <span className="text-gradient-gold">Us</span>
            </h2>
            <p className="text-[#A1A1AA] text-base max-w-2xl mx-auto">
              Experience the difference that sets us apart
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Team',
                description: 'Our stylists and makeup artists are industry-certified professionals with years of experience'
              },
              {
                title: 'Premium Products',
                description: 'We use only the finest international brands and products for exceptional results'
              },
              {
                title: 'Personalized Service',
                description: 'Every client receives customized attention and solutions tailored to their unique needs'
              },
              {
                title: 'Hygiene Standards',
                description: 'We maintain the highest standards of cleanliness and sanitation for your safety'
              },
              {
                title: 'Modern Facilities',
                description: 'Our salon features state-of-the-art equipment and a luxurious, comfortable ambiance'
              },
              {
                title: 'Affordable Luxury',
                description: 'Premium services at competitive prices, making luxury accessible to everyone'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#121212] border border-[#27272A] rounded-lg p-8 hover:border-[#D4AF37] transition-colors duration-300"
                data-testid={`reason-card-${index}`}
              >
                <h3 className="text-xl font-heading font-semibold mb-3 text-white">{item.title}</h3>
                <p className="text-[#A1A1AA] text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;