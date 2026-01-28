import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkle, Scissors, PaintBrush } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${API}/reviews`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const services = [
    {
      title: 'Hair Styling',
      description: 'Expert cuts, colors, and treatments for all hair types',
      image: 'https://images.unsplash.com/photo-1654403868650-b67027f3627f?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: <Scissors size={32} />
    },
    {
      title: 'Makeup Services',
      description: 'Professional makeup for every occasion',
      image: 'https://images.unsplash.com/photo-1512053566926-1985a171b354?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: <PaintBrush size={32} />
    },
    {
      title: 'Bridal Packages',
      description: 'Complete bridal transformation services',
      image: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&q=85',
      icon: <Sparkle size={32} />
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1728488447889-13f95adcf5a0?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Salon Interior"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold mb-6" data-testid="hero-title">
              <span className="text-white">Elevate Your</span>
              <br />
              <span className="text-gradient-gold">Beauty & Style</span>
            </h1>
            <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl mx-auto mb-10" data-testid="hero-subtitle">
              Experience luxury at IIHM BY MANAN - Where artistry meets excellence in salon services and professional beauty education
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/appointment"
                data-testid="hero-book-appointment-btn"
                className="px-8 py-4 bg-gradient-gold text-black font-medium rounded-full hover:scale-105 transition-transform duration-300 inline-flex items-center justify-center"
              >
                Book Appointment
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <a
                href="https://wa.me/123456789"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-whatsapp-btn"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-medium rounded-full hover:bg-white hover:text-black transition-all duration-300 inline-flex items-center justify-center"
              >
                Contact on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-[#050505]" data-testid="about-preview-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1694485190402-3ed8f6e85350?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Salon"
                className="rounded-lg w-full h-[500px] object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6 text-white">
                Welcome to <span className="text-gradient-gold">IIHM BY MANAN</span>
              </h2>
              <p className="text-[#A1A1AA] text-base mb-6">
                We are a premium unisex salon and professional academy dedicated to bringing out the best in you. Our experienced team combines traditional techniques with modern trends to deliver exceptional results.
              </p>
              <p className="text-[#A1A1AA] text-base mb-8">
                From everyday styling to special occasion glamour, we offer comprehensive beauty solutions under one roof.
              </p>
              <Link
                to="/about"
                data-testid="learn-more-about-btn"
                className="inline-flex items-center text-[#D4AF37] hover:text-[#F3E5AB] font-medium transition-colors"
              >
                Learn More About Us
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-[#0A0A0A]" data-testid="featured-services-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-4 text-white">
              Our <span className="text-gradient-gold">Services</span>
            </h2>
            <p className="text-[#A1A1AA] text-base max-w-2xl mx-auto">
              Discover our range of premium beauty and grooming services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-[#121212] border border-[#27272A] rounded-lg overflow-hidden hover:border-[#D4AF37] transition-colors duration-300 group"
                data-testid={`service-card-${index}`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-gold text-black p-3 rounded-full">
                    {service.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-semibold mb-2 text-white">{service.title}</h3>
                  <p className="text-[#A1A1AA] text-sm mb-4">{service.description}</p>
                  <Link
                    to="/services"
                    className="inline-flex items-center text-[#D4AF37] hover:text-[#F3E5AB] text-sm font-medium transition-colors"
                  >
                    Explore More
                    <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-[#050505]" data-testid="reviews-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-4 text-white">
              What Our <span className="text-gradient-gold">Clients Say</span>
            </h2>
            <p className="text-[#A1A1AA] text-base max-w-2xl mx-auto">
              Real experiences from our valued customers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-[#121212] border border-[#27272A] rounded-lg p-6 hover:border-[#D4AF37] transition-colors duration-300"
                data-testid={`review-card-${index}`}
              >
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={20} weight="fill" className="text-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-[#A1A1AA] text-sm mb-4 italic">"{review.text}"</p>
                <div className="flex justify-between items-center">
                  <p className="text-white font-medium text-sm">{review.author_name}</p>
                  <p className="text-[#A1A1AA] text-xs">{review.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0A0A0A]" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6 text-white">
            Ready to <span className="text-gradient-gold">Transform</span> Your Look?
          </h2>
          <p className="text-[#A1A1AA] text-base mb-10">
            Book your appointment today and experience the IIHM BY MANAN difference
          </p>
          <Link
            to="/appointment"
            data-testid="cta-book-now-btn"
            className="px-10 py-4 bg-gradient-gold text-black font-medium rounded-full hover:scale-105 transition-transform duration-300 inline-flex items-center"
          >
            Book Now
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;