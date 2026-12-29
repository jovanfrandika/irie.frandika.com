// @ts-check
// Code in ink on paper: no syntax colours, just weight and the muted grey.
const inkTheme = {
  plain: { color: '#111110', backgroundColor: '#e9e7e0' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#6d6c67', fontStyle: 'italic' } },
    { types: ['string', 'attr-value', 'url'], style: { color: '#3a3a38' } },
    { types: ['keyword', 'builtin', 'function', 'property', 'key', 'attr-name'], style: { fontWeight: '600' } },
    { types: ['punctuation', 'operator'], style: { color: '#6d6c67' } },
  ],
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'irie',
  tagline: 'Spotify, in your terminal.',
  favicon: 'favicon.svg',
  url: 'https://irie.frandika.com',
  baseUrl: '/',
  // Served by a Cloudflare Worker: /docs/intro maps to docs/intro.html with no redirect.
  trailingSlash: false,
  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          editUrl: undefined,
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
        sitemap: { changefreq: 'weekly', priority: 0.5 },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // jovan.frandika.com is light-only newsprint; match it.
      colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false },
      navbar: {
        title: 'irie',
        items: [
          { type: 'docSidebar', sidebarId: 'docs', position: 'right', label: 'Docs' },
          { to: '/docs/getting-started/install', label: 'Install', position: 'right' },
          { href: 'https://github.com/jovanfrandika/irie', label: 'GitHub', position: 'right' },
        ],
      },
      footer: {
        style: 'light',
        copyright:
          'irie is MIT licensed and isn’t affiliated with or endorsed by Spotify. <a href="https://frandika.com">frandika.com</a>',
      },
      prism: { theme: inkTheme, additionalLanguages: ['toml', 'bash'] },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
    }),
};

export default config;
