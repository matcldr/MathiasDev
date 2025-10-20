import styles from '../styles/Circles365.module.css';

interface Step {
  number: number;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: 'Open the App',
    description: 'Launch Circles365 each day to capture your moment',
  },
  {
    number: 2,
    title: 'Take a Photo',
    description: 'Capture a moment at least 100 meters from your last photo',
  },
  {
    number: 3,
    title: 'Location Tagged',
    description: 'Your photo is automatically tagged with location and time',
  },
  {
    number: 4,
    title: 'Build Your Year',
    description: 'Collect 365 moments and create your personal visual diary',
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.howItWorks}>
      <div className={styles.container}>
        <h2 className={styles.howItWorksH2}>How It Works</h2>
        <div className={styles.steps}>
          {steps.map((step) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepNumber}>{step.number}</div>
              <h3 className={styles.stepH3}>{step.title}</h3>
              <p className={styles.stepP}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
