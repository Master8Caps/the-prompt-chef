import { recipeFormat as content } from '../../data/content';
import { useInView } from '../../hooks/useInView';
import { classNames } from '../../utils/classNames';
import { SectionWrapper } from '../shared/SectionWrapper/SectionWrapper';
import styles from './RecipeFormat.module.css';

function FormatItem({ number, emoji, title, subtitle, description, index }) {
  const [ref, isVisible] = useInView();

  return (
    <div
      ref={ref}
      className={classNames(
        styles.item,
        'animate-on-scroll',
        isVisible && 'is-visible'
      )}
      style={{ '--stagger-index': index }}
    >
      <div className={styles.number}>{number}</div>
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <span className={styles.emoji}>{emoji}</span>
          <span className={styles.title}>{title}</span>
        </div>
        <p className={styles.subtitle}>{subtitle}</p>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}

export function RecipeFormat() {
  return (
    <SectionWrapper
      id="recipe-format"
      badge={content.badge}
      headline={content.headline}
      subheadline={content.subheadline}
    >
      <div className={styles.grid}>
        {content.items.map((item, i) => (
          <FormatItem key={item.title} {...item} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
