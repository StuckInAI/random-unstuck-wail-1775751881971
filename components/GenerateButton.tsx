import styles from './GenerateButton.module.css';

interface GenerateButtonProps {
  onClick: () => void;
  isAnimating: boolean;
}

export default function GenerateButton({ onClick, isAnimating }: GenerateButtonProps) {
  return (
    <div className={styles.wrapper}>
      <button
        className={`${styles.button} ${isAnimating ? styles.spinning : ''}`}
        onClick={onClick}
        disabled={isAnimating}
      >
        <span className={styles.icon}>{isAnimating ? '⚡' : '🎲'}</span>
        <span className={styles.text}>
          {isAnimating ? 'Generating...' : 'Generate Random Game'}
        </span>
        {!isAnimating && <span className={styles.arrow}>→</span>}
      </button>
      <p className={styles.hint}>Click to get a random mini game for your session</p>
    </div>
  );
}
