import styles from '../styles/Circles365.module.css';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Is my data private?',
    answer:
      'Yes, absolutely. Your photos and location data are stored locally on your device. We never collect or store your personal data. If you enable iCloud sync, your data is stored in your personal Apple account, not our servers.',
  },
  {
    question: 'What happens if I miss a day?',
    answer:
      "You can skip days without penalty. The app is flexible and won't force you to maintain a strict streak. Whenever you're ready, capture your next moment.",
  },
  {
    question: 'Can I edit photos after capture?',
    answer: 'Yes, you have a 3-day editing window after taking a photo. After 3 days, the entry becomes locked and cannot be modified.',
  },
  {
    question: 'Does the app require location access?',
    answer:
      'Location access is optional but recommended. It helps validate that photos are taken at different locations and adds valuable context to your memories. You can grant "While Using App" permission.',
  },
  {
    question: 'Can I use this on multiple devices?',
    answer: 'Yes! Enable iCloud sync in settings to seamlessly sync your photos across all your Apple devices.',
  },
  {
    question: 'How do I export my photos?',
    answer:
      "You can export individual photos or your entire collection through the app's export feature. Your data is always yours to keep.",
  },
];

export default function FAQ() {
  return (
    <section className={styles.faq}>
      <div className={styles.container}>
        <h2 className={styles.faqH2}>Frequently Asked Questions</h2>
        <div className={styles.faqItems}>
          {faqItems.map((item, index) => (
            <div key={index} className={styles.faqItem}>
              <h3 className={styles.faqItemH3}>{item.question}</h3>
              <p className={styles.faqItemP}>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
