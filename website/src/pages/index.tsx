import {useState, type ReactNode} from 'react';
import Link from '@kumodocs/Link';
import useBaseUrl from '@kumodocs/useBaseUrl';
import useKumodocsContext from '@kumodocs/useKumodocsContext';
import {useDocsData} from '@kumodocs/plugin-content-docs/client';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import type {PropSidebar} from '@kumodocs/plugin-content-docs';
import styles from './index.module.css';

function SidebarItems({items}: {items?: PropSidebar}) {
  if (!items?.length) {
    return null;
  }

  return (
    <ul className={styles.docList}>
      {items
        .filter((item) => !('unlisted' in item && item.unlisted))
        .map((item, index) => (
          <li
            key={
              ('docId' in item && item.docId) ||
              ('href' in item && item.href) ||
              ('value' in item && item.value) ||
              ('label' in item && item.label) ||
              index
            }>
            {item.type === 'category' ? (
              <>
                <span className={styles.categoryLabel}>{item.label}</span>
                <SidebarItems items={item.items} />
              </>
            ) : item.type === 'link' ? (
              <Link to={item.href}>{item.label}</Link>
            ) : (
              <span>{item.value}</span>
            )}
          </li>
        ))}
    </ul>
  );
}

function DocumentationIndex(): ReactNode {
  const data = useDocsData('default');
  const version = data.versions?.[0];
  const sidebars = version?.sidebars || {};

  return (
    <section className={styles.docsSection}>
      <div className="container">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>DOCUMENTATION</span>
            <Heading as="h2">Documentation</Heading>
          </div>
          <span className={styles.muted}>{version?.label}</span>
        </div>
        <div className={styles.sidebarGrid}>
          {Object.entries(sidebars).map(([name, sidebar]) => (
            <section className={styles.sidebarCard} key={name}>
              <Heading as="h3">{name}</Heading>
              <SidebarItems items={sidebar.items} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomepageHeader(): ReactNode {
  const {siteConfig} = useKumodocsContext();
  const agentGuide = useBaseUrl('/AGENTS.md');
  const [copyState, setCopyState] = useState('');

  async function copyAgentGuide() {
    try {
      const response = await fetch(agentGuide);
      if (!response.ok) {
        throw new Error(`Failed to load Agent guide: ${response.status}`);
      }
      const content = await response.text();
      await navigator.clipboard.writeText(content);
      setCopyState('Copied!');
    } catch {
      setCopyState('Copy failed');
    }
  }

  return (
    <header className={styles.hero}>
      <div className="container">
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>DEVELOPER DOCUMENTATION</span>
          <Heading as="h1">{siteConfig.title}</Heading>
          <p className={styles.tagline}>{siteConfig.tagline}</p>
          <div className={styles.actions}>
            <Link
              className="button button--primary button--lg"
              to="/docs/intro">
              Get Started <span aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              className={styles.agentLink}
              onClick={copyAgentGuide}>
              {copyState || 'Copy Agent Guide'}
            </button>
          </div>
        </div>
        <div className={styles.commandPanel}>
          <div className={styles.terminalHeader}>
            <span />
            <span />
            <span />
            <small>TERMINAL</small>
          </div>
          <pre>
            <code>npx create-kumodocs@latest</code>
          </pre>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useKumodocsContext();

  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <main className={styles.homepage}>
        <HomepageHeader />
        <HomepageFeatures />
        <DocumentationIndex />
      </main>
    </Layout>
  );
}
