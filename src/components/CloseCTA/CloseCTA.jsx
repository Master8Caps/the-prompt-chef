import { closeCta as content } from '../../data/content';
import { useInView } from '../../hooks/useInView';
import { classNames } from '../../utils/classNames';
import { EmailCapture } from '../shared/EmailCapture/EmailCapture';
import styles from './CloseCTA.module.css';

export function CloseCTA() {
  const [ref, isVisible] = useInView();

  return (
    <section id="close-cta" className={styles.section}>
      <div
        ref={ref}
        className={classNames(
          styles.container,
          'animate-on-scroll',
          isVisible && 'is-visible'
        )}
      >
        <h2 className={styles.headline}>{content.headline}</h2>
        <p className={styles.subheadline}>{content.subheadline}</p>
        <div className={styles.emailWrapper}>
          <EmailCapture
            variant="dark"
            microcopy={content.microcopy}
            centered
          />
        </div>
      </div>
    </section>
  );
}
