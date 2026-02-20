import { BookOpen, Sparkles, Shuffle } from '../../assets/icons';
import { whatYouGet as content } from '../../data/content';
import { useInView } from '../../hooks/useInView';
import { classNames } from '../../utils/classNames';
import { SectionWrapper } from '../shared/SectionWrapper/SectionWrapper';
import styles from './WhatYouGet.module.css';

const iconMap = {
  recipe: { Component: BookOpen, className: styles.iconRecipe },
  ingredient: { Component: Sparkles, className: styles.iconIngredient },
  variation: { Component: Shuffle, className: styles.iconVariation },
};

function FeatureCard({ icon, title, description, index }) {
  const [ref, isVisible] = useInView();
  const { Component, className } = iconMap[icon] || iconMap.recipe;

  return (
    <div
      ref={ref}
      className={classNames(
        styles.card,
        'animate-on-scroll',
        isVisible && 'is-visible'
      )}
      style={{ '--stagger-index': index }}
    >
      <div className={classNames(styles.iconWrapper, className)}>
        <Component size={22} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}

export function WhatYouGet() {
  return (
    <SectionWrapper
      id="what-you-get"
      variant="alt"
      badge={content.badge}
      headline={content.headline}
      subheadline={content.subheadline}
    >
      <div className={styles.grid}>
        {content.cards.map((card, i) => (
          <FeatureCard key={card.title} {...card} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
