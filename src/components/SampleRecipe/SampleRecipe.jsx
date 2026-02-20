import { sampleRecipe as content } from '../../data/content';
import { useInView } from '../../hooks/useInView';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { classNames } from '../../utils/classNames';
import styles from './SampleRecipe.module.css';

export function SampleRecipe() {
  const [headerRef, headerVisible] = useInView();
  const [cardRef, cardVisible] = useInView({ threshold: 0.1 });
  const scrollTo = useSmoothScroll();

  return (
    <section id="sample-recipe" className={styles.section}>
      <div className={styles.container}>
        <div
          ref={headerRef}
          className={classNames(
            styles.header,
            'animate-on-scroll',
            headerVisible && 'is-visible'
          )}
        >
          <span className={styles.badge}>{content.badge}</span>
        </div>

        <div
          ref={cardRef}
          className={classNames(
            styles.card,
            'animate-on-scroll',
            cardVisible && 'is-visible'
          )}
        >
          <div className={styles.cardHeader}>
            <div className={styles.meta}>
              <span className={styles.metaTag}>{content.category}</span>
              <span className={styles.metaNumber}>{content.recipeNumber}</span>
            </div>
            <h3 className={styles.cardTitle}>{content.headline}</h3>
            <p className={styles.cardIntro}>{content.intro}</p>
          </div>

          <div className={styles.promptBlock}>
            <div className={styles.prompt}>
              <span className={styles.promptLabel}>Prompt</span>
              {'\n'}{content.prompt}
            </div>
            <div className={styles.blurred}>
              {content.blurredPrompt}
            </div>
            <div className={styles.blurOverlay}>
              <button
                className={styles.unlockBtn}
                onClick={() => scrollTo('close-cta')}
              >
                Get the full recipe →
              </button>
            </div>
          </div>

          <div className={styles.cardFooter}>
            <p className={styles.variationsLabel}>Variations</p>
            <div className={styles.variations}>
              {content.variations.map((tag) => (
                <span key={tag} className={styles.variationTag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
