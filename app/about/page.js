import WpPage from '@/components/WpPage';
import { getPage, meta } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const generateMetadata = async () => meta(await getPage('about'), '/about', 'About');

export default function Page() {
  return <WpPage slug="about" portrait banner />;
}
