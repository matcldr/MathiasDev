import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Circles365.module.css';

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <div className={styles.legalPage}>
        <div className={styles.legalContent}>
          <Link to="/" className={styles.backLink}>← Back to Home</Link>
          <h1>Privacy Policy</h1>
          <p className={styles.legalContent} style={{ fontStyle: 'italic', marginBottom: '24px' }}>
            Last Updated: October 21, 2025
          </p>

          <section>
            <h2>1. Introduction</h2>
            <p>
              Circles365 ("we," "us," "our," or "the App") is committed to protecting your privacy. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile
              application.
            </p>
            <p>
              Please read this privacy policy carefully. If you do not agree with our policies and practices, please do
              not use our App. By using Circles365, you agree to this Privacy Policy.
            </p>
          </section>

          <section>
            <h2>2. Information We Collect</h2>

            <h3>2.1 Information You Provide Directly</h3>
            <h4>Photos and Images</h4>
            <ul>
              <li>We collect the images you choose to capture or upload within the App</li>
              <li>Images are processed and stored locally on your device</li>
              <li>Image data may be synchronized with your iCloud account if you enable iCloud sync</li>
            </ul>

            <h4>Metadata Associated with Photos</h4>
            <ul>
              <li>
                <strong>Location Data:</strong> Precise GPS coordinates (latitude and longitude) where each photo was
                taken
              </li>
              <li>
                <strong>Timestamps:</strong> The exact date and time each photo was captured
              </li>
              <li>
                <strong>Image Order:</strong> The order in which you arrange your daily photos
              </li>
            </ul>

            <h3>2.2 Information Collected Automatically</h3>
            <h4>Location Information</h4>
            <ul>
              <li>When you use the photo capture feature, we request permission to access your device's location services</li>
              <li>We collect GPS coordinates to enable location validation (ensuring photos are taken at least 100 meters apart)</li>
              <li>Location data is stored as metadata associated with each image</li>
            </ul>

            <h4>Device Information</h4>
            <ul>
              <li>Device model and operating system version</li>
              <li>App version and build number</li>
              <li>Performance and usage data for troubleshooting purposes</li>
            </ul>

            <h4>iCloud Sync Data</h4>
            <ul>
              <li>If you enable iCloud synchronization, your photos and associated metadata are synced to Apple's iCloud servers</li>
              <li>This sync data includes all images, location coordinates, and timestamps</li>
            </ul>
          </section>

          <section>
            <h2>3. How We Use Your Information</h2>

            <h3>3.1 Primary Uses</h3>
            <p>We use the information we collect to:</p>
            <ol>
              <li>
                <strong>Enable Photo Management:</strong> Store and organize your daily photo entries
              </li>
              <li>
                <strong>Location Validation:</strong> Verify that photos are taken at different locations (minimum 100 meters
                apart)
              </li>
              <li>
                <strong>Time-Based Editing:</strong> Enforce the 3-day editing window for entries
              </li>
              <li>
                <strong>Cloud Synchronization:</strong> Sync your photo library across your Apple devices via iCloud
              </li>
              <li>
                <strong>Metadata Storage:</strong> Maintain location and timestamp information for photo context
              </li>
            </ol>

            <h3>3.2 Secondary Uses</h3>
            <p>We use information for:</p>
            <ol>
              <li>
                <strong>App Improvement:</strong> Analyzing app performance and usage patterns
              </li>
              <li>
                <strong>Technical Support:</strong> Debugging issues and providing customer support
              </li>
              <li>
                <strong>Security:</strong> Protecting against fraud and unauthorized access
              </li>
              <li>
                <strong>Compliance:</strong> Meeting legal and regulatory requirements
              </li>
            </ol>
          </section>

          <section>
            <h2>4. Data Storage and Security</h2>

            <h3>4.1 Local Storage</h3>
            <ul>
              <li>All photos and associated metadata are stored locally on your device using Core Data</li>
              <li>This data remains on your device unless you explicitly enable iCloud synchronization</li>
              <li>We implement standard iOS security measures to protect local data</li>
            </ul>

            <h3>4.2 iCloud Storage</h3>
            <ul>
              <li>If you enable iCloud sync, your photos and metadata are stored in your personal iCloud account</li>
              <li>Apple is responsible for securing your iCloud data</li>
              <li>You can disable iCloud sync at any time to keep data local only</li>
              <li>
                Please refer to{' '}
                <a href="https://support.apple.com/en-us/HT202303" target="_blank" rel="noopener noreferrer">
                  Apple's iCloud Security Overview
                </a>{' '}
                for details on iCloud security
              </li>
            </ul>

            <h3>4.3 Data Protection</h3>
            <ul>
              <li>We do not store your data on third-party servers (except through iCloud)</li>
              <li>Your location data is encrypted during transmission to iCloud</li>
              <li>We use industry-standard security practices to protect your information</li>
            </ul>
          </section>

          <section>
            <h2>5. Permissions We Request</h2>

            <h3>5.1 Location Services</h3>
            <ul>
              <li>
                <strong>Purpose:</strong> To capture GPS coordinates for location validation and photo context
              </li>
              <li>
                <strong>Description:</strong> "Circles365 uses your location to tag your daily photos, helping you remember
                where each moment happened"
              </li>
              <li>
                <strong>Access Level:</strong> "When In Use" - only while the app is actively running
              </li>
              <li>
                <strong>Usage:</strong> Photos must be taken at least 100 meters apart to be accepted
              </li>
            </ul>

            <h3>5.2 Photo Library Access</h3>
            <ul>
              <li>
                <strong>Purpose:</strong> To allow you to select or import photos from your device's photo library
              </li>
              <li>
                <strong>Access Level:</strong> Read and Write access to enable full photo management
              </li>
              <li>
                <strong>Usage:</strong> You can select existing photos or capture new ones directly within the app
              </li>
            </ul>

            <h3>5.3 Notifications</h3>
            <ul>
              <li>
                <strong>Purpose:</strong> To send you reminders and updates about your daily photo entries
              </li>
              <li>
                <strong>Frequency:</strong> As configured in app settings
              </li>
            </ul>
          </section>

          <section>
            <h2>6. Data Retention</h2>

            <h3>6.1 How Long We Keep Your Data</h3>
            <ul>
              <li>
                <strong>Photos and Metadata:</strong> Retained indefinitely or until you manually delete them
              </li>
              <li>
                <strong>Location Data:</strong> Retained as metadata attached to photos
              </li>
              <li>
                <strong>Editing Records:</strong> Your photos can be edited for up to 3 days after creation
              </li>
            </ul>

            <h3>6.2 How to Delete Your Data</h3>
            <p>You can delete your data by:</p>
            <ol>
              <li>Manually deleting individual entries within the app</li>
              <li>Deleting the entire app (which removes local data)</li>
              <li>Turning off iCloud sync and removing data from iCloud settings</li>
              <li>
                Using Apple's iCloud data deletion tools at{' '}
                <a href="https://www.icloud.com" target="_blank" rel="noopener noreferrer">
                  iCloud.com
                </a>
              </li>
            </ol>
          </section>

          <section>
            <h2>7. Data Sharing and Disclosure</h2>

            <h3>7.1 What We Don't Share</h3>
            <p>
              We do <strong>not</strong> sell, trade, or rent your personal information or photos to third parties.
            </p>

            <h3>7.2 When We May Share Information</h3>
            <p>We may disclose your information when:</p>
            <ol>
              <li>
                <strong>Legal Requirements:</strong> Required by law, court order, or government request
              </li>
              <li>
                <strong>Safety:</strong> Necessary to protect the safety, rights, or property of users or the public
              </li>
              <li>
                <strong>Service Providers:</strong> With Apple (for iCloud services) and other service providers who assist us
                in operating the app
              </li>
              <li>
                <strong>Business Transfers:</strong> In case of merger, acquisition, or bankruptcy
              </li>
            </ol>

            <h3>7.3 Third-Party Services</h3>
            <h4>Apple/iCloud</h4>
            <ul>
              <li>If you enable iCloud sync, your data is processed by Apple</li>
              <li>Apple's privacy policy governs their handling of your iCloud data</li>
              <li>
                Visit{' '}
                <a href="https://www.apple.com/privacy/" target="_blank" rel="noopener noreferrer">
                  Apple's Privacy Policy
                </a>{' '}
                for details
              </li>
            </ul>
          </section>

          <section>
            <h2>8. Your Privacy Rights</h2>

            <h3>8.1 Access and Portability</h3>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal data stored within the app</li>
              <li>Export or download your photos and associated metadata</li>
              <li>Request a copy of your data</li>
            </ul>

            <h3>8.2 Correction and Deletion</h3>
            <p>You have the right to:</p>
            <ul>
              <li>Correct inaccurate information</li>
              <li>Delete your account and associated data</li>
              <li>Opt-out of data collection where applicable</li>
            </ul>

            <h3>8.3 Exercising Your Rights</h3>
            <p>To exercise any of these rights, you can:</p>
            <ol>
              <li>Use the in-app settings to delete entries or disable data collection</li>
              <li>
                Contact us at{' '}
                <a href="mailto:support@circles365.app">support@circles365.app</a> with your request
              </li>
              <li>Use Apple's privacy tools for iCloud-related data</li>
            </ol>
          </section>

          <section>
            <h2>9. Children's Privacy</h2>
            <p>
              Circles365 is not directed to children under the age of 13. We do not knowingly collect personal information
              from children under 13. If we become aware that we have collected personal information from a child under 13,
              we will take steps to delete such information promptly.
            </p>
          </section>

          <section>
            <h2>10. Regional Privacy Laws</h2>

            <h3>10.1 GDPR (European Union)</h3>
            <p>If you are located in the EU, you have additional rights under the General Data Protection Regulation (GDPR), including:</p>
            <ul>
              <li>Right of access</li>
              <li>Right to rectification</li>
              <li>Right to erasure ("right to be forgotten")</li>
              <li>Right to restrict processing</li>
              <li>Right to data portability</li>
              <li>Right to object</li>
            </ul>

            <h3>10.2 CCPA (California)</h3>
            <p>If you are a California resident, you have rights under the California Consumer Privacy Act (CCPA), including:</p>
            <ul>
              <li>Right to know what personal information is collected</li>
              <li>Right to delete personal information</li>
              <li>Right to opt-out of the sale of personal information</li>
              <li>Right to non-discrimination for exercising your rights</li>
            </ul>

            <h3>10.3 Other Regional Laws</h3>
            <p>We comply with applicable privacy laws in all jurisdictions where we operate.</p>
          </section>

          <section>
            <h2>11. Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time. When we make material changes, we will:</p>
            <ol>
              <li>Notify you through the app</li>
              <li>Update the "Last Updated" date at the top of this policy</li>
              <li>Require your consent for significant changes</li>
            </ol>
            <p>Your continued use of the app after changes constitutes your acceptance of the updated Privacy Policy.</p>
          </section>

          <section>
            <h2>12. Data Breach and Security Incidents</h2>
            <p>In the event of a data breach or security incident that compromises your personal information, we will:</p>
            <ol>
              <li>Notify affected users as promptly as possible</li>
              <li>Provide information about the nature of the breach</li>
              <li>Describe measures we are taking to address the breach</li>
              <li>Direct you to resources for protecting your information</li>
            </ol>
          </section>

          <section>
            <h2>13. International Data Transfer</h2>
            <p>
              If you access Circles365 from outside your country of residence, your information may be transferred to, stored
              in, and processed in countries other than your country of residence. These countries may have different data
              protection laws. By using Circles365, you consent to the transfer of your information to countries outside your
              country of residence.
            </p>
          </section>

          <section>
            <h2>14. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, our privacy practices, or would like to exercise your privacy rights, please contact us:</p>

            <h3>Contact Information:</h3>
            <ul>
              <li>
                <strong>Email:</strong> <a href="mailto:support@circles365.app">support@circles365.app</a>
              </li>
              <li>
                <strong>Company:</strong> Circles365
              </li>
              <li>
                <strong>Response Time:</strong> We will respond to privacy requests within 30 days
              </li>
            </ul>

            <h3>For GDPR Requests (EU Users):</h3>
            <p>Please include "GDPR Request" in your email subject line.</p>

            <h3>For CCPA Requests (California Residents):</h3>
            <p>Please include "CCPA Request" in your email subject line.</p>
          </section>

          <section>
            <h2>15. Additional Information</h2>

            <h3>15.1 Data Minimization</h3>
            <p>We practice data minimization by:</p>
            <ul>
              <li>Only collecting location data necessary for location validation</li>
              <li>Only retaining metadata needed for app functionality</li>
              <li>Allowing you to delete all data at any time</li>
            </ul>

            <h3>15.2 User Control</h3>
            <p>You maintain full control over:</p>
            <ul>
              <li>Which photos you add to the app</li>
              <li>Whether to enable iCloud synchronization</li>
              <li>Whether to grant location access</li>
              <li>How long to keep your entries</li>
            </ul>

            <h3>15.3 Transparency</h3>
            <p>We are committed to being transparent about:</p>
            <ul>
              <li>What data we collect</li>
              <li>How we use your data</li>
              <li>Who has access to your data</li>
              <li>How we protect your data</li>
            </ul>
          </section>

          <section>
            <h2>16. Acknowledgment</h2>
            <p>
              By using Circles365, you acknowledge that you have read this Privacy Policy and understand our practices
              regarding your personal information and privacy.
            </p>
          </section>

          <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid #E5E5EA' }}>
            <p>
              <strong>Privacy Policy Version:</strong> 1.0
            </p>
            <p>For the most current version of this privacy policy, please check the app or visit this page.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
