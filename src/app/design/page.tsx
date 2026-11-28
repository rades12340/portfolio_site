import type { Metadata } from "next";
import type { ReactNode } from "react";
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
import { ThemePreview } from "./ThemePreview";
import styles from "./design.module.css";

export const metadata: Metadata = {
  title: "Design System | RS.DEV",
  robots: { index: false, follow: false },
};

const colorTokens = [
  "--color-bg",
  "--color-text",
  "--color-text-muted",
  "--color-accent",
  "--color-on-accent",
  "--color-accent-subtle",
  "--color-accent-border",
  "--color-surface-glass",
  "--color-surface-raised",
  "--color-border",
];

const spaceTokens = [1, 2, 3, 4, 6, 8, 12, 16, 24].map((n) => `--space-${n}`);
const radiusTokens = [
  "--radius-sm",
  "--radius-md",
  "--radius-lg",
  "--radius-pill",
];

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.group}>
      <h3 className={styles.groupTitle}>{title}</h3>
      {children}
    </div>
  );
}

function TokenName({ children }: { children: string }) {
  return <code className={styles.tokenName}>{children}</code>;
}

export default function DesignSystemPage() {
  return (
    <ThemePreview>
      <Section title="Design System">
        <Text variant="lead" className={styles.intro}>
          Tokens live in <code>src/styles/tokens.css</code>; components in{" "}
          <code>src/components/ui</code>. Use semantic tokens only.
        </Text>
      </Section>

      <Section title="Tokens">
        <Group title="Color (semantic)">
          <div className={styles.swatches}>
            {colorTokens.map((token) => (
              <div key={token} className={styles.swatch}>
                <div
                  className={styles.swatchColor}
                  style={{ background: `var(${token})` }}
                />
                <TokenName>{token}</TokenName>
              </div>
            ))}
          </div>
        </Group>

        <Group title="Spacing">
          <div className={styles.stack}>
            {spaceTokens.map((token) => (
              <div key={token} className={styles.spaceRow}>
                <TokenName>{token}</TokenName>
                <div
                  className={styles.spaceBar}
                  style={{ width: `var(${token})` }}
                />
              </div>
            ))}
          </div>
        </Group>

        <Group title="Radius">
          <div className={styles.row}>
            {radiusTokens.map((token) => (
              <div key={token}>
                <div
                  className={styles.radiusBox}
                  style={{ borderRadius: `var(${token})` }}
                />
                <TokenName>{token}</TokenName>
              </div>
            ))}
          </div>
        </Group>
      </Section>

      <Section title="Typography">
        <div className={styles.stack}>
          <Heading as="h2" size="display">
            Display <Highlight>Highlight</Highlight>
          </Heading>
          <Heading as="h3" size="card">
            Card heading
          </Heading>
          <Text variant="lead">Lead — large introductory copy.</Text>
          <Text>Body — default paragraph text.</Text>
          <Text variant="muted" clamp={2} style={{ maxWidth: 320 }}>
            Muted with clamp=2 — long secondary copy gets truncated after two
            lines so cards keep an even height regardless of content length.
          </Text>
        </div>
      </Section>

      <Section title="Components">
        <Group title="Button">
          <div className={styles.row}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button size="sm">Primary sm</Button>
            <Button size="sm" variant="secondary">
              Secondary sm
            </Button>
            <Button href="#">As link</Button>
          </div>
        </Group>

        <Group title="Tag">
          <div className={styles.stack}>
            <TagList>
              <Tag>React</Tag>
              <Tag>TypeScript</Tag>
              <Tag>accent</Tag>
            </TagList>
            <TagList gap="sm">
              <Tag variant="neutral">Node.js</Tag>
              <Tag variant="neutral">PostgreSQL</Tag>
              <Tag variant="neutral">neutral</Tag>
            </TagList>
          </div>
        </Group>

        <Group title="Stat">
          <div className={styles.stack}>
            <StatGroup>
              <Stat value="11s → 180ms" label="p95 render (sm)" />
              <Stat value="−62%" label="infra spend" />
              <Stat value="1.2k" label="live sites" />
            </StatGroup>
            <StatGroup>
              <Stat size="lg" value="+3.1pp" label="conversion (lg)" />
              <Stat size="lg" value="99.98%" label="uptime" />
            </StatGroup>
          </div>
        </Group>

        <Group title="Card">
          <div className={styles.cardDemo}>
            <Card interactive>
              <Card.Media>
                <div className={styles.mediaPlaceholder} />
              </Card.Media>
              <Card.Body>
                <Heading as="h3">Interactive card</Heading>
                <TagList gap="sm" style={{ marginBottom: "var(--space-4)" }}>
                  <Tag variant="neutral">Card.Media</Tag>
                  <Tag variant="neutral">Card.Body</Tag>
                </TagList>
                <Text variant="muted" clamp={3}>
                  Glass surface that lifts on hover. Compose with Card.Media and
                  Card.Body.
                </Text>
              </Card.Body>
            </Card>
          </div>
        </Group>
      </Section>
    </ThemePreview>
  );
}
