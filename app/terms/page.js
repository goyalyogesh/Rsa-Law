import WpPage from '@/components/WpPage';
import { getPage, meta } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const generateMetadata = async () => meta(await getPage('terms'), '/terms', 'Terms');

export default function Page() {
  return <WpPage slug="terms"  />;
}
