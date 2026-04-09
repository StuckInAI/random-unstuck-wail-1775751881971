import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🚀</span>
          <span className={styles.logoText}>
            <span className={styles.logoBrand}>Unstuck</span>
            <span className={styles.logoSub}>Labs</span>
          </span>
        </div>
        <div className={styles.badge}>
          <span className={styles.dot}></span>
          Mini Game Generator
        </div>
      </div>
    </header>
  );
}
