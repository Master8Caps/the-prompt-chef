import { Check } from '../../assets/icons';
import { hero as content } from '../../data/content';
import { EmailCapture } from '../shared/EmailCapture/EmailCapture';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background decoration */}
      <div className={`${styles.decoRing} ${styles.decoRing1}`} />
      <div className={`${styles.decoRing} ${styles.decoRing2}`} />
      <div className={`${styles.decoDot} ${styles.decoDot1}`} />
      <div className={`${styles.decoDot} ${styles.decoDot2}`} />
      <div className={`${styles.decoDot} ${styles.decoDot3}`} />

      <div className={styles.container}>
        {/* Left: copy + CTA */}
        <div className={styles.content}>
          <span className={styles.badge}>{content.badge}</span>

          <h1 className={styles.headline}>
            Stop guessing.
            <br />
            Start prompting
            <br />
            <span className={styles.headlineAccent}>like a chef.</span>
          </h1>

          <p className={styles.subheadline}>{content.subheadline}</p>

          <ul className={styles.bullets}>
            {content.bullets.map((bullet, i) => (
              <li key={i} className={styles.bullet}>
                <Check size={20} className={styles.bulletIcon} />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className={styles.emailWrapper}>
            <EmailCapture microcopy={content.microcopy} />
          </div>

          <div className={styles.socialProof}>
            <div className={styles.avatarStack}>
              <div className={`${styles.avatar} ${styles.avatar1}`}>JK</div>
              <div className={`${styles.avatar} ${styles.avatar2}`}>ML</div>
              <div className={`${styles.avatar} ${styles.avatar3}`}>AS</div>
              <div className={`${styles.avatar} ${styles.avatar4}`}>+</div>
            </div>
            <span className={styles.socialText}>
              <span className={styles.socialTextBold}>2,400+</span> creators already cooking
            </span>
          </div>
        </div>

        {/* Right: cookbook hero image */}
        <div className={styles.visual}>
          <div className={styles.imageWrapper}>
            {/* Glow effect */}
            <div className={styles.glow} />

            {/* Cookbook cover */}
            <div className={styles.book}>
              <div className={styles.bookContent}>
                <div className={styles.bookIconRow}>
                  <div className={styles.bookIconCircle}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2C9.5 2 7.3 3.2 6.2 5.1 5.1 4.6 3.8 5 3 6c-.9 1.1-.8 2.7.1 3.7.5.5.6 1.1.4 1.8-.2.5-.3 1-.3 1.5 0 1.2.6 2.2 1.5 2.8.2.1.3.3.3.5V18h14v-1.7c0-.2.1-.4.3-.5.9-.6 1.5-1.6 1.5-2.8 0-.5-.1-1-.3-1.5-.2-.7-.1-1.3.4-1.8.9-1 1-2.6.1-3.7-.8-1-2.1-1.4-3.2-.9C15.7 3.2 14.5 2 12 2z"/>
                      <rect x="5" y="18" width="14" height="2" rx="1"/>
                      <rect x="6" y="20.5" width="12" height="1.5" rx=".75" opacity="0.6"/>
                    </svg>
                  </div>
                  <span className={styles.bookLabel}>The Prompt Chef</span>
                </div>

                <h3 className={styles.bookTitle}>
                  The Prompt
                  <br />
                  <span className={styles.bookTitleAccent}>Cookbook</span>
                </h3>

                <div className={styles.bookDivider} />

                <p className={styles.bookSubtitle}>
                  50 battle-tested prompt recipes for social posts, images &amp; videos that actually work.
                </p>
              </div>

              <div className={styles.bookFooter}>
                <span className={styles.bookRecipeCount}>50 recipes</span>
                <span className={styles.bookVersion}>v1.0 · 2025</span>
              </div>

              <div className={styles.bookStripe} />
            </div>

            {/* Floating recipe cards */}
            <div className={`${styles.floatingCard} ${styles.floatingCard1}`}>
              <span className={styles.floatingEmoji}>🔥</span>
              <div className={styles.floatingMeta}>
                <span className={styles.floatingTitle}>Viral Hook Generator</span>
                <span className={styles.floatingLabel}>Social Copy · Recipe #01</span>
              </div>
            </div>

            <div className={`${styles.floatingCard} ${styles.floatingCard2}`}>
              <span className={styles.floatingEmoji}>🎨</span>
              <div className={styles.floatingMeta}>
                <span className={styles.floatingTitle}>Product Hero Shot</span>
                <span className={styles.floatingLabel}>Image · Recipe #13</span>
              </div>
            </div>

            <div className={`${styles.floatingCard} ${styles.floatingCard3}`}>
              <span className={styles.floatingEmoji}>🎬</span>
              <div className={styles.floatingMeta}>
                <span className={styles.floatingTitle}>30-Second Reel</span>
                <span className={styles.floatingLabel}>Video · Recipe #22</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
