import { MiniGame } from '../types/index';
import styles from './GameCard.module.css';

interface GameCardProps {
  game: MiniGame;
  featured?: boolean;
  onClick: () => void;
}

export default function GameCard({ game, featured, onClick }: GameCardProps) {
  return (
    <div
      className={`${styles.card} ${featured ? styles.featured : ''}`}
      onClick={onClick}
      style={{ '--accent-color': game.color } as React.CSSProperties}
    >
      <div className={styles.cardTop}>
        <div className={styles.emoji}>{game.emoji}</div>
        <div className={styles.categoryBadge}>{game.category}</div>
      </div>

      <h3 className={styles.title}>{game.title}</h3>
      <p className={styles.description}>{game.description}</p>

      <div className={styles.meta}>
        <div className={styles.metaItem}>
          <span className={styles.metaIcon}>⏱</span>
          <span>{game.duration}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaIcon}>👥</span>
          <span>{game.players}</span>
        </div>
      </div>

      <div className={styles.cta}>View Instructions →</div>
    </div>
  );
}
