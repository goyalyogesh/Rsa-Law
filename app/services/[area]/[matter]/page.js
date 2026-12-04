import { notFound } from 'next/navigation';
import ServicePage from '@/components/ServicePage';
import { SERVICES, getService } from '@/lib/services';

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.flatMap((s) => s.matters.map((m) => ({ area: s.slug, matter: m.slug })));

async function find(params) {
  const { area, matter } = await params;
  const a = getService(area);
  return [a, a?.matters.find((m) => m.slug === matter)];
}

export async function generateMetadata({ params }) {
  const [area, matter] = await find(params);
  if (!matter) return {};
  return { title: `${matter.h1} | RSA LAW`, description: matter.description, alternates: { canonical: `/services/${area.slug}/${matter.slug}` } };
}

export default async function Page({ params }) {
  const [area, matter] = await find(params);
  if (!matter) notFound();
  return <ServicePage area={area} matter={matter} />;
}
