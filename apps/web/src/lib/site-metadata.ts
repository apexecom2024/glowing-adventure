/**
 * Site metadata configuration - SIMPLE AND WORKING
 */

import { BRAND, BRAND_META } from '@/config/brand';

const baseUrl = process.env.KORTIX_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_URL || 'https://www.eburon.ai';

export const siteMetadata = {
  name: BRAND.productName,
  title: BRAND_META.title,
  description: BRAND.description,
  url: baseUrl,
  keywords: BRAND_META.keywords,
};
