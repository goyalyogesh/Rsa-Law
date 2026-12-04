import Link from 'next/link';
import WpPage from '@/components/WpPage';
import Icon from '@/components/Icon';
import { SERVICES } from '@/lib/services';
import { getPage, meta } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const generateMetadata = async () => meta(await getPage('services'), '/services', 'Services');

export default function Page() {
  return (
    <WpPage slug="services" banner>
      <nav className="wrap" aria-label="Service pages">
        <ul className="grid four">
          {SERVICES.map((s) => <li key={s.slug} className="card tile reveal"><Icon name={s.icon} /><Link href={`/services/${s.slug}`}>{s.name} in Brampton</Link></li>)}
        </ul>
      </nav>
    </WpPage>
  );
}
