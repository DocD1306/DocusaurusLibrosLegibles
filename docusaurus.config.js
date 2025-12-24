// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

async function tailwindPlugin(context, options) {
  return {
    name: 'docusaurus-tailwindcss',
    configurePostCss(postcssOptions) {
      postcssOptions.plugins.push(require('@tailwindcss/postcss')); 
      postcssOptions.plugins.push(require('autoprefixer'));
      return postcssOptions;
    },
  };
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Libros Legibles',
  tagline: 'Documentación oficial de componentes y diseño',
  favicon: 'img/favicon.ico',

  url: 'https://tu-sitio.com',
  baseUrl: '/',

  // Configuración de despliegue (opcional)
  organizationName: 'tu-usuario', 
  projectName: 'LibrosLegibles', 

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: false, // Desactivado para centrarlo en documentación
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  // 👈 AQUÍ HEMOS AÑADIDO EL PLUGIN DE TAILWIND
  plugins: [tailwindPlugin],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Libros Legibles',
        logo: {
          alt: 'Logo Libros Legibles',
          src: 'img/logo.svg', // Asegúrate de que exista o cámbialo
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentación',
          },
          {
            href: 'https://github.com/',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Contenido',
            items: [
              {
                label: 'Guía de Componentes',
                to: '/docs/book',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Libros Legibles. Construido con Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;