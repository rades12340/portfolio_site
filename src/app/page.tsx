import Image from "next/image";
import { NavBar } from "@/components/NavBar/NavBar";
import {
  Button,
  Card,
  Heading,
  Highlight,
  Section,
  Stat,
  StatGroup,
  Tag,
  TagList,
  Text,
} from "@/components/ui";
import { personalInfo, projects, skills, writing } from "../data";
import styles from "./page.module.css";

/** "2026-09" → "Sep 2026" */
function formatMonth(yearMonth: string) {
  const [year, month] = yearMonth.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <div className="bg-gradient" />

      <NavBar logo="RS.DEV" links={navLinks} />

      <main>
        <section className={styles.hero}>
          <Heading as="h1">
            Building <Highlight>Digital</Highlight> Experiences
          </Heading>
          <Text variant="lead" className={styles.heroLead}>
            {personalInfo.bio}
          </Text>
          <div className={styles.heroCta}>
            <Button href="#projects">View Projects</Button>
            <Button href="#contact" variant="secondary">
              Get in Touch
            </Button>
          </div>
        </section>

        <Section id="about" title="About Me">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <Text>
                I&apos;m <strong>{personalInfo.name}</strong>, a{" "}
                {personalInfo.role} ({personalInfo.location}). I specialize in
                turning complex problems into simple, beautiful, and intuitive
                designs.
              </Text>
              <Text>
                My approach combines technical proficiency with a keen eye for
                design, ensuring that every project I work on is not only
                functional but also visually compelling.
              </Text>
            </div>
            <TagList>
              {skills.map((skill) => (
                <Tag key={skill.name}>{skill.name}</Tag>
              ))}
            </TagList>
          </div>
        </Section>

        <Section id="projects" title="Featured Projects">
          <div className={styles.projectsGrid}>
            {projects.map((project) => (
              <Card
                key={project.slug}
                interactive
                className={styles.projectCard}
              >
                <Card.Media>
                  <Image src={project.image} alt={project.title} fill />
                </Card.Media>
                <Card.Body>
                  <Text variant="muted" className={styles.projectMeta}>
                    {project.year} · {project.role}
                  </Text>
                  <Heading as="h3">{project.title}</Heading>
                  <Text
                    variant="muted"
                    clamp={3}
                    className={styles.projectDescription}
                  >
                    {project.tagline}
                  </Text>
                  <TagList gap="sm" className={styles.projectTech}>
                    {project.tech.map((t) => (
                      <Tag key={t} variant="neutral">
                        {t}
                      </Tag>
                    ))}
                  </TagList>
                  <StatGroup className={styles.projectStats}>
                    {project.results.map((r) => (
                      <Stat key={r.label} value={r.value} label={r.label} />
                    ))}
                  </StatGroup>
                  <Button href={project.link} variant="secondary" size="sm">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="writing" title="Writing">
          <ul className={styles.writingList}>
            {writing.map((post) => (
              <li key={post.title} className={styles.writingItem}>
                <a href={post.href}>
                  <span>{post.title}</span>
                  <time dateTime={post.date} className={styles.writingDate}>
                    {formatMonth(post.date)}
                  </time>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Let's Connect" centered>
          <Text>
            Interested in working together or just want to say hi? My inbox is
            always open.
          </Text>
          <div className={styles.contactRow}>
            <Button href={`mailto:${personalInfo.email}`}>Say Hello</Button>
          </div>
          <div className={styles.contactRow}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              LinkedIn
            </a>
          </div>
        </Section>
      </main>

      <footer className={styles.footer}>
        <p>
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights
          reserved.
        </p>
      </footer>
    </>
  );
}
