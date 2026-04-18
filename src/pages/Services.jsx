import { motion } from 'framer-motion';
import { FaFileAlt, FaLaptopCode, FaFilePowerpoint, FaProjectDiagram, FaGraduationCap, FaBook, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaFileAlt />,
      title: 'Assignments (UG/PG)',
      description: 'Professional assignment writing for undergraduate and postgraduate students. We cover all subjects and topics with detailed research and proper formatting.',
      features: [
        '5-7 pages standard',
        'Proper citations',
        'Plagiarism-free content',
        'On-time delivery',
      ],
      price: 'Starting from ₹299',
    },
    {
      icon: <FaFileAlt />,
      title: 'Practical Files',
      description: 'Complete practical file documentation with proper formatting, diagrams, and explanations. Perfect for lab work and practical submissions.',
      features: [
        'Complete documentation',
        'Diagrams & charts',
        'Proper formatting',
        'All experiments covered',
      ],
      price: 'Starting from ₹399',
    },
    {
      icon: <FaFilePowerpoint />,
      title: 'PPT Presentations',
      description: 'Professional PowerPoint presentations with engaging slides, proper design, and comprehensive content. Perfect for seminars and presentations.',
      features: [
        '10+ slides standard',
        'Professional design',
        'Engaging visuals',
        'Speaker notes included',
      ],
      price: 'Starting from ₹249',
    },
    {
      icon: <FaProjectDiagram />,
      title: 'Mini Projects',
      description: 'Complete mini project solutions with code, documentation, and reports. Ideal for semester projects and final year mini projects.',
      features: [
        'Complete solution',
        'Source code included',
        'Documentation',
        'Project report',
      ],
      price: 'Starting from ₹999',
    },
    {
      icon: <FaGraduationCap />,
      title: 'Research & Formatting Guidance',
      description: 'Expert guidance for research papers, thesis formatting, and academic writing. Learn proper research methodologies and citation styles.',
      features: [
        'Research methodology',
        'Citation guidance',
        'Formatting help',
        'Expert consultation',
      ],
      price: 'Custom pricing',
    },
    {
      icon: <FaBook />,
      title: 'Urgent Delivery',
      description: 'Need your work done quickly? We offer urgent delivery services with the same quality standards. Additional charges apply.',
      features: [
        '24-48 hour delivery',
        'Same quality standards',
        'Priority support',
        'WhatsApp updates',
      ],
      price: '+ ₹150',
    },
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="services">
      <section className="page-hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="page-subtitle">
              Comprehensive academic support for all your needs
            </p>
          </motion.div>
        </div>
      </section>

      <section className="services-section section">
        <div className="container">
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
                <div className="service-icon-wrapper">
                  <div className="service-icon">{service.icon}</div>
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <FaCheckCircle className="feature-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="service-price">{service.price}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="service-areas section">
        <div className="container">
          <motion.div
            className="areas-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              Service <span className="gradient-text">Areas</span>
            </h2>
            <p className="section-description">
              We proudly serve students in the Tricity area
            </p>
            <div className="areas-grid">
              <div className="area-card">
                <h4>Chandigarh</h4>
                <p>All colleges and universities</p>
              </div>
              <div className="area-card">
                <h4>Mohali</h4>
                <p>All colleges and universities</p>
              </div>
              <div className="area-card">
                <h4>Panchkula</h4>
                <p>All colleges and universities</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="cta-section section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-description">
              Submit your assignment requirements and get a quote via WhatsApp
            </p>
            <Link to="/submit-assignment">
              <Button size="large">
                Submit Assignment Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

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

export default Services;

