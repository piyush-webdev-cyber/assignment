import { motion } from 'framer-motion';
import { FaFileUpload, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: <FaFileUpload />,
      title: 'Submit Assignment Details',
      description: 'Fill out our form with your assignment requirements, including course details, subject, topic, pages/word count, and deadline. You can also upload any reference files.',
    },
    {
      number: '02',
      icon: <FaWhatsapp />,
      title: 'Get Confirmation & Pricing',
      description: 'We will review your requirements and send you a detailed quote via WhatsApp. Confirm your order and proceed with payment (offline or online).',
    },
    {
      number: '03',
      icon: <FaCheckCircle />,
      title: 'Receive Your Work',
      description: 'Once payment is confirmed, we will deliver your completed work within the agreed deadline. All materials are for academic guidance and reference purposes only.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="how-it-works">
      <section className="page-hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              How It <span className="gradient-text">Works</span>
            </h1>
            <p className="page-subtitle">
              Simple three-step process to get your academic support
            </p>
          </motion.div>
        </div>
      </section>

      <section className="steps-section section">
        <div className="container">
          <motion.div
            className="steps-container"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="step-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="step-number">{step.number}</div>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="step-connector">
                    <div className="connector-line"></div>
                    <div className="connector-arrow">↓</div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="process-details section">
        <div className="container">
          <motion.div
            className="details-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              Detailed <span className="gradient-text">Process</span>
            </h2>
            <div className="details-grid">
              <div className="detail-item">
                <div className="detail-number">1</div>
                <div className="detail-content">
                  <h4>Submission</h4>
                  <p>
                    Visit our "Submit Assignment" page and provide all necessary details including 
                    your name, WhatsApp number, course information, subject, topic, page/word count, 
                    deadline, and any reference files.
                  </p>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-number">2</div>
                <div className="detail-content">
                  <h4>Review & Quote</h4>
                  <p>
                    Our team reviews your requirements and prepares a customized quote. 
                    You'll receive pricing confirmation via WhatsApp within 24 hours.
                  </p>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-number">3</div>
                <div className="detail-content">
                  <h4>Payment</h4>
                  <p>
                    Choose your preferred payment method (offline or online). 
                    Once payment is confirmed, we begin working on your assignment.
                  </p>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-number">4</div>
                <div className="detail-content">
                  <h4>Delivery</h4>
                  <p>
                    Receive your completed work via WhatsApp or email before the deadline. 
                    All materials are provided for academic guidance and reference purposes only.
                  </p>
                </div>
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
              Submit your assignment requirements now and get a quote within 24 hours
            </p>
            <Link to="/submit-assignment">
              <Button size="large">
                Submit Assignment Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;

