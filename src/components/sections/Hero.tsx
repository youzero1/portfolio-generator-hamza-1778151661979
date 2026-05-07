import { ArrowDown } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const handleScrollDown = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeText}>Welcome to my portfolio</span>
          </div>
          
          <h1 className={styles.title}>
            Hi, I'm <span className={styles.highlight}>John Doe</span>
          </h1>
          
          <p className={styles.subtitle}>
            Full-Stack Developer & UI/UX Enthusiast
          </p>
          
          <p className={styles.description}>
            I create beautiful, performant web applications that solve real problems. 
            Passionate about clean code, intuitive design, and delivering exceptional user experiences.
          </p>
          
          <div className={styles.actions}>
            <a href="#contact" className={styles.primaryButton}>
              Get In Touch
            </a>
            <a href="#projects" className={styles.secondaryButton}>
              View My Work
            </a>
          </div>
          
          <button 
            className={styles.scrollButton}
            onClick={handleScrollDown}
            aria-label="Scroll to content"
          >
            <ArrowDown className={styles.scrollIcon} size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}