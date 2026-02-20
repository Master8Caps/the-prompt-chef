import { MessageSquare, Image, Video } from '../../assets/icons';
import { tableOfContents as content } from '../../data/content';
import { useInView } from '../../hooks/useInView';
import { classNames } from '../../utils/classNames';
import { SectionWrapper } from '../shared/SectionWrapper/SectionWrapper';
import styles from './TableOfContents.module.css';

const iconMap = {
  social: { Component: MessageSquare, className: styles.iconSocial },
  image: { Component: Image, className: styles.iconImage },
  video: { Component: Video, className: styles.iconVideo },
};

function ContentColumn({ icon, title, subtitle, items, index }) {
  const [ref, isVisible] = useInView();
  const { Component, className } = iconMap[icon] || iconMap.social;

  return (
    <div
      ref={ref}
      className={classNames(
        styles.column,
        'animate-on-scroll',
        isVisible && 'is-visible'
      )}
      style={{ '--stagger-index': index }}
    >
      <div className={styles.columnHeader}>
        <div className={classNames(styles.columnIcon, className)}>
          <Component size={20} />
        </div>
        <h3 className={styles.columnTitle}>{title}</h3>
      </div>
      <p className={styles.columnSubtitle}>{subtitle}</p>
      <ul className={styles.list}>
        {items.map((item, i) => (
          <li key={i} className={styles.listItem}>
            <span className={styles.itemNumber}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TableOfContents() {
  return (
    <SectionWrapper
      id="table-of-contents"
      variant="alt"
      badge={content.badge}
      headline={content.headline}
      subheadline={content.subheadline}
    >
      <div className={styles.grid}>
        {content.columns.map((col, i) => (
          <ContentColumn key={col.title} {...col} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
