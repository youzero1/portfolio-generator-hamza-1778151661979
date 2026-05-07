import { Code2, Palette, Zap } from 'lucide-react';
import styles from './About.module.css';

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code that stands the test of time',
    },
    {
      icon: Palette,
      title: 'Design Focus',
      description: 'Creating intuitive interfaces that users love to interact with',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing for speed and efficiency in every project',
    },
  ];

  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>About Me</h2>
          <div className={styles.divider}></div>
        </div>

        <div className={styles.content}>
          <div className={styles.textContent}>
            <p className={styles.paragraph}>
              I'm a passionate full-stack developer with over 5 years of experience building
              web applications that make a difference. My journey in tech started with a
              curiosity about how things work, and has evolved into a career focused on
              creating elegant solutions to complex problems.
            </p>
            <p className={styles.paragraph}>
              I specialize in React, TypeScript, and Node.js, with a keen eye for design
              and user experience. When I'm not coding, you'll find me exploring new
              technologies, contributing to open-source projects, or sharing knowledge
              with the developer community.
            </p>
          </div>

          <div className={styles.highlights}>
            {highlights.map((item) => {
              const IconComponent = item.icon;
              return (
                <div key={item.title} className={styles.highlightCard}>
                  <div className={styles.iconWrapper}>
                    <IconComponent size={24} className={styles.icon} />
                  </div>
                  <h3 className={styles.highlightTitle}>{item.title}</h3>
                  <p className={styles.highlightDescription}>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}