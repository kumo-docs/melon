
import * as themes from 'prism-react-renderer';
import type { Config } from '@kumodocs/types';
import type * as Preset from '@kumodocs/preset-classic';

// This runs in Node.js - Don't use client-side code here.

const config: Config = {
  title: 'Melon',
  tagline: 'A modular Go web framework',
  favicon: 'brand/favicon/favicon.ico',

  url: 'https://melon.docs.kumose.cc',
  baseUrl: '/',

  organizationName: 'kumo-docs',
  projectName: 'melon',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: undefined,
          editUrl: 'https://github.com/kumo-docs/melon/edit/master/website/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/kumo-docs/melon/edit/master/website/blog/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/kumodocs-social-card.jpg',
    navbar: {
      title: 'Melon',
      logo: {
        alt: 'Melon',
        src: 'brand/logo/full-color.svg',
        srcDark: 'brand/logo/full-color-white.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'defaultSidebar',
          position: 'left',
          label: 'Documentation',
        },
        { to: '/blog', label: 'Blog', position: 'left' },
        {
          href: 'https://github.com/kumo-docs/melon',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Overview',
              to: '/docs/overview',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/kumo-docs/melon',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Kumo. Built with Kumodocs.`,
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
