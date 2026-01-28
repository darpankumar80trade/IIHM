import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Lightbox from 'react-image-lightbox';
import 'react-image-lightbox/style.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('salon');
  const [images, setImages] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    fetchImages();
  }, [activeTab]);

  const fetchImages = async () => {
    try {
      const response = await axios.get(`${API}/gallery?category=${activeTab}`);
      setImages(response.data);
    } catch (error) {
      console.error('Error fetching images:', error);
    }
  };

  // Placeholder images if database is empty
  const placeholderImages = {
    salon: [
      {
        id: '1',
        title: 'Bridal Makeup',
        image_url: 'https://images.unsplash.com/photo-1617113370852-2371f361f9fa?crop=entropy&cs=srgb&fm=jpg&q=85'
      },
      {
        id: '2',
        title: 'Hair Styling',
        image_url: 'https://images.unsplash.com/photo-1589497283482-523bf50168b5?crop=entropy&cs=srgb&fm=jpg&q=85'
      },
      {
        id: '3',
        title: 'Party Makeup',
        image_url: 'https://images.pexels.com/photos/29827582/pexels-photo-29827582.jpeg'
      },
      {
        id: '4',
        title: 'Hair Color',
        image_url: 'https://images.unsplash.com/photo-1654403868650-b67027f3627f?crop=entropy&cs=srgb&fm=jpg&q=85'
      },
      {
        id: '5',
        title: 'Makeup Service',
        image_url: 'https://images.unsplash.com/photo-1512053566926-1985a171b354?crop=entropy&cs=srgb&fm=jpg&q=85'
      },
      {
        id: '6',
        title: 'Styling',
        image_url: 'https://images.unsplash.com/photo-1762745103094-6760fab8eb50?crop=entropy&cs=srgb&fm=jpg&q=85'
      }
    ],
    academy: [
      {
        id: '7',
        title: 'Training Session',
        image_url: 'https://images.pexels.com/photos/6346833/pexels-photo-6346833.jpeg'
      },
      {
        id: '8',
        title: 'Practical Class',
        image_url: 'https://images.pexels.com/photos/8199166/pexels-photo-8199166.jpeg'
      },
      {
        id: '9',
        title: 'Student Work',
        image_url: 'https://images.unsplash.com/photo-1728488447889-13f95adcf5a0?crop=entropy&cs=srgb&fm=jpg&q=85'
      },
      {
        id: '10',
        title: 'Workshop',
        image_url: 'https://images.unsplash.com/photo-1694485190402-3ed8f6e85350?crop=entropy&cs=srgb&fm=jpg&q=85'
      }
    ]
  };

  const displayImages = images.length > 0 ? images : placeholderImages[activeTab];
  const imageUrls = displayImages.map(img => img.image_url);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden" data-testid="gallery-hero-section">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1617113370852-2371f361f9fa?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Gallery"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white"
            data-testid="gallery-page-title"
          >
            Our <span className="text-gradient-gold">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#A1A1AA] max-w-3xl mx-auto"
          >
            Explore our portfolio of beautiful transformations
          </motion.p>
        </div>
      </section>

      {/* Gallery Tabs & Grid */}
      <section className="py-24 bg-[#050505]" data-testid="gallery-content-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          {/* Tabs */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-[#121212] border border-[#27272A] rounded-full p-2">
              <button
                onClick={() => setActiveTab('salon')}
                data-testid="gallery-tab-salon"
                className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === 'salon'
                    ? 'bg-gradient-gold text-black'
                    : 'text-white hover:text-[#D4AF37]'
                }`}
              >
                Salon Work
              </button>
              <button
                onClick={() => setActiveTab('academy')}
                data-testid="gallery-tab-academy"
                className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === 'academy'
                    ? 'bg-gradient-gold text-black'
                    : 'text-white hover:text-[#D4AF37]'
                }`}
              >
                Academy Students
              </button>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group cursor-pointer overflow-hidden rounded-lg"
                onClick={() => {
                  setPhotoIndex(index);
                  setIsOpen(true);
                }}
                data-testid={`gallery-image-${index}`}
              >
                <img
                  src={image.image_url}
                  alt={image.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-medium p-4">{image.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {isOpen && (
        <Lightbox
          mainSrc={imageUrls[photoIndex]}
          nextSrc={imageUrls[(photoIndex + 1) % imageUrls.length]}
          prevSrc={imageUrls[(photoIndex + imageUrls.length - 1) % imageUrls.length]}
          onCloseRequest={() => setIsOpen(false)}
          onMovePrevRequest={() =>
            setPhotoIndex((photoIndex + imageUrls.length - 1) % imageUrls.length)
          }
          onMoveNextRequest={() =>
            setPhotoIndex((photoIndex + 1) % imageUrls.length)
          }
        />
      )}
    </div>
  );
};

export default Gallery;