import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';
import { SignOut, CalendarCheck, Image as ImageIcon, Certificate as CertificateIcon, EnvelopeOpen, Trash, Plus, X } from '@phosphor-icons/react';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    verifyAuth();
  }, []);

  useEffect(() => {
    if (activeTab) {
      fetchData();
    }
  }, [activeTab]);

  const verifyAuth = async () => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    try {
      await axios.get(`${API}/admin/verify`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsLoading(false);
    } catch (error) {
      localStorage.removeItem('admin_token');
      navigate('/admin/login');
    }
  };

  const fetchData = async () => {
    const token = localStorage.getItem('admin_token');
    try {
      if (activeTab === 'appointments') {
        const response = await axios.get(`${API}/appointments`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAppointments(response.data);
      } else if (activeTab === 'gallery') {
        const response = await axios.get(`${API}/gallery`);
        setGalleryImages(response.data);
      } else if (activeTab === 'certificates') {
        const response = await axios.get(`${API}/certificates`);
        setCertificates(response.data);
      } else if (activeTab === 'messages') {
        const response = await axios.get(`${API}/contact`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setContactMessages(response.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to fetch data');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
    toast.success('Logged out successfully');
  };

  const updateAppointmentStatus = async (id, status) => {
    const token = localStorage.getItem('admin_token');
    try {
      await axios.patch(`${API}/appointments/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Appointment status updated');
      fetchData();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const deleteItem = async (type, id) => {
    const token = localStorage.getItem('admin_token');
    try {
      if (type === 'appointment') {
        await axios.delete(`${API}/appointments/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else if (type === 'gallery') {
        await axios.delete(`${API}/gallery/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else if (type === 'certificate') {
        await axios.delete(`${API}/certificates/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      toast.success('Deleted successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const handleAddItem = async () => {
    const token = localStorage.getItem('admin_token');
    try {
      if (activeTab === 'gallery') {
        await axios.post(`${API}/gallery`, newItem, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else if (activeTab === 'certificates') {
        await axios.post(`${API}/certificates`, newItem, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      toast.success('Added successfully');
      setShowAddModal(false);
      setNewItem({});
      fetchData();
    } catch (error) {
      toast.error('Failed to add item');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Header */}
      <div className="bg-[#121212] border-b border-[#27272A] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold text-white" data-testid="admin-dashboard-title">
            Admin <span className="text-gradient-gold">Dashboard</span>
          </h1>
          <button
            onClick={handleLogout}
            data-testid="admin-logout-btn"
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <SignOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => setActiveTab('appointments')}
            data-testid="tab-appointments"
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'appointments' ? 'bg-gradient-gold text-black' : 'bg-[#121212] text-white hover:bg-[#1a1a1a]'
            }`}
          >
            <CalendarCheck size={20} />
            <span>Appointments</span>
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            data-testid="tab-gallery"
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'gallery' ? 'bg-gradient-gold text-black' : 'bg-[#121212] text-white hover:bg-[#1a1a1a]'
            }`}
          >
            <ImageIcon size={20} />
            <span>Gallery</span>
          </button>
          <button
            onClick={() => setActiveTab('certificates')}
            data-testid="tab-certificates"
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'certificates' ? 'bg-gradient-gold text-black' : 'bg-[#121212] text-white hover:bg-[#1a1a1a]'
            }`}
          >
            <CertificateIcon size={20} />
            <span>Certificates</span>
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            data-testid="tab-messages"
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'messages' ? 'bg-gradient-gold text-black' : 'bg-[#121212] text-white hover:bg-[#1a1a1a]'
            }`}
          >
            <EnvelopeOpen size={20} />
            <span>Messages</span>
          </button>
        </div>

        {/* Content */}
        {activeTab === 'appointments' && (
          <div className="bg-[#121212] border border-[#27272A] rounded-lg overflow-hidden" data-testid="appointments-table">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#0A0A0A] border-b border-[#27272A]">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white">Phone</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white">Service</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white">Date & Time</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#27272A]">
                  {appointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-[#1a1a1a]">
                      <td className="px-6 py-4 text-sm text-white">{appt.name}</td>
                      <td className="px-6 py-4 text-sm text-[#A1A1AA]">{appt.phone}</td>
                      <td className="px-6 py-4 text-sm text-[#A1A1AA]">{appt.service}</td>
                      <td className="px-6 py-4 text-sm text-[#A1A1AA]">{appt.date} {appt.time}</td>
                      <td className="px-6 py-4">
                        <select
                          value={appt.status}
                          onChange={(e) => updateAppointmentStatus(appt.id, e.target.value)}
                          data-testid={`appointment-status-${appt.id}`}
                          className="bg-[#0A0A0A] border border-[#27272A] text-white text-sm px-3 py-1 rounded"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => deleteItem('appointment', appt.id)}
                          data-testid={`delete-appointment-${appt.id}`}
                          className="text-red-500 hover:text-red-400"
                        >
                          <Trash size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div>
            <button
              onClick={() => setShowAddModal(true)}
              data-testid="add-gallery-btn"
              className="mb-6 flex items-center space-x-2 px-6 py-3 bg-gradient-gold text-black font-medium rounded-lg hover:scale-105 transition-transform"
            >
              <Plus size={20} />
              <span>Add Image</span>
            </button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-testid="gallery-grid">
              {galleryImages.map((img) => (
                <div key={img.id} className="bg-[#121212] border border-[#27272A] rounded-lg overflow-hidden">
                  <img src={img.image_url} alt={img.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-white font-medium mb-1">{img.title}</h3>
                    <p className="text-[#A1A1AA] text-sm mb-4">Category: {img.category}</p>
                    <button
                      onClick={() => deleteItem('gallery', img.id)}
                      data-testid={`delete-gallery-${img.id}`}
                      className="text-red-500 hover:text-red-400 flex items-center space-x-2"
                    >
                      <Trash size={18} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'certificates' && (
          <div>
            <button
              onClick={() => setShowAddModal(true)}
              data-testid="add-certificate-btn"
              className="mb-6 flex items-center space-x-2 px-6 py-3 bg-gradient-gold text-black font-medium rounded-lg hover:scale-105 transition-transform"
            >
              <Plus size={20} />
              <span>Add Certificate</span>
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="certificates-grid">
              {certificates.map((cert) => (
                <div key={cert.id} className="bg-[#121212] border border-[#27272A] rounded-lg overflow-hidden">
                  <img src={cert.image_url} alt={cert.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-white font-medium mb-1">{cert.title}</h3>
                    <p className="text-[#A1A1AA] text-sm mb-4">{cert.description}</p>
                    <button
                      onClick={() => deleteItem('certificate', cert.id)}
                      data-testid={`delete-certificate-${cert.id}`}
                      className="text-red-500 hover:text-red-400 flex items-center space-x-2"
                    >
                      <Trash size={18} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="bg-[#121212] border border-[#27272A] rounded-lg divide-y divide-[#27272A]" data-testid="messages-list">
            {contactMessages.map((msg) => (
              <div key={msg.id} className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-white font-medium">{msg.name}</h3>
                  <span className="text-[#A1A1AA] text-sm">
                    {new Date(msg.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-[#A1A1AA] text-sm mb-2">Phone: {msg.phone}</p>
                {msg.email && <p className="text-[#A1A1AA] text-sm mb-2">Email: {msg.email}</p>}
                <p className="text-white text-sm">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-6" data-testid="add-modal">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#121212] border border-[#27272A] rounded-lg p-8 max-w-md w-full"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-heading font-bold text-white">
                Add {activeTab === 'gallery' ? 'Image' : 'Certificate'}
              </h2>
              <button onClick={() => setShowAddModal(false)} data-testid="close-modal-btn">
                <X size={24} className="text-white" />
              </button>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={newItem.title || ''}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                data-testid="modal-title-input"
                className="w-full bg-transparent border-b border-white/20 text-white px-4 py-3 focus:border-[#D4AF37] focus:outline-none"
              />
              {activeTab === 'certificates' && (
                <input
                  type="text"
                  placeholder="Description"
                  value={newItem.description || ''}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  data-testid="modal-description-input"
                  className="w-full bg-transparent border-b border-white/20 text-white px-4 py-3 focus:border-[#D4AF37] focus:outline-none"
                />
              )}
              {activeTab === 'gallery' && (
                <select
                  value={newItem.category || ''}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  data-testid="modal-category-select"
                  className="w-full bg-[#0A0A0A] border border-white/20 text-white px-4 py-3 rounded focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="">Select Category</option>
                  <option value="salon">Salon</option>
                  <option value="academy">Academy</option>
                </select>
              )}
              <input
                type="text"
                placeholder="Image URL"
                value={newItem.image_url || ''}
                onChange={(e) => setNewItem({ ...newItem, image_url: e.target.value })}
                data-testid="modal-image-url-input"
                className="w-full bg-transparent border-b border-white/20 text-white px-4 py-3 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <button
              onClick={handleAddItem}
              data-testid="modal-submit-btn"
              className="w-full mt-6 px-8 py-4 bg-gradient-gold text-black font-medium rounded-full hover:scale-105 transition-transform"
            >
              Add
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;