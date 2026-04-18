import { motion } from 'framer-motion';
import './TermsAndConditions.css';

const TermsAndConditions = () => {
  return (
    <div className="terms-and-conditions">
      <section className="page-hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              Terms & <span className="gradient-text">Conditions</span>
            </h1>
            <p className="page-subtitle">
              Please read these terms carefully before using our services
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
              <h2>1. Service Description</h2>
              <p>
                Academic Support provides academic guidance and reference materials for students. 
                Our services include assignment writing assistance, practical file documentation, 
                PPT presentations, mini projects, and research guidance.
              </p>
            </div>

            <div className="content-block">
              <h2>2. Academic Integrity Disclaimer</h2>
              <div className="disclaimer-box">
                <p>
                  <strong>IMPORTANT:</strong> All services provided by Academic Support are strictly 
                  for <strong>academic guidance and reference purposes only</strong>. We do not encourage, 
                  support, or condone plagiarism or any form of academic misconduct.
                </p>
                <p>
                  Students are responsible for ensuring that any work submitted to their educational 
                  institutions complies with their institution's academic integrity policies. Final 
                  responsibility for the work lies entirely with the student.
                </p>
                <p>
                  Our materials are intended to serve as reference guides to help students understand 
                  concepts, learn proper formatting, and complete their own work. Students must use 
                  these materials responsibly and ethically.
                </p>
              </div>
            </div>

            <div className="content-block">
              <h2>3. Service Area</h2>
              <p>
                Our services are currently focused on the Tricity area: Chandigarh, Mohali, and Panchkula. 
                We primarily serve students from colleges and universities in these regions.
              </p>
            </div>

            <div className="content-block">
              <h2>4. Pricing and Payment</h2>
              <ul>
                <li>All prices are quoted in Indian Rupees (INR)</li>
                <li>Pricing may vary based on complexity, deadline, and specific requirements</li>
                <li>Final pricing will be confirmed via WhatsApp after reviewing your requirements</li>
                <li>We accept both offline and online payment methods</li>
                <li>Payment must be completed before work begins, unless otherwise agreed</li>
                <li>Urgent delivery requests may incur additional charges</li>
              </ul>
            </div>

            <div className="content-block">
              <h2>5. Order Process</h2>
              <ol>
                <li>Submit your assignment requirements through our form or WhatsApp</li>
                <li>We will review your requirements and provide a quote within 24 hours</li>
                <li>Upon confirmation and payment, we will begin working on your order</li>
                <li>Completed work will be delivered via WhatsApp or email before the deadline</li>
              </ol>
            </div>

            <div className="content-block">
              <h2>6. Delivery and Deadlines</h2>
              <ul>
                <li>We strive to deliver all work before the specified deadline</li>
                <li>Standard delivery times vary based on the type and complexity of work</li>
                <li>Urgent orders (24-48 hours) are available with additional charges</li>
                <li>Delivery will be made via WhatsApp or email as agreed</li>
                <li>Any delays will be communicated promptly</li>
              </ul>
            </div>

            <div className="content-block">
              <h2>7. Revisions and Modifications</h2>
              <ul>
                <li>Minor revisions may be requested within 48 hours of delivery</li>
                <li>Revisions must be within the scope of the original requirements</li>
                <li>Major changes or new requirements may incur additional charges</li>
                <li>Revision requests should be made via WhatsApp</li>
              </ul>
            </div>

            <div className="content-block">
              <h2>8. Refund Policy</h2>
              <ul>
                <li>Refunds are considered on a case-by-case basis</li>
                <li>No refunds will be provided for completed and delivered work</li>
                <li>Partial refunds may be considered if work is not started</li>
                <li>Refund requests must be made within 24 hours of order confirmation</li>
                <li>Contact us via WhatsApp to discuss any refund concerns</li>
              </ul>
            </div>

            <div className="content-block">
              <h2>9. Intellectual Property</h2>
              <p>
                All materials provided are for the student's personal academic use only. Students may 
                not redistribute, resell, or claim ownership of the materials provided. The intellectual 
                property rights remain with Academic Support.
              </p>
            </div>

            <div className="content-block">
              <h2>10. Limitation of Liability</h2>
              <p>
                Academic Support shall not be liable for any direct, indirect, incidental, or consequential 
                damages arising from the use of our services. We are not responsible for any academic 
                consequences resulting from the misuse of our materials.
              </p>
            </div>

            <div className="content-block">
              <h2>11. Privacy and Confidentiality</h2>
              <p>
                We respect your privacy and maintain confidentiality of all information shared with us. 
                Your personal information and assignment details will not be shared with third parties. 
                Please refer to our Privacy Policy for more details.
              </p>
            </div>

            <div className="content-block">
              <h2>12. Communication</h2>
              <p>
                All communication will be conducted via WhatsApp or email. We aim to respond to all 
                inquiries within 24 hours during business days.
              </p>
            </div>

            <div className="content-block">
              <h2>13. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms and conditions at any time. Changes will be 
                effective immediately upon posting on this website. Continued use of our services 
                constitutes acceptance of the modified terms.
              </p>
            </div>

            <div className="content-block">
              <h2>14. Contact Information</h2>
              <p>
                For any questions or concerns regarding these terms and conditions, please contact us via:
              </p>
              <ul>
                <li>WhatsApp: +91 75268 50997</li>
                <li>Email: support@academicsupport.com</li>
                <li>Service Area: Chandigarh, Mohali, Panchkula</li>
              </ul>
            </div>

            <div className="content-block">
              <h2>15. Governing Law</h2>
              <p>
                These terms and conditions are governed by the laws of India. Any disputes will be 
                subject to the jurisdiction of the courts in Chandigarh.
              </p>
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

export default TermsAndConditions;

