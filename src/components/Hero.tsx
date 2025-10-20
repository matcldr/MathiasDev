import styles from '../styles/Circles365.module.css';

export default function Hero() {
  const handleDownloadClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById('download');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h2 className={styles.heroH2}>Capture One Moment Every Day</h2>
        <p className={styles.heroP}>
          Build your year in 365 beautiful photos with Circles365 – the simple photo journal app for iOS
        </p>
        <button className={styles.ctaButton} onClick={handleDownloadClick}>
          Download on App Store
        </button>
      </div>
    </section>
  );
}
