import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaUpload, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import Button from '../components/Button';
import './SubmitAssignment.css';

const SubmitAssignment = () => {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    course: '',
    subject: '',
    topic: '',
    pages: '',
    deadline: '',
    message: '',
  });

  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) { // 10MB limit
        setErrors(prev => ({
          ...prev,
          file: 'File size must be less than 10MB',
        }));
        return;
      }
      setFile(selectedFile);
      setFileName(selectedFile.name);
      if (errors.file) {
        setErrors(prev => ({
          ...prev,
          file: '',
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'WhatsApp number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.whatsapp.replace(/\D/g, ''))) {
      newErrors.whatsapp = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.course.trim()) {
      newErrors.course = 'Course/Class is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.topic.trim()) {
      newErrors.topic = 'Topic is required';
    }

    if (!formData.pages.trim()) {
      newErrors.pages = 'Pages/Word count is required';
    }

    if (!formData.deadline.trim()) {
      newErrors.deadline = 'Deadline is required';
    } else {
      const deadlineDate = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (deadlineDate < today) {
        newErrors.deadline = 'Deadline cannot be in the past';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Prepare email template parameters
      const templateParams = {
        from_name: formData.name,
        whatsapp_number: formData.whatsapp,
        course: formData.course,
        subject: formData.subject,
        topic: formData.topic,
        pages: formData.pages,
        deadline: formData.deadline,
        message: formData.message || 'No additional message',
        to_email: 'admin@academicsupport.com', // Replace with your admin email
      };

      // Send email using EmailJS (optional - requires setup)
      // To enable email notifications:
      // 1. Sign up at https://www.emailjs.com/
      // 2. Create a service and template
      // 3. Replace the placeholders below with your actual IDs
      const emailServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
      const emailTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
      const emailPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

      // Only try to send email if keys are configured
      if (emailServiceId !== 'YOUR_SERVICE_ID' && emailTemplateId !== 'YOUR_TEMPLATE_ID' && emailPublicKey !== 'YOUR_PUBLIC_KEY') {
        try {
          await emailjs.send(emailServiceId, emailTemplateId, templateParams, emailPublicKey);
        } catch (emailError) {
          console.warn('EmailJS error (non-critical):', emailError);
          // Continue even if email fails - WhatsApp will still work
        }
      }

      // Also send WhatsApp message (optional - opens WhatsApp)
      const whatsappMessage = `Hello! I need help with my assignment:\n\n` +
        `Name: ${formData.name}\n` +
        `Course: ${formData.course}\n` +
        `Subject: ${formData.subject}\n` +
        `Topic: ${formData.topic}\n` +
        `Pages: ${formData.pages}\n` +
        `Deadline: ${formData.deadline}\n` +
        `Message: ${formData.message || 'N/A'}`;

      const whatsappUrl = `https://wa.me/918580641139?text=${encodeURIComponent(whatsappMessage)}`;

      setSubmitStatus('success');
      
      // Reset form
      setFormData({
        name: '',
        whatsapp: '',
        course: '',
        subject: '',
        topic: '',
        pages: '',
        deadline: '',
        message: '',
      });
      setFile(null);
      setFileName('');

      // Open WhatsApp after a short delay
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);

    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="submit-assignment">
      <section className="page-hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              Submit <span className="gradient-text">Assignment</span>
            </h1>
            <p className="page-subtitle">
              Fill out the form below and we'll get back to you with a quote via WhatsApp
            </p>
          </motion.div>
        </div>
      </section>

      <section className="form-section section">
        <div className="container">
          <div className="form-container">
            <motion.form
              className="assignment-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? 'error' : ''}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <span className="error-message">
                      <FaExclamationCircle /> {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="whatsapp">
                    WhatsApp Number <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    className={errors.whatsapp ? 'error' : ''}
                    placeholder="8580641139"
                  />
                  {errors.whatsapp && (
                    <span className="error-message">
                      <FaExclamationCircle /> {errors.whatsapp}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="course">
                  Course / Class <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className={errors.course ? 'error' : ''}
                  placeholder="e.g., BCA, MCA, MBA, B.Tech, etc."
                />
                {errors.course && (
                  <span className="error-message">
                    <FaExclamationCircle /> {errors.course}
                  </span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="subject">
                    Subject <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={errors.subject ? 'error' : ''}
                    placeholder="e.g., Data Structures, Marketing, etc."
                  />
                  {errors.subject && (
                    <span className="error-message">
                      <FaExclamationCircle /> {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="topic">
                    Topic <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    className={errors.topic ? 'error' : ''}
                    placeholder="Assignment topic or title"
                  />
                  {errors.topic && (
                    <span className="error-message">
                      <FaExclamationCircle /> {errors.topic}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pages">
                    Pages / Word Count <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="pages"
                    name="pages"
                    value={formData.pages}
                    onChange={handleChange}
                    className={errors.pages ? 'error' : ''}
                    placeholder="e.g., 5-7 pages or 2000 words"
                  />
                  {errors.pages && (
                    <span className="error-message">
                      <FaExclamationCircle /> {errors.pages}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="deadline">
                    Deadline <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    id="deadline"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    className={errors.deadline ? 'error' : ''}
                    min={new Date().toISOString().split('T')[0]}
                  />
                  {errors.deadline && (
                    <span className="error-message">
                      <FaExclamationCircle /> {errors.deadline}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="file">
                  Upload File (Optional)
                </label>
                <div className="file-upload-wrapper">
                  <input
                    type="file"
                    id="file"
                    name="file"
                    onChange={handleFileChange}
                    className="file-input"
                    accept=".pdf,.doc,.docx,.txt"
                  />
                  <label htmlFor="file" className="file-label">
                    <FaUpload /> {fileName || 'Choose file or drag here'}
                  </label>
                  {fileName && (
                    <span className="file-name">{fileName}</span>
                  )}
                </div>
                {errors.file && (
                  <span className="error-message">
                    <FaExclamationCircle /> {errors.file}
                  </span>
                )}
                <p className="file-hint">Maximum file size: 10MB (PDF, DOC, DOCX, TXT)</p>
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  Additional Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Any additional requirements or instructions..."
                />
              </div>

              {submitStatus === 'success' && (
                <motion.div
                  className="success-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <FaCheckCircle /> Form submitted successfully! Opening WhatsApp...
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  className="error-message-box"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <FaExclamationCircle /> There was an error submitting the form. Please try again or contact us directly on WhatsApp.
                </motion.div>
              )}

              <div className="form-disclaimer">
                <p>
                  <strong>Note:</strong> By submitting this form, you agree that all services are for 
                  academic guidance and reference purposes only. We do not encourage plagiarism or academic misconduct.
                </p>
              </div>

              <Button
                type="submit"
                size="large"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Assignment'}
              </Button>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SubmitAssignment;

