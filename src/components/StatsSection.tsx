import { Award, Briefcase, Calendar, Code } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import ScrollReveal from './ScrollReveal';
import { totalSkills } from './SkillsSection';
import { certs } from './CertificationsSection';
import { experiences } from './ExperienceSection';

// Career start: May 2025, matching the CV and the Experience section.
const CAREER_START = new Date(2025, 4, 1);
const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;
const yearsExperience = Math.max(1, Math.floor((Date.now() - CAREER_START.getTime()) / MS_PER_YEAR));

// Every number comes from the content itself, so it can't drift out of sync.
const stats = [
  { icon: Calendar, value: yearsExperience, suffix: '+', label: 'Years Experience' },
  { icon: Award, value: certs.length, suffix: '', label: 'Certifications' },
  { icon: Briefcase, value: experiences.length, suffix: '', label: 'Companies' },
  { icon: Code, value: totalSkills, suffix: '', label: 'Skills' },
];

const StatsSection = () => {
  return (
    <section className="py-16 px-4 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="card-base text-center py-8">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-primary" size={28} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
