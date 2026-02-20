import { classNames } from '../../../utils/classNames';
import styles from './Badge.module.css';

export function Badge({
  children,
  variant = 'accent',
  numbered = false,
  className,
}) {
  return (
    <span
      className={classNames(
        styles.badge,
        styles[variant],
        numbered && styles.numbered,
        className
      )}
    >
      {children}
    </span>
  );
}
