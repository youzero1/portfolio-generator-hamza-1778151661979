import { Mail, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'john@example.com',
      link: 'mailto:john@example.com',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'San Francisco, CA',
      link: null,
    },
  ];

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Get In Touch</h2>
          <div className={styles.divider}></div>
          <p className={styles.subtitle}>
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.infoSection}>
            {contactInfo.map((info) => {
              const IconComponent = info.icon;
              const content = (
                <div className={styles.infoCard}>
                  <div className={styles.iconWrapper}>
                    <IconComponent size={24} className={styles.icon} />
                  </div>
                  <div>
                    <h3 className={styles.infoTitle}>{info.title}</h3>
                    <p className={styles.infoValue}>{info.value}</p>
                  </div>
                </div>
              );

              if (info.link) {
                return (
                  <a
                    key={info.title}
                    href={info.link}
                    className={styles.infoLink}
                  >
                    {content}
                  </a>
                );
              }

              return <div key={info.title}>{content}</div>;
            })}
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="Your name"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="your.email@example.com"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className={styles.textarea}
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <button type="submit" className={styles.submitButton}>
              <Send size={20} />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}