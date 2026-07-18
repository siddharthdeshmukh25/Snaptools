import styles from "../info.module.css";

export default function TermsOfServicePage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Legal</p>
          <h1>Terms of Service</h1>
          <p>Last updated: July 18, 2026</p>
        </header>
        <article className={styles.policy}>
          <h2>Terms of Use</h2>
          <p>By accessing and using SnapTools, you agree to these Terms of Service. If you do not agree, please do not use our tools.</p>
          
          <h2>Acceptable Use</h2>
          <p>You may use our tools for lawful purposes only. You agree not to:</p>
          <ul>
            <li>Use tools to process illegal, harmful, or infringing content</li>
            <li>Attempt to disrupt or compromise the website's functionality</li>
            <li>Abuse or overload our services</li>
          </ul>
          
          <h2>AI-Generated Content</h2>
          <p>Tools that use AI to generate content are provided as-is. You are responsible for reviewing and verifying any generated content before using it. We do not guarantee the accuracy, completeness, or suitability of AI-generated output.</p>
          
          <h2>Limitation of Liability</h2>
          <p>SnapTools is provided free of charge. We make no warranties of any kind. To the fullest extent permitted by law, we disclaim all liability for any damages arising from your use of our tools.</p>
          
          <h2>Changes to Terms</h2>
          <p>We may update these terms at any time. Continued use of SnapTools after changes constitutes acceptance of the updated terms.</p>
        </article>
      </div>
    </div>
  );
}