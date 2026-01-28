import { WhatsappLogo } from '@phosphor-icons/react';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  const whatsappNumber = '123456789';
  const message = 'Hello! I would like to know more about your services.';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-floating-button"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#1fb855] transition-colors duration-300"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <WhatsappLogo size={32} weight="fill" />
    </motion.a>
  );
};

export default WhatsAppButton;