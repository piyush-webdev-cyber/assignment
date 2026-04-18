import { motion } from "framer-motion";
import { FaCheckCircle, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import "./Pricing.css";

const Pricing = () => {
  const pricingPlans = [
    {
      name: "Assignment",
      description: "5-7 pages standard",
      price: "₹299",
      period: "Starting Price",
      features: [
        "Professional writing",
        "Proper formatting",
        "Citations included",
        "On-time delivery",
        "WhatsApp support",
      ],
      popular: false,
    },
    {
      name: "Practical File",
      description: "Complete documentation",
      price: "₹399",
      period: "Starting Price",
      features: [
        "All experiments",
        "Diagrams & charts",
        "Proper formatting",
        "Complete documentation",
        "WhatsApp support",
      ],
      popular: true,
    },
    {
      name: "PPT Presentation",
      description: "10 slides standard",
      price: "₹249",
      period: "Starting Price",
      features: [
        "Professional design",
        "Engaging visuals",
        "Speaker notes",
        "10+ slides",
        "WhatsApp support",
      ],
      popular: false,
    },
    {
      name: "Mini Project",
      description: "Complete solution",
      price: "₹999",
      period: "Starting Price",
      features: [
        "Source code",
        "Documentation",
        "Project report",
        "Complete solution",
        "WhatsApp support",
      ],
      popular: false,
    },
  ];

  const additionalServices = [
    {
      service: "Urgent Delivery",
      price: "+ ₹150",
      description: "24-48 hour delivery available",
    },
    {
      service: "Extra Pages",
      price: "Custom",
      description: "Additional pages beyond standard",
    },
    {
      service: "Research Guidance",
      price: "Custom",
      description: "Expert consultation and guidance",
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
    <div className="pricing">
      <section className="page-hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              Our <span className="gradient-text">Pricing</span>
            </h1>
            <p className="page-subtitle">
              Transparent and affordable pricing for all academic support
              services
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pricing-section section">
        <div className="container">
          <motion.div
            className="pricing-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                className={`pricing-card ${plan.popular ? "popular" : ""}`}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {plan.popular && (
                  <div className="popular-badge">Most Popular</div>
                )}
                <div className="pricing-header">
                  <h3 className="plan-name">{plan.name}</h3>
                  <p className="plan-description">{plan.description}</p>
                </div>
                <div className="pricing-amount">
                  <span className="price">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                </div>
                <ul className="pricing-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <FaCheckCircle className="feature-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/submit-assignment">
                  <Button
                    variant={plan.popular ? "primary" : "outline"}
                    size="large"
                    className="pricing-btn"
                  >
                    Get Started
                  </Button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="additional-services section">
        <div className="container">
          <motion.div
            className="additional-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              Additional <span className="gradient-text">Services</span>
            </h2>
            <div className="additional-grid">
              {additionalServices.map((service, index) => (
                <div key={index} className="additional-card">
                  <h4 className="additional-name">{service.service}</h4>
                  <div className="additional-price">{service.price}</div>
                  <p className="additional-description">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pricing-info section">
        <div className="container">
          <motion.div
            className="info-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              Pricing <span className="gradient-text">Information</span>
            </h2>
            <div className="info-grid">
              <div className="info-item">
                <h4>Custom Pricing</h4>
                <p>
                  Prices may vary based on complexity, deadline, and specific
                  requirements. Contact us via WhatsApp for a customized quote.
                </p>
              </div>
              <div className="info-item">
                <h4>Payment Methods</h4>
                <p>
                  We accept both offline and online payments. Payment details
                  will be shared via WhatsApp after quote confirmation.
                </p>
              </div>
              <div className="info-item">
                <h4>Refund Policy</h4>
                <p>
                  Refunds are handled on a case-by-case basis. Please contact us
                  via WhatsApp for any concerns regarding your order.
                </p>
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
              Submit your assignment requirements and get a customized quote via
              WhatsApp
            </p>
            <Link to="/submit-assignment">
              <Button size="large">Submit Assignment Now</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
