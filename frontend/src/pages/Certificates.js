import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Seal } from '@phosphor-icons/react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const response = await axios.get(`${API}/certificates`);
      setCertificates(response.data);
    } catch (error) {
      console.error('Error fetching certificates:', error);
    }
  };

  // Placeholder certificates
  const placeholderCerts = [
    {
      id: '1',
      title: 'ISO 9001:2015 Certified',
      description: 'Quality Management System Certification',
      image_url: 'https://images.unsplash.com/photo-1589497283482-523bf50168b5?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      id: '2',
      title: 'Professional Beauty Academy',
      description: 'Accredited Training Institution',
      image_url: 'https://images.unsplash.com/photo-1728488447889-13f95adcf5a0?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      id: '3',
      title: 'Excellence in Beauty Services',
      description: 'Award for Outstanding Service Quality',
      image_url: 'https://images.unsplash.com/photo-1617113370852-2371f361f9fa?crop=entropy&cs=srgb&fm=jpg&q=85'
    },
    {
      id: '4',
      title: 'Member - Beauty Association',
      description: 'Recognized Member of National Beauty Association',
      image_url: 'https://images.unsplash.com/photo-1694485190402-3ed8f6e85350?crop=entropy&cs=srgb&fm=jpg&q=85'
    }
  ];

  const displayCerts = certificates.length > 0 ? certificates : placeholderCerts;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden" data-testid="certificates-hero-section">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1589497283482-523bf50168b5?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Certificates"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white"
            data-testid="certificates-page-title"
          >
            Our <span className="text-gradient-gold">Certifications</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#A1A1AA] max-w-3xl mx-auto"
          >
            Recognized and accredited for excellence in beauty education and services
          </motion.p>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-24 bg-[#050505]" data-testid="certificates-grid-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid md:grid-cols-2 gap-8">
            {displayCerts.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-[#121212] border border-[#27272A] rounded-lg overflow-hidden hover:border-[#D4AF37] transition-colors duration-300 group"
                data-testid={`certificate-card-${index}`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={cert.image_url}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-gold text-black p-3 rounded-full">
                    <Seal size={32} weight="fill" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-semibold mb-2 text-white">{cert.title}</h3>
                  <p className="text-[#A1A1AA] text-sm">{cert.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-[#0A0A0A]" data-testid="trust-section">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6 text-white">
            Trusted & <span className="text-gradient-gold">Accredited</span>
          </h2>
          <p className="text-[#A1A1AA] text-base mb-6">
            Our certifications and accreditations are a testament to our commitment to excellence in beauty education and services. We maintain the highest standards of quality and professionalism.
          </p>
          <p className="text-[#A1A1AA] text-base">
            Every student who completes our courses receives industry-recognized certification that opens doors to exciting career opportunities.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Certificates;