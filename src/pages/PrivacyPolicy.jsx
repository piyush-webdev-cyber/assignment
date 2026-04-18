import { motion } from 'framer-motion';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy">
      <section className="page-hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="page-subtitle">
              How we collect, use, and protect your personal information
            </p>
          </motion.div>
        </div>
      </section>

      <section className="content-section section">
        <div className="container">
          <motion.div
            className="content-wrapper"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="content-block">
              <h2>1. Introduction</h2>
              <p>
                Academic Support ("we," "our," or "us") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                information when you use our website and services.
              </p>
            </div>

            <div className="content-block">
              <h2>2. Information We Collect</h2>
              <h3>2.1 Personal Information</h3>
              <p>We may collect the following personal information:</p>
              <ul>
                <li>Name</li>
                <li>WhatsApp number</li>
                <li>Email address (if provided)</li>
                <li>Course/Class information</li>
                <li>Assignment details and requirements</li>
                <li>Payment information (processed securely through third-party payment processors)</li>
              </ul>

              <h3>2.2 Automatically Collected Information</h3>
              <p>When you visit our website, we may automatically collect:</p>
              <ul>
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Device information</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring website addresses</li>
              </ul>
            </div>

            <div className="content-block">
              <h2>3. How We Use Your Information</h2>
              <p>We use the collected information for the following purposes:</p>
              <ul>
                <li>To provide and deliver our academic support services</li>
                <li>To communicate with you via WhatsApp or email regarding your orders</li>
                <li>To process payments and send payment confirmations</li>
                <li>To send quotes and pricing information</li>
                <li>To deliver completed work and materials</li>
                <li>To respond to your inquiries and provide customer support</li>
                <li>To improve our website and services</li>
                <li>To comply with legal obligations</li>
              </ul>
            </div>

            <div className="content-block">
              <h2>4. Information Sharing and Disclosure</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
              <ul>
                <li>
                  <strong>Service Providers:</strong> We may share information with trusted third-party 
                  service providers who assist us in operating our website and conducting our business 
                  (e.g., payment processors, email service providers).
                </li>
                <li>
                  <strong>Legal Requirements:</strong> We may disclose your information if required by law 
                  or in response to valid requests by public authorities.
                </li>
                <li>
                  <strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of 
                  assets, your information may be transferred.
                </li>
              </ul>
            </div>

            <div className="content-block">
              <h2>5. Data Security</h2>
              <p>
                We implement appropriate technical and organizational security measures to protect your 
                personal information against unauthorized access, alteration, disclosure, or destruction. 
                However, no method of transmission over the internet or electronic storage is 100% secure, 
                and we cannot guarantee absolute security.
              </p>
            </div>

            <div className="content-block">
              <h2>6. Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes 
                outlined in this Privacy Policy, unless a longer retention period is required or 
                permitted by law. When we no longer need your information, we will securely delete or 
                anonymize it.
              </p>
            </div>

            <div className="content-block">
              <h2>7. Your Rights</h2>
              <p>You have the following rights regarding your personal information:</p>
              <ul>
                <li>
                  <strong>Access:</strong> You can request access to the personal information we hold about you.
                </li>
                <li>
                  <strong>Correction:</strong> You can request correction of inaccurate or incomplete information.
                </li>
                <li>
                  <strong>Deletion:</strong> You can request deletion of your personal information, subject to 
                  legal and contractual obligations.
                </li>
                <li>
                  <strong>Objection:</strong> You can object to the processing of your personal information 
                  in certain circumstances.
                </li>
              </ul>
              <p>
                To exercise these rights, please contact us via WhatsApp or email using the contact 
                information provided below.
              </p>
            </div>

            <div className="content-block">
              <h2>8. Cookies and Tracking Technologies</h2>
              <p>
                Our website may use cookies and similar tracking technologies to enhance your experience. 
                You can set your browser to refuse cookies, but this may limit some functionality of the website.
              </p>
            </div>

            <div className="content-block">
              <h2>9. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites (e.g., WhatsApp, payment gateways). 
                We are not responsible for the privacy practices of these external sites. We encourage you 
                to review their privacy policies.
              </p>
            </div>

            <div className="content-block">
              <h2>10. Children's Privacy</h2>
              <p>
                Our services are intended for students who are at least 18 years old or have parental 
                consent. We do not knowingly collect personal information from children under 18 without 
                parental consent.
              </p>
            </div>

            <div className="content-block">
              <h2>11. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new Privacy Policy on this page and updating the "Last Updated" date. 
                You are advised to review this Privacy Policy periodically.
              </p>
            </div>

            <div className="content-block">
              <h2>12. Contact Us</h2>
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or our 
                data practices, please contact us:
              </p>
              <ul>
                <li>WhatsApp: 75268 50997</li>
                <li>Email: support@academicsupport.com</li>
                <li>Service Area: Chandigarh, Mohali, Panchkula</li>
              </ul>
            </div>

            <div className="last-updated">
              <p>Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;

