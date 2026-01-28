import { motion } from 'framer-motion';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { Calendar, Clock, User, Phone, EnvelopeSimple, Note } from '@phosphor-icons/react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    'Haircut & Styling',
    'Hair Coloring',
    'Bridal Makeup',
    'Party Makeup',
    'Facial Treatment',
    'Hair Spa',
    'Pre-Bridal Package',
    'Groom Package',
    'Other'
  ];

  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM',
    '04:00 PM', '05:00 PM', '06:00 PM',
    '07:00 PM', '08:00 PM'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.service || !formData.date || !formData.time) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(`${API}/appointments`, formData);
      toast.success('Appointment booked successfully! We will contact you soon.');
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        time: '',
        message: ''
      });
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast.error('Failed to book appointment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden" data-testid="appointment-hero-section">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1728488447889-13f95adcf5a0?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Appointment"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white"
            data-testid="appointment-page-title"
          >
            Book Your <span className="text-gradient-gold">Appointment</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#A1A1AA] max-w-3xl mx-auto"
          >
            Schedule your visit and let us take care of your beauty needs
          </motion.p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-24 bg-[#050505]" data-testid="booking-form-section">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#121212] border border-[#27272A] rounded-lg p-8 md:p-12"
          >
            <form onSubmit={handleSubmit} data-testid="appointment-form">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2" htmlFor="name">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      data-testid="appointment-name-input"
                      className="w-full bg-transparent border-b border-white/20 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2" htmlFor="phone">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      data-testid="appointment-phone-input"
                      className="w-full bg-transparent border-b border-white/20 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="Enter your phone"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="mb-6">
                <label className="block text-white text-sm font-medium mb-2" htmlFor="email">
                  Email (Optional)
                </label>
                <div className="relative">
                  <EnvelopeSimple size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    data-testid="appointment-email-input"
                    className="w-full bg-transparent border-b border-white/20 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              {/* Service */}
              <div className="mb-6">
                <label className="block text-white text-sm font-medium mb-2" htmlFor="service">
                  Select Service *
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  data-testid="appointment-service-select"
                  className="w-full bg-[#0A0A0A] border border-white/20 text-white px-4 py-3 rounded focus:border-[#D4AF37] focus:outline-none transition-colors"
                  required
                >
                  <option value="">Choose a service</option>
                  {services.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Date */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2" htmlFor="date">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      data-testid="appointment-date-input"
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-[#0A0A0A] border border-white/20 text-white pl-10 pr-4 py-3 rounded focus:border-[#D4AF37] focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Time */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2" htmlFor="time">
                    Preferred Time *
                  </label>
                  <div className="relative">
                    <Clock size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
                    <select
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      data-testid="appointment-time-select"
                      className="w-full bg-[#0A0A0A] border border-white/20 text-white pl-10 pr-4 py-3 rounded focus:border-[#D4AF37] focus:outline-none transition-colors"
                      required
                    >
                      <option value="">Choose a time</option>
                      {timeSlots.map((slot, index) => (
                        <option key={index} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="mb-8">
                <label className="block text-white text-sm font-medium mb-2" htmlFor="message">
                  Additional Message (Optional)
                </label>
                <div className="relative">
                  <Note size={20} className="absolute left-3 top-3 text-[#A1A1AA]" />
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    data-testid="appointment-message-textarea"
                    rows="4"
                    className="w-full bg-transparent border border-white/20 text-white pl-10 pr-4 py-3 rounded focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                    placeholder="Any special requests or notes..."
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                data-testid="appointment-submit-btn"
                className="w-full px-8 py-4 bg-gradient-gold text-black font-medium rounded-full hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Booking...' : 'Book Appointment'}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Appointment;