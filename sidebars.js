// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Getting started',
      collapsed: false,
      items: ['getting-started/install', 'getting-started/spotify-app', 'getting-started/first-run'],
    },
    {
      type: 'category',
      label: 'Using irie',
      collapsed: false,
      items: [
        'using/keys',
        'using/browsing',
        'using/explore',
        'using/devices',
        'using/visualizer',
        'using/lyrics',
        'using/podcasts',
        'using/audiobooks',
        'using/history',
        'using/themes',
        'using/touch-bar',
        'using/menu-bar',
        'using/command-line',
      ],
    },
    'configuration',
    'troubleshooting',
    'faq',
  ],
};

export default sidebars;
