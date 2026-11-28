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
import {
  education,
  experience,
  featuredWork,
  languages,
  personalInfo,
  skillGroups,
  socials,
} from "../data";
import styles from "./page.module.css";

/** "2024-04" → "Apr 2024" */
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
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const yearsInIT = new Date().getFullYear() - personalInfo.experienceSince;
const visibleSocials = socials.filter((s) => s.href);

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
            <Button href="#experience">View Experience</Button>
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
                {personalInfo.role} based in {personalInfo.location}. I&apos;ve
                worked in IT since {personalInfo.experienceSince}, focusing on
                JavaScript, React.js, Node.js, Next.js, Vue.js and AI.
              </Text>
              <Text>
                I&apos;ve delivered for enterprise teams at SAP, Neste, Tesco
                Bank and Howdens Joinery, working across frontend, backend and
                DevOps, and translating business requirements into technical
                solutions in Agile/Scrum teams.
              </Text>
            </div>
            <div className={styles.aboutFacts}>
              <StatGroup>
                <Stat size="lg" value={`${yearsInIT}+`} label="years in IT" />
                <Stat size="lg" value="C1" label="English" />
              </StatGroup>
              <dl className={styles.factList}>
                <div>
                  <dt>Education</dt>
                  <dd>
                    {education.school}, {education.years}
                  </dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>
                    {languages.map((l) => `${l.name} (${l.level})`).join(", ")}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className={styles.skillGroups}>
            {skillGroups.map((group) => (
              <div key={group.category}>
                <Heading as="h3" className={styles.skillCategory}>
                  {group.category}
                </Heading>
                <TagList gap="sm">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </TagList>
              </div>
            ))}
          </div>
        </Section>

        <Section id="work" title="Selected Work">
          <div className={styles.projectsGrid}>
            {featuredWork.map((work) => (
              <Card key={work.title} interactive className={styles.projectCard}>
                <Card.Body>
                  <Text variant="muted" className={styles.projectMeta}>
                    {work.client} · {work.year} · {work.role}
                  </Text>
                  <Heading as="h3">{work.title}</Heading>
                  <Text variant="muted" className={styles.projectDescription}>
                    {work.tagline}
                  </Text>
                  <TagList gap="sm" className={styles.projectTech}>
                    {work.tech.map((t) => (
                      <Tag key={t} variant="neutral">
                        {t}
                      </Tag>
                    ))}
                  </TagList>
                  <StatGroup className={styles.projectStats}>
                    {work.results.map((r) => (
                      <Stat key={r.label} value={r.value} label={r.label} />
                    ))}
                  </StatGroup>
                </Card.Body>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className={styles.timeline}>
            {experience.map((role) => (
              <li key={`${role.company}-${role.start}`} className={styles.role}>
                <div className={styles.roleHeader}>
                  <div>
                    <Heading as="h3" className={styles.roleCompany}>
                      {role.company}
                      {role.context && (
                        <span className={styles.roleContext}>
                          {" "}
                          · {role.context}
                        </span>
                      )}
                    </Heading>
                    <Text variant="muted">{role.title}</Text>
                  </div>
                  <Text variant="muted" className={styles.roleDates}>
                    <time dateTime={role.start}>{formatMonth(role.start)}</time>
                    {" – "}
                    <time dateTime={role.end}>{formatMonth(role.end)}</time>
                  </Text>
                </div>
                <Text className={styles.roleSummary}>{role.summary}</Text>
                <TagList gap="sm">
                  {role.tech.map((t) => (
                    <Tag key={t} variant="neutral">
                      {t}
                    </Tag>
                  ))}
                </TagList>
                <details className={styles.roleDetails}>
                  <summary>Highlights ({role.highlights.length})</summary>
                  <ul>
                    {role.highlights.map((h) => (
                      <li key={h.title}>
                        <strong>{h.title}.</strong> {h.body}
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title="Let's Connect" centered>
          <Text>
            Interested in working together or just want to say hi? My inbox is
            always open.
          </Text>
          <div className={styles.contactRow}>
            <Button href={`mailto:${personalInfo.email}`}>Say Hello</Button>
          </div>
          <Text variant="muted" className={styles.contactEmail}>
            {personalInfo.email}
          </Text>
          {visibleSocials.length > 0 && (
            <div className={styles.contactRow}>
              {visibleSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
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
