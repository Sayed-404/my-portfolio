import { Mail, Linkedin, Github, Download } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const CV_URL = `${import.meta.env.BASE_URL}cv/Sayed-Mohamed-Sayed-CV.pdf`;

const ghostButton =
  'inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-transparent text-foreground border border-border rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 px-4 relative z-10">
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal>
          <h2 className="section-title">Get In Touch</h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="card-base text-center">
            <p className="text-muted-foreground mb-5 text-[15px] leading-[1.65]">
              Open to cloud and infrastructure roles. Email or LinkedIn both reach me directly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-6 mb-7">
              <a
                href="mailto:sayedmohamedmahran@gmail.com"
                className="select-all text-[15px] text-foreground hover:text-primary transition-colors duration-200"
              >
                sayedmohamedmahran@gmail.com
              </a>
              <span className="hidden sm:inline text-border" aria-hidden="true">|</span>
              <a
                href="tel:+201114508182"
                className="select-all text-[15px] text-foreground hover:text-primary transition-colors duration-200"
              >
                +20 111 450 8182
              </a>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3">
              <a
                href="mailto:sayedmohamedmahran@gmail.com"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/80 transition-all duration-300"
              >
                <Mail size={18} />
                Send Email
              </a>
              <a
                href="https://www.linkedin.com/in/sayed404/"
                target="_blank"
                rel="noopener noreferrer"
                className={ghostButton}
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Sayed-404"
                target="_blank"
                rel="noopener noreferrer"
                className={ghostButton}
              >
                <Github size={18} />
                GitHub
              </a>
              <a href={CV_URL} download="Sayed-Mohamed-Sayed-CV.pdf" className={ghostButton}>
                <Download size={18} />
                Download CV
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;
