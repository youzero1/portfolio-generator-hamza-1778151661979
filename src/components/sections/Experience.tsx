import { Briefcase, Calendar } from 'lucide-react';
import styles from './Experience.module.css';

type ExperienceItem = {
  id: number;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
};

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      id: 1,
      title: 'Senior Full-Stack Developer',
      company: 'Tech Innovations Inc.',
      location: 'San Francisco, CA',
      period: 'Jan 2022 - Present',
      description: [
        'Led development of microservices architecture serving 1M+ users',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
        'Mentored team of 5 junior developers in React and TypeScript best practices',
      ],
    },
    {
      id: 2,
      title: 'Full-Stack Developer',
      company: 'Digital Solutions Ltd.',
      location: 'New York, NY',
      period: 'Mar 2020 - Dec 2021',
      description: [
        'Built responsive web applications using React, Node.js, and PostgreSQL',
        'Collaborated with design team to implement pixel-perfect UI components',
        'Optimized application performance resulting in 40% faster load times',
      ],
    },
    {
      id: 3,
      title: 'Frontend Developer',
      company: 'Creative Web Agency',
      location: 'Boston, MA',
      period: 'Jun 2018 - Feb 2020',
      description: [
        'Developed interactive user interfaces for e-commerce platforms',
        'Implemented responsive designs and ensured cross-browser compatibility',
        'Worked with RESTful APIs and integrated third-party services',
      ],
    },
  ];

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Work Experience</h2>
          <div className={styles.divider}></div>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={exp.id} className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <div className={styles.markerDot}></div>
                {index < experiences.length - 1 && <div className={styles.markerLine}></div>}
              </div>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.titleSection}>
                    <Briefcase size={20} className={styles.icon} />
                    <div>
                      <h3 className={styles.jobTitle}>{exp.title}</h3>
                      <p className={styles.company}>{exp.company}</p>
                    </div>
                  </div>
                  <div className={styles.meta}>
                    <div className={styles.metaItem}>
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
                <p className={styles.location}>{exp.location}</p>
                <ul className={styles.descriptionList}>
                  {exp.description.map((item, idx) => (
                    <li key={idx} className={styles.descriptionItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}