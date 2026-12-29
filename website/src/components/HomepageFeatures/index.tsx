
import type { ReactNode } from 'react';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type Feature = {
  title: string;
  description: string;
  code: string;
};

const features: Feature[] = [
  {
    title: 'Modular Architecture',
    description:
        'Build applications around Modules. Manage module registration, dependencies, and lifecycles through a unified Registry, keeping your application structured and extensible.',
    code: 'Module + Registry',
  },
  {
    title: 'Phase-Based Execution',
    description:
        'Organize HTTP request processing into dedicated execution phases. Modules participate in the phases they are responsible for, while the framework controls execution order and flow.',
    code: 'HTTP Phase Pipeline',
  },
  {
    title: 'Comprehensive Web Capabilities',
    description:
        'Get everything you need to build Go web applications, including routing, Controllers, Context, Namespaces, Filters, Sessions, and Views.',
    code: 'Routing · Context · Session',
  },
];

export default function HomepageFeatures(): ReactNode {
  return (
      <section className={styles.features}>
        <div className="container">
          <div className={styles.featureGrid}>
            {features.map((feature) => (
                <article className={styles.feature} key={feature.title}>
                  <span className={styles.featureCode}>{feature.code}</span>
                  <Heading as="h2">{feature.title}</Heading>
                  <p>{feature.description}</p>
                </article>
            ))}
          </div>
        </div>
      </section>
  );
}
