import { Link } from 'react-router-dom';
import { Phone, EnvelopeSimple, MapPin, FacebookLogo, InstagramLogo, YoutubeLogo } from '@phosphor-icons/react';

const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#27272A] pt-16 pb-8" data-testid="main-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4">
              <span className="text-white">IIHM BY</span>
              <span className="text-gradient-gold ml-2">MANAN</span>
            </h3>
            <p className="text-[#A1A1AA] text-sm mb-4">
              Premium unisex salon and professional makeup & hair academy.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors" data-testid="social-facebook">
                <FacebookLogo size={24} />
              </a>
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors" data-testid="social-instagram">
                <InstagramLogo size={24} />
              </a>
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors" data-testid="social-youtube">
                <YoutubeLogo size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-[#A1A1AA] hover:text-[#D4AF37] text-sm transition-colors" data-testid="footer-link-home">Home</Link></li>
              <li><Link to="/about" className="text-[#A1A1AA] hover:text-[#D4AF37] text-sm transition-colors" data-testid="footer-link-about">About Us</Link></li>
              <li><Link to="/services" className="text-[#A1A1AA] hover:text-[#D4AF37] text-sm transition-colors" data-testid="footer-link-services">Services</Link></li>
              <li><Link to="/academy" className="text-[#A1A1AA] hover:text-[#D4AF37] text-sm transition-colors" data-testid="footer-link-academy">Academy</Link></li>
              <li><Link to="/gallery" className="text-[#A1A1AA] hover:text-[#D4AF37] text-sm transition-colors" data-testid="footer-link-gallery">Gallery</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4 text-white">Our Services</h4>
            <ul className="space-y-2">
              <li className="text-[#A1A1AA] text-sm">Hair Styling</li>
              <li className="text-[#A1A1AA] text-sm">Makeup Services</li>
              <li className="text-[#A1A1AA] text-sm">Facial Treatments</li>
              <li className="text-[#A1A1AA] text-sm">Bridal Packages</li>
              <li className="text-[#A1A1AA] text-sm">Professional Training</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Phone size={18} className="text-[#D4AF37] mt-1" />
                <span className="text-[#A1A1AA] text-sm">+91 123456789</span>
              </li>
              <li className="flex items-start space-x-2">
                <EnvelopeSimple size={18} className="text-[#D4AF37] mt-1" />
                <span className="text-[#A1A1AA] text-sm">info@iihmbymanan.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-[#D4AF37] mt-1" />
                <span className="text-[#A1A1AA] text-sm">Your Salon Address Here</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#27272A] pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#A1A1AA] text-sm mb-4 md:mb-0">
            © 2025 IIHM BY MANAN. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a
              href="https://share.google/XTibmRrYOv6hYbE10"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A1A1AA] hover:text-[#D4AF37] text-sm transition-colors"
              data-testid="google-review-link"
            >
              Google Reviews
            </a>
            <Link to="/admin/login" className="text-[#A1A1AA] hover:text-[#D4AF37] text-sm transition-colors" data-testid="admin-login-link">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;