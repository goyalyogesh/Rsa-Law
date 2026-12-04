import { notFound } from 'next/navigation';
import ServicePage from '@/components/ServicePage';
import { SERVICES, getService } from '@/lib/services';

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ area: s.slug }));

export async function generateMetadata({ params }) {
  const area = getService((await params).area);
  if (!area) return {};
  return { title: area.title, description: area.description, alternates: { canonical: `/services/${area.slug}` } };
}

export default async function Page({ params }) {
  const area = getService((await params).area);
  if (!area) notFound();
  return <ServicePage area={area} />;
}
