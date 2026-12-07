import ScrollReveal from './ScrollReveal';

export const skillCategories = [
  {
    name: 'Cloud',
    skills: [
      'OCI Compute',
      'OCI Storage',
      'Load Balancers',
      'Bastion',
      'VCN Design',
      'IAM Policies',
      'Cloud Guard',
      'Security Zones',
      'WAF',
      'OS Management Hub',
    ],
  },
  {
    name: 'Networking & Security',
    skills: [
      'VCN',
      'Subnets',
      'Route Tables',
      'Security Lists',
      'NSGs',
      'Site-to-Site VPN (IPSec)',
      'OSPF',
      'Firewalls',
    ],
  },
  {
    name: 'Systems & Tools',
    skills: ['Linux', 'Oracle Linux', 'SQL / PL-SQL', 'VMware', 'VirtualBox', 'OCI Console', 'MobaXterm'],
  },
];

export const totalSkills = skillCategories.reduce((n, c) => n + c.skills.length, 0);

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 px-4 relative z-10">
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal>
          <h2 className="section-title">Skills</h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="card-base">
            <div className="grid md:grid-cols-2 gap-8 md:gap-10">
              {skillCategories.map((category, catIndex) => (
                <div key={category.name} className={catIndex === 2 ? 'md:col-span-2' : ''}>
                  <h3 className="text-primary font-semibold mb-4 text-left text-[15px]">{category.name}</h3>
                  <div className="flex flex-wrap justify-start gap-2">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-badge text-[13px]">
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
