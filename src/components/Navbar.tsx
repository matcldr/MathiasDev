import { Link } from 'react-router-dom';
import styles from '../styles/Circles365.module.css';

export default function Navbar() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const element = document.getElementById(id);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.navBrand}>
          <h1>Circles365</h1>
        </div>
        <ul className={styles.navLinks}>
          <li>
            <a href="#features" onClick={(e) => handleScroll(e, 'features')}>
              Features
            </a>
          </li>
          <li>
            <a href="#download" onClick={(e) => handleScroll(e, 'download')}>
              Download
            </a>
          </li>
          <li>
            <Link to="/privacy">Privacy</Link>
          </li>
          <li>
            <Link to="/terms">Terms</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
