import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";

const credentials = [
  {
    title: "Salesforce Certified Agentforce Specialist",
    issuer: "Salesforce",
    highlight: true,
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
  },
  {
    title: "Hashgraph Developer",
    issuer: "Hedera / The Hashgraph Association",
  },
  {
    title: "Industry 4.0 & IIoT",
    issuer: "NPTEL",
  },
  {
    title: "Getting Started with AI",
    issuer: "IBM SkillsBuild",
  },
  {
    title: "AI for All",
    issuer: "Intel",
  },
  {
    title: "Java Spoken Tutorial",
    issuer: "Spoken Tutorial Project, IIT Bombay",
  },
  {
    title: "Data Visualization",
    issuer: "Infosys Springboard",
  },
  {
    title: "Blockchain Bootcamp",
    issuer: "Bharat Blockchain Network",
  },
  {
    title: "Deloitte Data Analytics Job Simulation",
    issuer: "Deloitte via Forage",
  },
  {
    title: "TCS iON Career Edge – Young Professional",
    issuer: "TCS iON",
  },
];

export const CertificationsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Learning & Credentials</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">Certifications & Courses</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Selected credentials and learning programs shared in my professional profile.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((credential, index) => (
            <motion.article
              key={credential.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.35) }}
              className={`flex items-start gap-4 rounded-2xl border p-5 transition-colors hover:border-primary/40 ${
                credential.highlight ? "border-primary/40 bg-primary/5" : "border-border bg-background/50"
              }`}
            >
              <span className="rounded-xl bg-primary/10 p-3 text-primary">
                {credential.highlight ? <BadgeCheck className="h-5 w-5" /> : <Award className="h-5 w-5" />}
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold leading-snug">{credential.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{credential.issuer}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};