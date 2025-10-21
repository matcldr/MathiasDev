import { Link } from 'react-router-dom';
import styles from '../styles/Circles365.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h4>Circles365</h4>
          <p className={styles.footerSectionP}>Capture one moment every day and build your visual story.</p>
        </div>
        <div className={styles.footerSection}>
          <h4>Legal</h4>
          <ul>
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms of Service</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h4>Follow</h4>
          <ul>
            <li>
              <a href="https://twitter.com/matcldr" target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
            </li>
            <li>
              <a href="https://discord.gg/xuZ258f5pj" target="_blank" rel="noopener noreferrer">
                Discord
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; 2025 Circles365. All rights reserved.</p>
      </div>
    </footer>
  );
}
