import WpPage from '@/components/WpPage';
import { getPage, meta } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const generateMetadata = async () => meta(await getPage('privacy-policy-2'), '/privacy-policy', 'Privacy');

export default function Page() {
  return <WpPage slug="privacy-policy-2"  />;
}
