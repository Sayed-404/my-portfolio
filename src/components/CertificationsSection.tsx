import { Cloud, Shield, Network, Database, Server, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const primaryCerts = [
  { title: 'Oracle Cloud Infrastructure 2025 Networking Professional', url: 'https://drive.google.com/file/d/1A-EuQgMsHSFqLLFKHQ7RV4YWtDQRtXiJ/view?usp=drive_link', icon: Network },
  { title: 'Oracle Cloud Infrastructure 2025 Architect Associate', url: 'https://drive.google.com/file/d/1T5BcpY9g1CUC0aZs7roct0IZYwhGRm5I/view?usp=drive_link', icon: Cloud },
  { title: 'Cisco CCNA', url: 'https://drive.google.com/file/d/1SydMgXHYGtwe0WXZzNsQiLmfnI9-PzIj/view?usp=drive_link', icon: Network },
  { title: 'CompTIA Network+', url: 'https://drive.google.com/file/d/13fdSQIQjdlSg3g4lC_K1ogYlzImDrLmY/view?usp=drive_link', icon: Network },
  { title: 'CompTIA Security+', url: 'https://drive.google.com/file/d/11N14NCVvEvP5mgkJSLeBq-gw3rx1LUsb/view?usp=drive_link', icon: Shield },
];

const additionalCerts = [
  { title: 'Oracle Data Platform 2025 Foundations Associate', url: 'https://drive.google.com/file/d/1-7WSCWQpfcK708lsq7MlRifymE2uYqiW/view?usp=sharing', icon: Database },
  { title: 'Oracle Cloud Infrastructure 2025 AI Foundations Associate', url: 'https://drive.google.com/file/d/18S33uOh0eNI-pAyQr7eg6ZDSS3hJQsnv/view?usp=drive_link', icon: Cloud },
  { title: 'Oracle Cloud Infrastructure 2025 Foundations Associate', url: 'https://drive.google.com/file/d/1cB6_9C0Q6UlFccuMUDD0lDeOKVJEHUtB/view?usp=drive_link', icon: Cloud },
  { title: 'Oracle Linux Administration', url: null, icon: Server },
];

type Cert = { title: string; url: string | null; icon: typeof Cloud };

const CertRow = ({ cert }: { cert: Cert }) => {
  const Icon = cert.icon;
  const inner = (
    <>
      <Icon size={16} className="cert-row-icon" aria-hidden="true" />
      <span className="cert-row-title">{cert.title}</span>
      {cert.url && <ChevronRight size={15} className="cert-row-chevron" aria-hidden="true" />}
    </>
  );

  return (
    <li className="cert-row">
      {cert.url ? (
        <a
          href={cert.url}
          target="_blank"
          rel="noopener noreferrer"
          className="cert-row-inner"
          aria-label={`View ${cert.title} certificate`}
        >
          {inner}
        </a>
      ) : (
        <span className="cert-row-inner">{inner}</span>
      )}
    </li>
  );
};

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 px-4 relative z-10">
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal>
          <h2 className="section-title">Certifications</h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="card-base">
            <ul className="cert-list md:grid md:grid-cols-2 md:gap-x-10">
              {primaryCerts.map((cert) => (
                <CertRow key={cert.title} cert={cert} />
              ))}
            </ul>

            <p className="cert-group-label">Additional Oracle certifications</p>
            <ul className="cert-list md:grid md:grid-cols-2 md:gap-x-10">
              {additionalCerts.map((cert) => (
                <CertRow key={cert.title} cert={cert} />
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CertificationsSection;
