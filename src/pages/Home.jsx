import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaArrowRight, FaCheckCircle, FaFileAlt, FaLaptopCode, FaFilePowerpoint, FaProjectDiagram } from 'react-icons/fa';
import Button from '../components/Button';
import './Home.css';

const Home = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/918580641139', '_blank');
  };

  const services = [
    { icon: <FaFileAlt />, title: 'Assignments', description: 'UG/PG level assignments' },
    { icon: <FaFileAlt />, title: 'Practical Files', description: 'Complete practical documentation' },
    { icon: <FaFilePowerpoint />, title: 'PPT Presentations', description: 'Professional slide decks' },
    { icon: <FaProjectDiagram />, title: 'Mini Projects', description: 'Complete project solutions' },
  ];

  const features = [
    'Expert academic guidance',
    'Timely delivery guaranteed',
    'Affordable pricing',
    'WhatsApp support',
    'Tricity focused service',
    'Reference materials included',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Professional Academic
              <span className="gradient-text"> Support Services</span>
            </motion.h1>
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Expert guidance for students in <strong>Chandigarh, Mohali & Panchkula</strong>
            </motion.p>
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Get professional help with assignments, practical files, presentations, and projects. 
              All services are for academic guidance and reference purposes only.
            </motion.p>
            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Link to="/submit-assignment">
                <Button size="large" className="hero-btn-primary">
                  Submit Assignment <FaArrowRight />
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="large"
                onClick={handleWhatsAppClick}
                className="hero-btn-secondary"
              >
                <FaWhatsapp /> WhatsApp Now
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="section-description">
              Comprehensive academic support for all your needs
            </p>
          </motion.div>

          <motion.div
            className="services-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="services-cta"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/services">
              <Button size="large">
                View All Services <FaArrowRight />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="features-content">
            <motion.div
              className="features-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">
                Why Choose <span className="gradient-text">Us?</span>
              </h2>
              <p className="section-description">
                We provide professional academic support with a focus on quality, 
                timeliness, and student success.
              </p>
              <ul className="features-list">
                {features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <FaCheckCircle className="feature-icon" />
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              className="features-visual"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="visual-card">
                <div className="visual-glow"></div>
                <LaptopCode className="visual-icon" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="cta-title">
              Ready to Get Started?
            </h2>
            <p className="cta-description">
              Submit your assignment requirements and get a quote via WhatsApp
            </p>
            <div className="cta-buttons">
              <Link to="/submit-assignment">
                <Button size="large" className="cta-btn">
                  Submit Assignment Now <FaArrowRight />
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="large"
                onClick={handleWhatsAppClick}
              >
                <FaWhatsapp /> Contact on WhatsApp
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="disclaimer-section">
        <div className="container">
          <motion.div
            className="disclaimer-box"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="disclaimer-title">Important Disclaimer</h3>
            <p className="disclaimer-text">
              All services provided are strictly for <strong>academic guidance and reference purposes only</strong>. 
              We do not encourage plagiarism or academic misconduct. Final responsibility for the work lies with the student. 
              Our materials are intended to serve as reference guides to help students understand concepts and complete their own work.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Simple LaptopCode component
const LaptopCode = () => (
  <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="40" width="160" height="100" rx="5" fill="url(#gradient1)" opacity="0.3"/>
    <rect x="30" y="50" width="140" height="80" rx="3" fill="url(#gradient2)"/>
    <rect x="10" y="140" width="180" height="10" rx="5" fill="url(#gradient1)"/>
    <defs>
      <linearGradient id="gradient1" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0066ff"/>
        <stop offset="1" stopColor="#00ccff"/>
      </linearGradient>
      <linearGradient id="gradient2" x1="0" y1="0" x2="140" y2="80" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0066ff" stopOpacity="0.5"/>
        <stop offset="1" stopColor="#00ccff" stopOpacity="0.3"/>
      </linearGradient>
    </defs>
  </svg>
);

export default Home;

