import styles from './CategoryFilter.module.css';

interface Category {
  id: string;
  label: string;
  emoji: string;
}

interface CategoryFilterProps {
  categories: Category[];
  selected: string;
  onChange: (id: string) => void;
}

export default function CategoryFilter({ categories, selected, onChange }: CategoryFilterProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.filters}>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`${styles.filter} ${selected === cat.id ? styles.active : ''}`}
            onClick={() => onChange(cat.id)}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
