import ScrollReveal from './ScrollReveal';

export const experiences = [
  {
    title: 'OCI Infrastructure Engineer',
    company: 'Zone Trading Company — Saudi Arabia (Remote)',
    duration: 'May 2025 – Present',
    responsibilities: [
      'Design and operate secure VCN architectures — subnets, route tables, security lists and NSGs — for enterprise OCI environments',
      'Deploy and maintain OCI Load Balancers and Bastion services for high availability and secure access',
      'Implement OCI security controls — IAM policies, Cloud Guard, Security Zones and Web Application Firewall',
      'Support hybrid connectivity over Site-to-Site IPSec VPN, and manage Block, File and Object Storage alongside OS Management Hub patching',
      'Contributed to a Saudi enterprise OCI implementation: compartments, secure VCN, public and private subnets, routing and load balancers',
    ],
  },
  {
    title: 'IT & Database Administration Intern',
    company: 'RALY (IT) — Egypt',
    duration: 'Nov 2024 – Apr 2025',
    responsibilities: [
      'Completed CompTIA ITF+, A+, N+, Security+, and Linux+ courses',
      'Gained hands-on experience with SQL, PL/SQL, and Oracle DBA fundamentals',
      'Assisted in basic database administration tasks including installation, user management, and backup concepts',
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 px-4 relative z-10">
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal>
          <h2 className="section-title">Professional Experience</h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="card-base">
            <div className="space-y-10">
              {experiences.map((exp, index) => (
                <div key={index} className="relative md:border-l-2 md:border-primary md:pl-6">
                  <div className="hidden md:block absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-primary" />
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-[17px] font-semibold text-foreground">{exp.title}</h3>
                      <p className="text-muted-foreground italic text-[15px]">{exp.company}</p>
                    </div>
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full self-start">
                      {exp.duration}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-[1.65] text-muted-foreground">
                        <span className="text-accent font-bold mt-1 leading-none" aria-hidden="true">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ExperienceSection;
