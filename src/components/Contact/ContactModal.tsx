import React, { useState } from 'react';
import { X, CheckCircle2, Phone, User, Mail, ShieldCheck } from 'lucide-react';
import { Apartment } from '../../data/projectData';
import './ContactModal.css';

export const ContactModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  selectedApartment?: Apartment | null;
}> = ({ isOpen, onClose, selectedApartment }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !agreed) return;

    setLoading(true);
    // Simulating local demonstration submission flow
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setEmail('');
    onClose();
  };

  return (
    <div className="contact-modal-overlay">
      <div className="contact-modal-backdrop" onClick={onClose} />
      
      <div className="contact-modal-container">
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        {!submitted ? (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <span className="form-badge">PRIVATE CONSULTATION</span>
              <h3 className="form-title">
                {selectedApartment ? `INQUIRE ABOUT ${selectedApartment.id}` : 'REQUEST A PRIVATE CALL'}
              </h3>
              <p className="form-subtitle">
                {selectedApartment
                  ? `${selectedApartment.building} • ${selectedApartment.area} m² • ${selectedApartment.price}`
                  : 'Our private client advisors will contact you with confidential pricing, floor plans, and presentation materials.'}
              </p>
            </div>

            <div className="form-inputs">
              <div className="input-group">
                <User size={16} className="input-icon" />
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="input-group">
                <Phone size={16} className="input-icon" />
                <input
                  type="tel"
                  placeholder="+7 (___) ___-__-__ *"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="input-group">
                <Mail size={16} className="input-icon" />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                />
                <span>I agree to the processing of personal data for the purpose of receiving demonstration sales information.</span>
              </label>
            </div>

            <button type="submit" className="btn-luxury submit-btn" disabled={loading}>
              {loading ? 'PROCESSING...' : 'SEND DEMONSTRATION REQUEST'}
            </button>

            <div className="form-disclaimer">
              <ShieldCheck size={14} color="#CF8F7D" />
              <span>Independent educational demonstration. No live marketing data sent.</span>
            </div>
          </form>
        ) : (
          <div className="modal-success-state">
            <CheckCircle2 size={54} color="#8ed081" className="success-icon" />
            <h3 className="success-title">REQUEST RECORDED</h3>
            <p className="success-desc">
              Thank you, {name}. Your demonstration inquiry has been processed successfully. In a production environment, our dedicated ERA client advisor would contact you shortly.
            </p>
            <button className="btn-luxury" onClick={handleReset}>
              RETURN TO SHOWCASE
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
