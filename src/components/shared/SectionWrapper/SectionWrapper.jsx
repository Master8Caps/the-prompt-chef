import { useInView } from '../../../hooks/useInView';
import { classNames } from '../../../utils/classNames';
import styles from './SectionWrapper.module.css';

export function SectionWrapper({
  id,
  children,
  badge,
  headline,
  subheadline,
  variant = 'default',
  className,
}) {
  const [ref, isVisible] = useInView();

  return (
    <section
      id={id}
      className={classNames(
        styles.section,
        variant === 'alt' && styles.alt,
        variant === 'dark' && styles.dark,
        className
      )}
    >
      <div className={styles.container}>
        {(badge || headline || subheadline) && (
          <div
            ref={ref}
            className={classNames(
              styles.header,
              'animate-on-scroll',
              isVisible && 'is-visible'
            )}
          >
            {badge && <span className={styles.badge}>{badge}</span>}
            {headline && <h2 className={styles.headline}>{headline}</h2>}
            {subheadline && (
              <p className={styles.subheadline}>{subheadline}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
