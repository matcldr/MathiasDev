import styles from '../styles/Circles365.module.css';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: '📷',
    title: 'Daily Photo Capture',
    description: 'Take one photo every day and build your personal visual story. Simple, intuitive, and focused.',
  },
  {
    icon: '📍',
    title: 'Location Tracking',
    description:
      'Automatically capture where each moment happened with GPS location tagging. Remember every place.',
  },
  {
    icon: '☁️',
    title: 'iCloud Sync',
    description:
      'Seamlessly sync your photos across all your Apple devices using iCloud. Your moments, always with you.',
  },
  {
    icon: '🗓️',
    title: 'Smart Timeline',
    description: 'View your entire year at a glance with our beautiful timeline view. See your growth over time.',
  },
  {
    icon: '✏️',
    title: '3-Day Editing Window',
    description: 'Change your mind? Edit or replace photos within 3 days of capture. Flexibility when you need it.',
  },
  {
    icon: '🔒',
    title: 'Your Privacy First',
    description:
      'Your photos stay on your device. No tracking, no ads, no data collection. Complete privacy and control.',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <div className={styles.container}>
        <h2 className={styles.featuresH2}>Why You'll Love Circles365</h2>
        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3 className={styles.featureCardH3}>{feature.title}</h3>
              <p className={styles.featureCardP}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
