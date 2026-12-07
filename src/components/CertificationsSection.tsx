import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

type Issuer = 'oracle' | 'cisco' | 'comptia';
type Cert = { title: string; url: string | null; issuer: Issuer };

export const certs: Cert[] = [
  {
    title: 'Oracle Cloud Infrastructure 2025 Networking Professional',
    url: 'https://drive.google.com/file/d/1A-EuQgMsHSFqLLFKHQ7RV4YWtDQRtXiJ/view?usp=drive_link',
    issuer: 'oracle',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Architect Associate',
    url: 'https://drive.google.com/file/d/1T5BcpY9g1CUC0aZs7roct0IZYwhGRm5I/view?usp=drive_link',
    issuer: 'oracle',
  },
  {
    title: 'Cisco CCNA',
    url: 'https://drive.google.com/file/d/1SydMgXHYGtwe0WXZzNsQiLmfnI9-PzIj/view?usp=drive_link',
    issuer: 'cisco',
  },
  {
    title: 'CompTIA Network+',
    url: 'https://drive.google.com/file/d/13fdSQIQjdlSg3g4lC_K1ogYlzImDrLmY/view?usp=drive_link',
    issuer: 'comptia',
  },
  {
    title: 'Cisco CyberOps Associate',
    url: 'https://drive.google.com/file/d/11N14NCVvEvP5mgkJSLeBq-gw3rx1LUsb/view?usp=drive_link',
    issuer: 'cisco',
  },
  {
    title: 'Oracle Data Platform 2025 Foundations Associate',
    url: 'https://drive.google.com/file/d/1-7WSCWQpfcK708lsq7MlRifymE2uYqiW/view?usp=sharing',
    issuer: 'oracle',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 AI Foundations Associate',
    url: 'https://drive.google.com/file/d/18S33uOh0eNI-pAyQr7eg6ZDSS3hJQsnv/view?usp=drive_link',
    issuer: 'oracle',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Foundations Associate',
    url: 'https://drive.google.com/file/d/1cB6_9C0Q6UlFccuMUDD0lDeOKVJEHUtB/view?usp=drive_link',
    issuer: 'oracle',
  },
  {
    title: 'Cisco Cybersecurity',
    url: 'https://drive.google.com/file/d/1WX3tucdEt2AKtDB9t2-ctRhrzIKw0G7U/view?usp=drive_link',
    issuer: 'cisco',
  },
  {
    title: 'Oracle Linux Administration',
    url: null,
    issuer: 'oracle',
  },
];

const ISSUER_TEXT: Record<Issuer, string> = { oracle: 'ORACLE', cisco: 'cisco', comptia: 'CompTIA' };

const IssuerWord = ({ issuer, className = '' }: { issuer: Issuer; className?: string }) => (
  <span className={`font-bold leading-none ${className}`}>{ISSUER_TEXT[issuer]}</span>
);

