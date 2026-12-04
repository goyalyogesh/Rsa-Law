import Link from 'next/link';
export default function NotFound() {
  return <section className="section"><div className="wrap narrow"><h1>Page not found</h1><p><Link href="/">Return to the home page</Link></p></div></section>;
}
