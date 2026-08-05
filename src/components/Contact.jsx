import Reveal from './Reveal'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <Reveal className="contact__inner">
          <p className="contact__eyebrow">$ echo $CONTACT</p>
          <h2 className="contact__title">Let's talk data</h2>
          <p className="contact__body">
            Open to Senior Data Engineer and Analytics Engineer roles. Based in Allen, TX.
            The fastest way to reach me is email.
          </p>
          <div className="contact__actions">
            <a href="mailto:devashish3495@gmail.com" className="contact__btn contact__btn--primary">
              devashish3495@gmail.com
            </a>
          </div>
          <div className="contact__links">
            <a href="https://github.com/Devashish4444" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/devashish-bhadoria" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="/resume.pdf">Resume</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
