import ScrollReveal from './ScrollReveal';

const skillCategories = [
  {
    name: 'Cloud',
    skills: ['OCI Compute', 'OCI Storage', 'Load Balancers', 'VCN Design', 'IAM Policies'],
  },
  {
    name: 'Networking & Security',
    skills: ['Networking', 'Firewalls', 'Security', 'Cloud Guard'],
  },
  {
    name: 'Programming & Tools',
    skills: ['Linux', 'SQL', 'Python', 'Virtualization'],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 px-4 relative z-10">
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal>
          <h2 className="section-title">Skills</h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="card-base">
            <div className="grid md:grid-cols-2 gap-10">
              {skillCategories.map((category, catIndex) => (
                <div key={category.name} className={catIndex === 2 ? 'md:col-span-2' : ''}>
                  <h3 className="text-primary font-semibold mb-5 text-center">{category.name}</h3>
                  <div className="flex flex-wrap justify-center gap-3">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-badge px-3 py-1.5 text-xs md:px-4 md:py-2 md:text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default SkillsSection;
