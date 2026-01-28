import { motion } from 'framer-motion';
import { GraduationCap, Certificate, Clock, CurrencyDollar } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

const Academy = () => {
  const courses = [
    {
      title: 'Professional Makeup Course',
      duration: '3 Months',
      price: 'Contact for Details',
      image: 'https://images.pexels.com/photos/6346833/pexels-photo-6346833.jpeg',
      features: [
        'Basic to Advanced Makeup Techniques',
        'Bridal Makeup Specialization',
        'HD & Airbrush Makeup',
        'Color Theory & Face Contouring',
        'Product Knowledge',
        'Hands-on Practice Sessions',
        'Certificate upon Completion',
        'Placement Assistance'
      ]
    },
    {
      title: 'Hair Styling & Design Course',
      duration: '2 Months',
      price: 'Contact for Details',
      image: 'https://images.pexels.com/photos/8199166/pexels-photo-8199166.jpeg',
      features: [
        'Hair Cutting Techniques',
        'Hair Coloring & Highlighting',
        'Styling & Updos',
        'Bridal Hair Styling',
        'Hair Treatment Methods',
        'Salon Management Basics',
        'Certificate upon Completion',
        'Job Opportunities'
      ]
    },
    {
      title: 'Advanced Bridal Package',
      duration: '4 Months',
      price: 'Contact for Details',
      image: 'https://images.unsplash.com/photo-1617113370852-2371f361f9fa?crop=entropy&cs=srgb&fm=jpg&q=85',
      features: [
        'Complete Bridal Makeup',
        'Traditional & Modern Looks',
        'Draping Techniques',
        'Bridal Hair Styling',
        'Mehendi & Pre-Bridal Services',
        'Portfolio Development',
        'Certificate upon Completion',
        'Business Setup Guidance'
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden" data-testid="academy-hero-section">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/6346833/pexels-photo-6346833.jpeg"
            alt="Academy"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white"
            data-testid="academy-page-title"
          >
            IIHM <span className="text-gradient-gold">Academy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#A1A1AA] max-w-3xl mx-auto"
          >
            Transform your passion into a profession with our certified training programs
          </motion.p>
        </div>
      </section>

      {/* Why Learn With Us */}
      <section className="py-24 bg-[#050505]" data-testid="why-learn-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-4 text-white">
              Why Learn <span className="text-gradient-gold">With Us</span>
            </h2>
            <p className="text-[#A1A1AA] text-base max-w-2xl mx-auto">
              Industry-recognized training with hands-on experience
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: <GraduationCap size={32} />,
                title: 'Expert Trainers',
                description: 'Learn from industry professionals with years of experience'
              },
              {
                icon: <Certificate size={32} />,
                title: 'Certification',
                description: 'Get recognized certificates upon course completion'
              },
              {
                icon: <Clock size={32} />,
                title: 'Flexible Timings',
                description: 'Choose batches that fit your schedule'
              },
              {
                icon: <CurrencyDollar size={32} />,
                title: 'Affordable Fees',
                description: 'Quality education at competitive prices'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
                data-testid={`benefit-card-${index}`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-gold rounded-full text-black mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-heading font-semibold mb-2 text-white">{item.title}</h3>
                <p className="text-[#A1A1AA] text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-24 bg-[#0A0A0A]" data-testid="courses-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-4 text-white">
              Our <span className="text-gradient-gold">Courses</span>
            </h2>
            <p className="text-[#A1A1AA] text-base max-w-2xl mx-auto">
              Choose from our comprehensive training programs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-[#121212] border border-[#27272A] rounded-lg overflow-hidden hover:border-[#D4AF37] transition-colors duration-300"
                data-testid={`course-card-${index}`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-semibold mb-4 text-white">{course.title}</h3>
                  
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#27272A]">
                    <div className="flex items-center space-x-2">
                      <Clock size={18} className="text-[#D4AF37]" />
                      <span className="text-[#A1A1AA] text-sm">{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CurrencyDollar size={18} className="text-[#D4AF37]" />
                      <span className="text-[#A1A1AA] text-sm">{course.price}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {course.features.slice(0, 5).map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="text-[#D4AF37] mt-1">•</span>
                        <span className="text-[#A1A1AA] text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    data-testid={`enroll-btn-${index}`}
                    className="block w-full px-6 py-3 bg-gradient-gold text-black font-medium rounded-full hover:scale-105 transition-transform duration-300 text-center"
                  >
                    Enroll Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Success */}
      <section className="py-24 bg-[#050505]" data-testid="success-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6 text-white">
                Student <span className="text-gradient-gold">Success Stories</span>
              </h2>
              <p className="text-[#A1A1AA] text-base mb-6">
                Our alumni have gone on to establish successful careers in the beauty industry. Many have started their own salons, while others work with top makeup artists and fashion houses.
              </p>
              <p className="text-[#A1A1AA] text-base mb-8">
                We take pride in providing not just education, but also guidance, support, and opportunities to help our students succeed.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-gradient-gold mb-2">500+</div>
                  <p className="text-[#A1A1AA] text-sm">Trained Students</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-gradient-gold mb-2">95%</div>
                  <p className="text-[#A1A1AA] text-sm">Placement Rate</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.pexels.com/photos/8199166/pexels-photo-8199166.jpeg"
                alt="Students"
                className="rounded-lg w-full h-[500px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0A0A0A]" data-testid="academy-cta-section">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6 text-white">
            Start Your <span className="text-gradient-gold">Journey</span> Today
          </h2>
          <p className="text-[#A1A1AA] text-base mb-10">
            Get in touch to learn more about our courses and enrollment process
          </p>
          <Link
            to="/contact"
            data-testid="academy-contact-btn"
            className="px-10 py-4 bg-gradient-gold text-black font-medium rounded-full hover:scale-105 transition-transform duration-300 inline-block"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Academy;