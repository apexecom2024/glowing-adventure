import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'API Keys | Eburon Hub',
  description: 'Manage your API keys for programmatic access to Eburon Hub',
  openGraph: {
    title: 'API Keys | Eburon Hub',
    description: 'Manage your API keys for programmatic access to Eburon Hub',
    type: 'website',
  },
};

export default async function APIKeysLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
