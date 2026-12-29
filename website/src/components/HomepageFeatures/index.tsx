import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type Feature = {
  title: string;
  description: string;
  code: string;
};

const features: Feature[] = [
  {
    title: '内容驱动',
    description:
      '以 Markdown 和 MDX 管理文档内容，目录结构由 Sidebar 配置统一驱动。',
    code: 'docs/**/*.md',
  },
  {
    title: '可扩展主题',
    description:
      '基于 React 组件体系定制页面、布局和交互，同时保留文档站点能力。',
    code: 'src/theme/**',
  },
  {
    title: '自动化构建',
    description: '通过静态构建生成可部署站点，适合版本化文档与持续集成。',
    code: 'kumodocs build',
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