const CSS = `
.cf-grid{display:grid;grid-template-columns:1fr;gap:12px}
@media(min-width:640px){.cf-grid{grid-template-columns:1fr 1fr}}
.cf-card{position:relative;display:flex;align-items:center;gap:12px;border-radius:16px;padding:14px 16px;
  border:1px solid rgba(148,163,184,.22);background:rgba(148,163,184,.06);
  opacity:0;transform:translateY(24px);
  transition:opacity .65s cubic-bezier(.22,1,.36,1),transform .65s cubic-bezier(.22,1,.36,1),box-shadow .4s ease,border-color .3s ease,background-color .3s ease}
.cf-card.cf-in{opacity:1;transform:none}
.cf-card:hover{transform:translateY(-4px);border-color:transparent;background:rgba(129,140,248,.09);
  box-shadow:0 20px 45px -20px rgba(99,102,241,.65)}
.cf-static:hover{transform:none;border-color:rgba(148,163,184,.22);background:rgba(148,163,184,.06);box-shadow:none}
@property --cfang{syntax:"<angle>";inherits:false;initial-value:0deg}
.cf-glow{position:absolute;inset:0;border-radius:16px;padding:1.5px;pointer-events:none;opacity:0;transition:opacity .3s ease;
  background:conic-gradient(from var(--cfang,0deg),rgba(129,140,248,0) 0deg,rgba(165,180,252,1) 40deg,#22d3ee 95deg,rgba(129,140,248,0) 165deg,rgba(129,140,248,0) 360deg);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask-composite:exclude}
.cf-card:hover .cf-glow{opacity:1;animation:cfspin 2.8s linear infinite}
@keyframes cfspin{to{--cfang:360deg}}
.cf-sheen{position:absolute;inset:0;border-radius:16px;pointer-events:none;
  background:linear-gradient(115deg,rgba(255,255,255,0) 32%,rgba(255,255,255,.10) 47%,rgba(255,255,255,0) 62%);
  background-size:260% 100%;background-position:130% 0;transition:background-position .95s ease}
.cf-card:hover .cf-sheen{background-position:-30% 0}
.cf-logo{position:relative;flex:0 0 auto;width:46px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;
  background:rgba(129,140,248,.16);color:#c7d2fe;transition:transform .4s ease,background-color .3s ease}
.cf-card:hover .cf-logo{transform:scale(1.08);background:rgba(129,140,248,.26)}
/* light mode: cards need a real border, a white surface and darker marks */
.light .cf-card{border-color:hsl(215 24% 82%);background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.05)}
.light .cf-card:hover{border-color:transparent;background:#fff;box-shadow:0 20px 45px -22px rgba(49,46,129,.45)}
.light .cf-static:hover{border-color:hsl(215 24% 82%);background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.05)}
.light .cf-logo{background:rgba(55,48,163,.10);color:#312e81}
.light .cf-card:hover .cf-logo{background:rgba(55,48,163,.16)}
.light .cf-sheen{display:none}
.light .cf-card svg{color:hsl(215 25% 38%)}
.light .cf-card:hover svg{color:hsl(231 72% 42%)}
@media(prefers-reduced-motion:reduce){
  .cf-card{opacity:1;transform:none;transition:none}
  .cf-card:hover{transform:none}
  .cf-card:hover .cf-glow{animation:none;opacity:0}
  .cf-sheen{display:none}
  .cf-card:hover .cf-logo{transform:none}
}
`;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CertificationsSection = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const el = gridRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);

    // Safety net: if the grid is on screen and the observer never fires,
    // reveal the cards anyway so they can never stay stuck invisible.
    const safetyTimer = window.setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) setInView(true);
    }, 1500);

    return () => {
      io.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <section id="certifications" className="py-20 px-4 relative z-10">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal>
          <h2 className="section-title">Certifications</h2>
        </ScrollReveal>
        <p className="mt-2 mb-8 text-sm text-muted-foreground">
          10 certifications · Oracle Cloud Infrastructure, Cisco, CompTIA
        </p>
        <div ref={gridRef} className="cf-grid">
          {certs.map((c, i) => {
            const body = (
              <>
                <span className="cf-glow" aria-hidden="true" />
                <span className="cf-sheen" aria-hidden="true" />
                <span className="cf-logo">
                  <IssuerWord issuer={c.issuer} className="text-[8px]" />
                </span>
                <span className="min-w-0 flex-1 text-[13.5px] font-medium leading-snug text-foreground">
                  {c.title}
                </span>
                {c.url && (
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-muted-foreground/50 transition-all duration-300 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </>
            );
            const cls = `cf-card group ${inView ? 'cf-in' : ''}`;
            return c.url ? (
              <a
                key={c.title}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cls}
                style={{ transitionDelay: `${i * 65}ms` }}
                aria-label={`View ${c.title} certificate`}
              >
                {body}
              </a>
            ) : (
              <div key={c.title} className={`${cls} cf-static`} style={{ transitionDelay: `${i * 65}ms` }}>
                {body}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
