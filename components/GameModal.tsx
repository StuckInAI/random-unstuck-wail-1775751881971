'use client';

import { useEffect } from 'react';
import { MiniGame } from '../types/index';
import styles from './GameModal.module.css';

interface GameModalProps {
  game: MiniGame;
  onClose: () => void;
}

export default function GameModal({ game, onClose }: GameModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
        style={{ '--accent-color': game.color } as React.CSSProperties}
      >
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className={styles.modalHeader}>
          <div className={styles.emojiWrap}>
            <span className={styles.emoji}>{game.emoji}</span>
          </div>
          <div>
            <div className={styles.categoryBadge}>{game.category}</div>
            <h2 className={styles.title}>{game.title}</h2>
          </div>
        </div>

        <p className={styles.description}>{game.description}</p>

        <div className={styles.metaRow}>
          <div className={styles.metaChip}>
            <span>⏱</span>
            <span>{game.duration}</span>
          </div>
          <div className={styles.metaChip}>
            <span>👥</span>
            <span>{game.players} players</span>
          </div>
        </div>

        <div className={styles.instructionsBlock}>
          <h3 className={styles.instructionsTitle}>How to Play</h3>
          <ol className={styles.instructions}>
            {game.instructions.map((step, idx) => (
              <li key={idx} className={styles.step}>
                <span className={styles.stepNum}>{idx + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <button className={styles.playBtn} onClick={onClose}>
          Let&apos;s Play! 🚀
        </button>
      </div>
    </div>
  );
}
