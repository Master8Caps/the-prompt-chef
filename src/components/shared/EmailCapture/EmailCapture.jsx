import { useState } from 'react';
import { Check } from '../../../assets/icons';
import { classNames } from '../../../utils/classNames';
import styles from './EmailCapture.module.css';

export function EmailCapture({
  microcopy,
  variant = 'default',
  centered = false,
}) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  const isDark = variant === 'dark';

  if (submitted) {
    return (
      <div
        className={classNames(
          styles.wrapper,
          centered && styles.centered,
          isDark && styles.dark
        )}
      >
        <div className={styles.success}>
          <Check size={20} className={styles.successIcon} />
          <span>Check your inbox — the cookbook is on its way!</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={classNames(
        styles.wrapper,
        centered && styles.centered,
        isDark && styles.dark
      )}
    >
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.inputWrapper}>
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
            required
            aria-label="Email address"
          />
        </div>
        <button type="submit" className={styles.submitBtn}>
          Get the Cookbook
        </button>
      </form>
      {microcopy && <p className={styles.microcopy}>{microcopy}</p>}
    </div>
  );
}
