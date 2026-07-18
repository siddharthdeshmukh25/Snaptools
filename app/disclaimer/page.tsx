import styles from "../info.module.css";

export default function DisclaimerPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Legal</p>
          <h1>Disclaimer</h1>
          <p>Last updated: July 18, 2026</p>
        </header>
        <article className={styles.policy}>
          <h2>General Disclaimer</h2>
          <p>The information and tools provided by SnapTools are for general informational purposes only. We make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of our tools.</p>
          
          <h2>AI Tool Results</h2>
          <p>Tools that generate content using AI are provided "as is" without any warranties. The generated content may contain inaccuracies, biases, or outdated information. Always verify and review any AI-generated content before relying on it.</p>
          
          <h2>External Links</h2>
          <p>Our tools may process or generate links to external websites, including Google Drive. We do not endorse, control, or assume responsibility for the content, privacy policies, or practices of any third-party websites or services.</p>
          
          <h2>No Professional Advice</h2>
          <p>The tools and content on SnapTools should not be considered professional advice. For specific advice, consult a qualified professional.</p>
          
          <h2>Limitation of Liability</h2>
          <p>To the fullest extent permitted by applicable law, SnapTools shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, profits, or business, whether in contract, tort, or otherwise.</p>
        </article>
      </div>
    </div>
  );
}