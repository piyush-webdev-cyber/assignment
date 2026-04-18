import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/918580641139', '_blank');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="footer-title">
              Academic<span className="gradient-text">Support</span>
            </h3>
            <p className="footer-description">
              Professional academic support services for students in Chandigarh, Mohali, and Panchkula. 
              We provide guidance and reference materials for academic excellence.
            </p>
            <div className="footer-disclaimer">
              <p>
                <strong>Disclaimer:</strong> All services are strictly for academic guidance and reference purposes only. 
                We do not encourage plagiarism or academic misconduct.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/submit-assignment">Submit Assignment</Link></li>
              <li><Link to="/handwritten-generator">Handwritten Generator</Link></li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="footer-heading">Legal</h4>
            <ul className="footer-links">
              <li><Link to="/terms-and-conditions">Terms & Conditions</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>Chandigarh - Mohali - Panchkula</span>
              </li>
              <li>
                <FaWhatsapp className="contact-icon" />
                <a href="https://wa.me/917526850997" target="_blank" rel="noopener noreferrer">
                  +91 75268 50997
                </a>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <a href="mailto:support@academicsupport.com">support@academicsupport.com</a>
              </li>
            </ul>
            <motion.button
              className="footer-whatsapp-btn"
              onClick={handleWhatsAppClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaWhatsapp /> Contact on WhatsApp
            </motion.button>
          </motion.div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Academic Support. All rights reserved.</p>
          <p className="footer-note">
            Service Area: Chandigarh, Mohali, Panchkula (Tricity)
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

