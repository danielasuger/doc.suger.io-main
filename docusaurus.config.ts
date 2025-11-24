import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type * as OpenApiPlugin from "docusaurus-plugin-openapi-docs";

const config: Config = {
  title: 'Suger Doc',
  tagline: 'Suger Doc',
  favicon: 'img/Suger_logo_2025_yellow.png',

  // Set the production url of your site here
  url: 'https://doc.suger.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'sugerio', // Usually your GitHub org/user name.
  projectName: 'doc.suger.io', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/Suger_logo_2025_yellow_black.png',

    // Declare <meta> tags inside <head> globally for all pages.
    metadata: [
      {name: 'google-site-verification', content: 'N0QtsDvWBDu8UcyVsEZ2jRIqqUJs5xK7YcJ0vEdetnQ'},
    ],

    navbar: {
      title: 'Documents',
      logo: {
        alt: 'Suger',
        src: 'img/Suger_logo_2025_yellow.png',
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docsSidebar",
          position: "left",
          label: "Docs",
        },
        {
          docsPluginId:"api",
          type: "docSidebar",
          sidebarId: "apiDocSidebar",
          position: "left",
          label: "API",
        },
        {
          docsPluginId: "sdks",
          type: "docSidebar",
          sidebarId: "sdksSidebar",
          position: "left",
          label: "SDK",
        },
        { href: "https://www.suger.io", label: "Home", position: "right" },
        {
          href: "https://www.suger.io/why-suger",
          label: "Why Suger",
          position: "right",
        },
        {
          href: "https://www.suger.io/pricing",
          label: "Pricing",
          position: "right",
        },
        { href: "https://www.suger.io/blog", label: "Blog", position: "right" },
        {
          href: "https://console.suger.io/login",
          label: "Sign in",
          position: "right",
        },
        {
          href: "https://www.suger.io/contact-us",
          label: "Contact us",
          position: "right",
        },
      ],
    },
    footer: {
      links: [
        {
          title: " ", // Left empty to create space
          items: [
            {
              html:
                  '<div class="mb-2"><a href="/" class="inline-block" aria-label="Home"><img src="/img/Suger_logo_2025_yellow_black.png" alt="Suger.io Logo" height="30" style="border-radius:10%;"></a></div>',
            },
            {
              html: '<div class="text-sm mb-2">Backed by</div>',
            },
            {
              html:
                  '<div class="flex flex-none items-center justify-left lg:gap-2"><a class="inline-block" href="https://www.ycombinator.com/" target="_blank" title="Y Combinator"><img class="h-12" alt="Y Combinator Logo" loading="lazy" width="188" height="48" src="/img/Y_Combinator_logo_text_wordmark.png" style="border-radius:10%;"></a></div>',
            },
          ],
        },
        {
          title: "Integrations",
          items: [
            {
              label: "AWS Marketplace",
              to: "/aws-marketplace",
            },
            {
              label: "Azure Marketplace",
              to: "/azure-marketplace",
            },
            {
              label: "GCP Marketplace",
              to: "/gcp-marketplace",
            },
            {
              label: "Alibaba Marketplace",
              to: "/integrations/alibaba-marketplace",
            },
            {
              label: "AWS Partner Network (API)",
              to: "/integrations/aws-partner-network-api",
            },
            {
              label: "AWS Partner Network (S3)",
              to: "/integrations/aws-partner-network-s3",
            },
            {
              label: "HubSpot",
              to: "/integrations/hubspot",
            },
            {
              label: "Lago",
              to: "/integrations/lago",
            },
            {
              label: "Metronome",
              to: "/integrations/metronome",
            },
            {
              label: "Microsoft Teams",
              to: "/integrations/microsoft-teams",
            },
            {
              label: "Orb",
              to: "/integrations/orb",
            },
            {
              label: "Salesforce",
              to: "/integrations/salesforce",
            },
            {
              label: "Slack",
              to: "/integrations/slack",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "APIs",
              href: "https://doc.suger.io/api/suger-api",
            },
            {
              label: "Changelog",
              href: "https://www.suger.io/changelog",
            },
            {
              label: "Status",
              href: "https://www.suger.io/status/",
            },
            {
              label: "Support",
              href: "https://www.suger.io/support",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              to: "https://www.suger.io/about-us",
            },
            {
              label: "Pricing",
              to: "https://www.suger.io/pricing",
            },
            {
              label: "Privacy Policy",
              to: "https://www.suger.io/privacy",
            },
            {
              label: "Security",
              to: "https://www.suger.io/security",
            },
          ],
        },
        {
          title: "Contact Us",
          items: [
            {
              html: '<p style="font-size: .875rem;line-height: 1.25rem;margin-bottom: .5rem;">hello@suger.io</p>',
            },
            {
              html:
                  '<address><p style="font-size: .875rem;line-height: 1.25rem;margin-bottom: .5rem;">San Francisco, California USA</p></address>',
            },
            {
              html: `<div style="display: grid;gap: 1rem;grid-template-columns: repeat(3, minmax(0, 1fr));max-width: 15rem;"><div class="col-span-1"><a href="https://www.suger.io/security#soc-2" rel="noopener noreferrer" target="_blank"><img src="/img/soc-2-logo.png" loading="lazy" width="80" alt="AICPA SOC 2 Logo" style="-webkit-filter:grayscale(1);filter:grayscale(1);"></a></div><div class="col-span-1"><a href="https://www.suger.io/security#aws-partner-qualified-software" rel="noopener noreferrer" target="_blank"><img alt="AWS Partner Logo" src="/img/aws_partner_logo.png" style="-webkit-filter:grayscale(1);filter:grayscale(1);"></a></div><div class="col-span-1"><img alt="Microsoft Partner Logo" src="/img/microsoft-partner-logo.png" style="-webkit-filter:grayscale(1);filter:grayscale(1);"></div><div class="col-span-1"><img alt="Google Cloud Partner Logo" src="/img/google-cloud-partner-logo.png" style="-webkit-filter:grayscale(1);filter:grayscale(1);"></div></div>`,
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Suger Inc.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['powershell', "java"],
    },
    algolia: {
      // The application ID provided by Algolia
      appId: 'AMOUX01OG3',
      // Public API key: it is safe to commit it
      apiKey: 'd15b503fb4971fe8aba868b94ac0590e',
      indexName: 'suger',
      // Optional: see doc section below
      contextualSearch: true,
      // Optional: Specify domains where the navigation should occur through window.location instead on history.push.
      // Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
      externalUrlRegex: 'suger\\.io|apidoc\\.suger\\.io',
      // Optional: Algolia search parameters
      searchParameters: {},
      // Optional: path for search page that enabled by default (`false` to disable it)
      searchPagePath: 'search',
      // Optional: whether the insights feature is enabled or not on Docsearch (`false` by default)
      insights: false,
    },
  } satisfies Preset.ThemeConfig,
  plugins: [
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: "api",
        docsPluginId: "api",
        config: {
          suger: {
            specPath: "specs/swagger.json",
            outputDir: "./apidocs",
            sidebarOptions: {
              groupPathsBy: "tag",
              sidebarCollapsible: false,
            },
          } satisfies OpenApiPlugin.Options,
        }
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: "api",
        path: './apidocs',
        routeBasePath: 'api',
        sidebarPath: './sidebarsApi.ts',
        docItemComponent: "@theme/ApiItem", // Derived from docusaurus-theme-openapi
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: "sdks",
        path: './sdks',
        routeBasePath: 'sdks',
        sidebarPath: './sidebarsSdks.ts',
      },
    ],
  ],
  themes: ["docusaurus-theme-openapi-docs"]
};
export default config;
