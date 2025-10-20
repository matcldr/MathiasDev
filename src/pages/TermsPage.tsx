import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Circles365.module.css';

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className={styles.legalPage}>
        <div className={styles.legalContent}>
          <Link to="/" className={styles.backLink}>← Back to Home</Link>
          <h1>Terms of Service</h1>
          <p style={{ fontStyle: 'italic', marginBottom: '24px' }}>
            Last Updated: October 21, 2025
          </p>

          <section>
            <h2>1. Agreement to Terms</h2>
            <p>
              By accessing and using the Circles365 mobile application ("App"), you accept and agree to be bound by and abide
              by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this
              service.
            </p>
          </section>

          <section>
            <h2>2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on Circles365
              for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title,
              and under this license you may not:
            </p>
            <ul>
              <li>Modifying or copying the materials</li>
              <li>Using the materials for any commercial purpose or for any public display (commercial or non-commercial)</li>
              <li>Attempting to decompile or reverse engineer any software contained on the App</li>
              <li>Removing any copyright or other proprietary notations from the materials</li>
              <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
              <li>Attempting to gain unauthorized access to any portion or feature of the App, or any other systems or networks connected to the App</li>
              <li>Harassing or causing distress or inconvenience to any person</li>
              <li>Offending the decency of internet-connected people</li>
              <li>Disrupting the normal flow of dialogue within the App</li>
            </ul>
          </section>

          <section>
            <h2>3. Disclaimer</h2>
            <p>
              The materials on Circles365 are provided on an 'as is' basis. Circles365 makes no warranties, expressed or
              implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties
              or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property
              or other violation of rights.
            </p>
          </section>

          <section>
            <h2>4. Limitations</h2>
            <p>
              In no event shall Circles365 or its suppliers be liable for any damages (including, without limitation, damages
              for loss of data or profit, or due to business interruption) arising out of the use or inability to use the
              materials on Circles365, even if Circles365 or an authorized representative has been notified orally or in
              writing of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2>5. Accuracy of Materials</h2>
            <p>
              The materials appearing on Circles365 could include technical, typographical, or photographic errors. Circles365
              does not warrant that any of the materials on the App are accurate, complete, or current. Circles365 may make
              changes to the materials contained on the App at any time without notice. However, Circles365 does not make any
              commitment to update the materials.
            </p>
          </section>

          <section>
            <h2>6. Links</h2>
            <p>
              Circles365 has not reviewed all of the sites linked to its website and is not responsible for the contents of
              any such linked site. The inclusion of any link does not imply endorsement by Circles365 of the site. Use of any
              such linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h2>7. Modifications</h2>
            <p>
              Circles365 may revise these terms of service for the App at any time without notice. By using this App, you are
              agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h2>8. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which
              Circles365 is located, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>

          <section>
            <h2>9. Your Account</h2>
            <p>
              If you create an account on Circles365 (if applicable), you are responsible for maintaining the security of your
              account and you are fully responsible for all activities that occur under the account. You must immediately notify
              Circles365 of any unauthorized uses of your account. Circles365 will not be liable for any acts or omissions by
              you, including any damages of any kind incurred as a result of such acts or omissions.
            </p>
          </section>

          <section>
            <h2>10. Content</h2>
            <p>
              You retain all ownership rights to any content you submit, post, or display on or through the App. By submitting,
              posting, or displaying content on or through the App, you grant Circles365 a worldwide, non-exclusive, royalty-free
              license to use, copy, reproduce, process, adapt, modify, publish, transmit, display, and distribute such content in
              any media or medium and for any purpose including but not limited to improving the App.
            </p>
          </section>

          <section>
            <h2>11. User Conduct</h2>
            <p>You agree not to use the App in any way that:</p>
            <ul>
              <li>Is unlawful, illegal, fraudulent, or deceptive</li>
              <li>Infringes on the intellectual property rights of others</li>
              <li>Violates any applicable law or regulation</li>
              <li>Harms minors in any way</li>
              <li>Impersonates or misrepresents your identity or affiliation</li>
              <li>Sends unsolicited or unauthorized advertising or promotional materials</li>
              <li>Disrupts the normal functioning of the App</li>
              <li>Attempts to gain unauthorized access to the App or related systems</li>
            </ul>
          </section>

          <section>
            <h2>12. Location Services</h2>
            <p>When you use the photo capture feature and grant location permissions:</p>
            <ul>
              <li>Your precise location will be collected and stored with your photos</li>
              <li>Location data is used to validate that photos are taken at different locations</li>
              <li>You can disable location services at any time through your device settings</li>
              <li>Disabling location services may limit certain app features</li>
              <li>Location data is deleted when you delete associated photos</li>
            </ul>
          </section>

          <section>
            <h2>13. iCloud Synchronization</h2>
            <p>If you enable iCloud synchronization:</p>
            <ul>
              <li>Your photos and metadata will be synced to Apple's servers</li>
              <li>You are responsible for your Apple ID credentials</li>
              <li>Circles365 is not responsible for iCloud service interruptions or data loss</li>
              <li>You can disable iCloud sync at any time to keep data local only</li>
              <li>Refer to Apple's terms for iCloud services</li>
            </ul>
          </section>

          <section>
            <h2>14. Photo Management</h2>
            <p>Regarding your photos and usage of the App:</p>
            <ul>
              <li>You own all rights to the photos you capture</li>
              <li>Photos can be edited or replaced within 3 days of capture</li>
              <li>After 3 days, entries are locked and cannot be modified</li>
              <li>You can delete photos or entire entries at any time</li>
              <li>Deleted photos cannot be recovered unless stored in iCloud backup</li>
            </ul>
          </section>

          <section>
            <h2>15. Disclaimers and Warranties</h2>
            <ul>
              <li>The App is provided "as is" without warranty of any kind</li>
              <li>We do not guarantee the App will be error-free or uninterrupted</li>
              <li>We do not guarantee location validation will be 100% accurate</li>
              <li>We do not guarantee iCloud synchronization reliability</li>
              <li>You use the App at your own risk</li>
            </ul>
          </section>

          <section>
            <h2>16. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Circles365 shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages resulting from your use of or inability to use the App or the materials, even
              if we have been advised of the possibility of such damages.
            </p>
          </section>

          <section>
            <h2>17. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless Circles365 and its officers, directors, employees, and agents from any
              claims, damages, losses, liabilities, and expenses (including attorneys' fees) arising out of or related to your
              use of the App or violation of these terms.
            </p>
          </section>

          <section>
            <h2>18. Termination</h2>
            <p>
              Circles365 may terminate or suspend your access to the App at any time, with or without cause, and without prior
              notice or liability. Upon termination, your right to use the App will immediately cease.
            </p>
          </section>

          <section>
            <h2>19. Intellectual Property</h2>
            <p>
              The App and all materials contained therein, including text, graphics, logos, images, and software, are the
              property of Circles365 or its content suppliers and are protected by international copyright laws. You may not
              reproduce, distribute, or transmit the contents without the express written permission of Circles365.
            </p>
          </section>

          <section>
            <h2>20. Third-Party Services</h2>
            <p>
              The App may integrate with third-party services (such as Apple's iCloud). Your use of these services is governed
              by their respective terms and conditions. We are not responsible for the actions or policies of third-party service
              providers.
            </p>
          </section>

          <section>
            <h2>21. Data Backup Responsibility</h2>
            <p>While we strive to keep your data safe, we recommend:</p>
            <ul>
              <li>Regularly backing up your photos through iCloud</li>
              <li>Exporting important photos to your device or computer</li>
              <li>Keeping your device software updated</li>
              <li>Using strong security practices for your Apple ID</li>
            </ul>
          </section>

          <section>
            <h2>22. Export and Portability</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Export your photos and associated data at any time</li>
              <li>Delete your account and all associated data</li>
              <li>Request a copy of your data in a portable format</li>
            </ul>
          </section>

          <section>
            <h2>23. Contact for Support</h2>
            <p>For technical support, feature requests, or to report issues, please contact us at:</p>
            <p>
              <strong>Email:</strong> <a href="mailto:support@circles365.app">support@circles365.app</a>
            </p>
          </section>

          <section>
            <h2>24. Severability</h2>
            <p>
              If any provision of these Terms is found to be invalid or unenforceable, that provision shall be severed, and the
              remaining provisions shall remain in full force and effect.
            </p>
          </section>

          <section>
            <h2>25. Entire Agreement</h2>
            <p>
              These Terms of Service, together with the Privacy Policy, constitute the entire agreement between you and
              Circles365 regarding the use of the App and supersede all prior and contemporaneous agreements, understandings,
              and communications.
            </p>
          </section>

          <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid #E5E5EA' }}>
            <p>
              <strong>Terms of Service Version:</strong> 1.0
            </p>
            <p>For the most current version of these terms, please check the app or visit this page.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
