/**
 * Eburon AI — Central brand configuration.
 *
 * Single source of truth for all user-facing brand strings.
 * Import this config instead of hardcoding brand names.
 */

export const BRAND = {
  companyName: 'Eburon AI',
  productName: 'Eburon Hub',
  assistantName: 'Beatrice',
  tagline: 'Your AI agent workspace.',
  description:
    'A cloud computer where AI agents run your company. Connect 3,000+ tools, configure autonomous agents, set triggers — and the machine operates 24/7 with persistent memory.',
  domain: 'eburon.ai',
  supportEmail: 'support@eburon.ai',
  websiteUrl: 'https://hub.eburon.ai',
  appUrl: 'https://app.eburon.ai',
  // Legacy URLs that may still be referenced (redirects expected)
  legacyInstallUrl: 'https://kortix.com/install',
};

export const BRAND_META = {
  title: `${BRAND.productName} – ${BRAND.tagline}`,
  titleSuffix: `| ${BRAND.productName}`,
  keywords: `${BRAND.productName}, ${BRAND.companyName}, AI agents, autonomous company, cloud computer, AI automation, agent orchestration`,
};
