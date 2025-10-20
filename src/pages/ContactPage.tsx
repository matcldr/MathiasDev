import { Link } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Circles365.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    device: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { subject, name, email, device, message } = formData;
    const messageText = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\nDevice: ${device}\n\nMessage:\n${message}`;

    let recipientEmail = 'support@circles365.app';
    if (subject === 'bug') {
      recipientEmail = 'bugs@circles365.app';
    } else if (subject === 'feature') {
      recipientEmail = 'features@circles365.app';
    } else if (subject === 'privacy') {
      recipientEmail = 'legal@circles365.app';
    }

    const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      `${name} - ${subject || 'Inquiry'}`
    )}&body=${encodeURIComponent(messageText)}`;

    window.location.href = mailtoLink;
    setFormData({ name: '', email: '', subject: '', device: '', message: '' });
  };

  return (
    <>
      <Navbar />
      <div className={styles.legalPage}>
        <div className={styles.legalContent} style={{ maxWidth: '100%', padding: '40px 20px' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <Link to="/" className={styles.backLink}>← Back to Home</Link>
            <h1>Contact Us</h1>
            <p style={{ fontSize: '16px', marginBottom: '32px' }}>
              Have questions about Circles365? We'd love to hear from you. Get in touch with our support team.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px', marginBottom: '60px' }}>
              {/* Contact Info Section */}
              <div>
                <h2>Get in Touch</h2>

                <div style={{ marginBottom: '32px' }}>
                  <h3>Email Support</h3>
                  <p>For general inquiries, support requests, or feedback:</p>
                  <p>
                    <a href="mailto:support@circles365.app" style={{ color: '#007AFF', textDecoration: 'none', fontWeight: '500' }}>
                      support@circles365.app
                    </a>
                  </p>
                  <p style={{ fontSize: '14px', color: '#666666' }}>Response time: Within 24-48 business hours</p>
                </div>

                <div style={{ marginBottom: '32px' }}>
                  <h3>Privacy & Legal Inquiries</h3>
                  <p>For privacy concerns, data requests, or legal matters:</p>
                  <p>
                    <a href="mailto:legal@circles365.app" style={{ color: '#007AFF', textDecoration: 'none', fontWeight: '500' }}>
                      legal@circles365.app
                    </a>
                  </p>
                  <p style={{ fontSize: '14px', color: '#666666' }}>Response time: Within 30 days (as per regulations)</p>
                </div>

                <div style={{ marginBottom: '32px' }}>
                  <h3>Bug Reports & Technical Issues</h3>
                  <p>Found a bug? Having technical trouble? Let us know:</p>
                  <p>
                    <a href="mailto:bugs@circles365.app" style={{ color: '#007AFF', textDecoration: 'none', fontWeight: '500' }}>
                      bugs@circles365.app
                    </a>
                  </p>
                  <p style={{ fontSize: '14px', color: '#666666' }}>Please include your iOS version and device model</p>
                </div>

                <div style={{ marginBottom: '32px' }}>
                  <h3>Feature Requests</h3>
                  <p>Have an idea to make Circles365 better?</p>
                  <p>
                    <a href="mailto:features@circles365.app" style={{ color: '#007AFF', textDecoration: 'none', fontWeight: '500' }}>
                      features@circles365.app
                    </a>
                  </p>
                  <p style={{ fontSize: '14px', color: '#666666' }}>We review all feature requests and appreciate your input</p>
                </div>

                <div>
                  <h3>Press & Media</h3>
                  <p>For press inquiries and media requests:</p>
                  <p>
                    <a href="mailto:press@circles365.app" style={{ color: '#007AFF', textDecoration: 'none', fontWeight: '500' }}>
                      press@circles365.app
                    </a>
                  </p>
                </div>
              </div>

              {/* FAQ Section */}
              <div>
                <h2>Quick Help</h2>

                <div style={{ marginBottom: '32px' }}>
                  <h3>Having trouble with the app?</h3>
                  <p>Try these troubleshooting steps:</p>
                  <ul>
                    <li>Restart the app completely</li>
                    <li>Check your iOS version is up to date</li>
                    <li>Ensure you've granted location and photo permissions</li>
                    <li>Check your iCloud settings if sync isn't working</li>
                    <li>Free up storage space on your device</li>
                    <li>Reinstall the app if issues persist</li>
                  </ul>
                </div>

                <div style={{ marginBottom: '32px' }}>
                  <h3>Privacy & Data Concerns</h3>
                  <p>Important facts about your privacy:</p>
                  <ul>
                    <li>Your photos are stored locally on your device by default</li>
                    <li>We never collect or sell your data</li>
                    <li>iCloud sync is optional and you control it</li>
                    <li>Location data is only used for distance validation</li>
                    <li>You can delete all data anytime from settings</li>
                  </ul>
                </div>

                <div style={{ marginBottom: '32px' }}>
                  <h3>Frequently Asked Questions</h3>
                  <ul style={{ fontSize: '14px' }}>
                    <li>
                      <strong>Can I recover deleted photos?</strong> Unless backed up in iCloud, deleted photos cannot be
                      recovered. Always maintain backups.
                    </li>
                    <li>
                      <strong>What if I haven't taken a photo today?</strong> There's no penalty for missing days. Take a photo
                      whenever you're ready.
                    </li>
                    <li>
                      <strong>How do I move to a new device?</strong> Enable iCloud sync to seamlessly transfer your photos to
                      your new device.
                    </li>
                    <li>
                      <strong>Is location required?</strong> Location is optional but recommended for the 100-meter distance
                      validation feature.
                    </li>
                    <li>
                      <strong>Can I edit old photos?</strong> You can edit or replace photos within 3 days of capture. After that,
                      entries are locked.
                    </li>
                    <li>
                      <strong>How do I export my data?</strong> Use the export feature in the app to download your photos and
                      metadata.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Form Section */}
            <div style={{ backgroundColor: '#F9F9F9', padding: '40px', borderRadius: '12px', marginBottom: '40px' }}>
              <h2>Send us a Message</h2>
              <p>For other inquiries or to submit feedback, please fill out the form below:</p>

              <form onSubmit={handleSubmit} style={{ marginTop: '24px' }}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E5E5EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E5E5EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E5E5EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontFamily: 'inherit',
                    }}
                  >
                    <option value="">Select a category...</option>
                    <option value="support">Technical Support</option>
                    <option value="bug">Bug Report</option>
                    <option value="feature">Feature Request</option>
                    <option value="privacy">Privacy Inquiry</option>
                    <option value="feedback">General Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    Device Information (optional)
                  </label>
                  <input
                    type="text"
                    name="device"
                    value={formData.device}
                    onChange={handleChange}
                    placeholder="e.g., iPhone 13 Pro, iOS 15.2"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E5E5EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #E5E5EA',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontFamily: 'inherit',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    backgroundColor: '#007AFF',
                    color: 'white',
                    padding: '12px 32px',
                    border: 'none',
                    borderRadius: '24px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  }}
                  onMouseOver={(e) => {
                    (e.target as HTMLButtonElement).style.transform = 'translateY(-2px)';
                    (e.target as HTMLButtonElement).style.boxShadow = '0 8px 25px rgba(0, 122, 255, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    (e.target as HTMLButtonElement).style.transform = 'translateY(0)';
                    (e.target as HTMLButtonElement).style.boxShadow = '0 4px 15px rgba(0, 122, 255, 0.3)';
                  }}
                >
                  Send Message
                </button>
              </form>

              <p style={{ marginTop: '16px', fontSize: '14px', color: '#666666' }}>
                <strong>Note:</strong> This form is for general inquiries. For urgent support, please email directly to the
                appropriate address above.
              </p>
            </div>

            {/* Additional Resources */}
            <div>
              <h2>Additional Resources</h2>
              <ul>
                <li>
                  <Link to="/privacy" style={{ color: '#007AFF', textDecoration: 'none' }}>
                    Privacy Policy
                  </Link>{' '}
                  - Learn how we protect your data
                </li>
                <li>
                  <Link to="/terms" style={{ color: '#007AFF', textDecoration: 'none' }}>
                    Terms of Service
                  </Link>{' '}
                  - Understand our terms
                </li>
                <li>
                  <Link to="/" style={{ color: '#007AFF', textDecoration: 'none' }}>
                    Home
                  </Link>{' '}
                  - Return to main page
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
