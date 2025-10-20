import styles from '../styles/Circles365.module.css';

export default function Download() {
  return (
    <section id="download" className={styles.download}>
      <div className={styles.container}>
        <h2 className={styles.downloadH2}>Download Circles365 Today</h2>
        <p className={styles.downloadP}>Available exclusively on iOS</p>
        <div className={styles.downloadButtons}>
          <a
            href="https://apps.apple.com/app/circles365/[YOUR_APP_ID]"
            className={styles.appStoreButton}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="180" height="53" viewBox="0 0 180 53">
              <rect fill="#000" width="180" height="53" rx="8" />
              <text
                x="90"
                y="30"
                fontFamily="sans-serif"
                fontSize="16"
                fontWeight="600"
                fill="#fff"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                App Store
              </text>
            </svg>
          </a>
        </div>
        <p className={styles.storeInfo}>Requires iOS 14.0 or later</p>
      </div>
    </section>
  );
}
