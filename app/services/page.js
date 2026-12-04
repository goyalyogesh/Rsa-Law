import WpPage from '@/components/WpPage';
import { getPage, meta } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const generateMetadata = async () => meta(await getPage('services'), '/services', 'Services');

export default function Page() {
  return <WpPage slug="services" banner />;
}
