import { footer as content } from '../../data/content';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copyright}>{content.copyright}</p>
      </div>
    </footer>
  );
}
