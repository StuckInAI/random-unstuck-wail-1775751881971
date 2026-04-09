'use client';

import { useState, useCallback } from 'react';
import { allGames, categories } from '../data/games';
import { MiniGame } from '../types/index';
import Header from '../components/Header';
import GameCard from '../components/GameCard';
import GameModal from '../components/GameModal';
import CategoryFilter from '../components/CategoryFilter';
import GenerateButton from '../components/GenerateButton';
import styles from './page.module.css';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentGame, setCurrentGame] = useState<MiniGame | null>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [modalGame, setModalGame] = useState<MiniGame | null>(null);
  const [history, setHistory] = useState<MiniGame[]>([]);

  const filteredGames = selectedCategory === 'all'
    ? allGames
    : allGames.filter(g => g.category === selectedCategory);

  const generateGame = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    let count = 0;
    const total = 12;
    const interval = setInterval(() => {
      const pool = selectedCategory === 'all' ? allGames : allGames.filter(g => g.category === selectedCategory);
      const random = pool[Math.floor(Math.random() * pool.length)];
      setCurrentGame(random);
      count++;
      if (count >= total) {
        clearInterval(interval);
        const finalPool = selectedCategory === 'all' ? allGames : allGames.filter(g => g.category === selectedCategory);
        const final = finalPool[Math.floor(Math.random() * finalPool.length)];
        setCurrentGame(final);
        setHistory(prev => [final, ...prev].slice(0, 5));
        setIsAnimating(false);
      }
    }, 80);
  }, [isAnimating, selectedCategory]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentGame(null);
  };

  return (
    <main className={styles.main}>
      <Header />

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.tagline}>✨ Energize your founder sessions</p>
          <h1 className={styles.heroTitle}>
            Random Mini Games
            <span className={styles.heroAccent}> for Startup Founders</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Break the ice, spark ideas, and energize your team with curated mini games
            designed specifically for the Unstuck Labs community.
          </p>
        </div>
      </section>

      <section className={styles.generatorSection}>
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={handleCategoryChange}
        />

        <GenerateButton onClick={generateGame} isAnimating={isAnimating} />

        {currentGame && (
          <div className={`${styles.resultContainer} ${isAnimating ? styles.animating : styles.revealed}`}>
            <GameCard
              game={currentGame}
              featured
              onClick={() => setModalGame(currentGame)}
            />
          </div>
        )}
      </section>

      {history.length > 1 && (
        <section className={styles.historySection}>
          <h2 className={styles.sectionTitle}>Recent Games</h2>
          <div className={styles.historyGrid}>
            {history.slice(1).map((game, idx) => (
              <GameCard
                key={`${game.id}-${idx}`}
                game={game}
                onClick={() => setModalGame(game)}
              />
            ))}
          </div>
        </section>
      )}

      <section className={styles.allGamesSection}>
        <h2 className={styles.sectionTitle}>
          All Games
          <span className={styles.gameCount}>{filteredGames.length}</span>
        </h2>
        <div className={styles.gamesGrid}>
          {filteredGames.map(game => (
            <GameCard
              key={game.id}
              game={game}
              onClick={() => setModalGame(game)}
            />
          ))}
        </div>
      </section>

      {modalGame && (
        <GameModal game={modalGame} onClose={() => setModalGame(null)} />
      )}

      <footer className={styles.footer}>
        <p>Made with ❤️ for <strong>Unstuck Labs</strong> founders</p>
        <p className={styles.footerSub}>Keep building. Stay unstuck.</p>
      </footer>
    </main>
  );
}
