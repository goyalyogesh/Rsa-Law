const PATHS = {
  scales: 'M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
  home: 'M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6',
  globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM3 12h18M12 3c-6 6-6 12 0 18c6-6 6-12 0-18z',
  stamp: 'M9 4h6v5l-1 4h4a2 2 0 0 1 2 2v2H4v-2a2 2 0 0 1 2-2h4L9 9zM4 21h16',
  phone: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z',
  chat: 'M12 3a9 9 0 0 0-7.8 13.500L3 21l4.600-1.200A9 9 0 1 0 12 3zM8.500 8.500c0 4 3 7 7 7l1-1.500-2.500-1.200-1 1c-1.500-.6-2.700-1.800-3.300-3.300l1-1L9.500 7z',
};

export default function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name]} /></svg>;
}
