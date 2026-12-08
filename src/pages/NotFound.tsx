import { Link } from 'react-router-dom';
import { useSeo } from '../lib/seo';

export default function NotFound() {
  useSeo({
    title: 'Page not found | PRIMEORA',
    description: 'This page could not be found. Visit PRIMEORA Cleaning or PRIMEORA Photo & Video.',
    path: '/404',
  });

  // Keep this URL out of Google's index
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center bg-white">
      <meta name="robots" content="noindex" />
      <p className="text-6xl font-extrabold text-[#1b3a6b]">404</p>
      <p className="text-lg text-gray-600">Sorry, we couldn’t find that page.</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/cleaning" className="btn-primary justify-center">PRIMEORA Cleaning</Link>
        <Link to="/photography" className="btn-outline justify-center">PRIMEORA Photo &amp; Video</Link>
      </div>
      <Link to="/" className="text-sm text-gray-400 hover:text-gray-600">primeora.com.au</Link>
    </div>
  );
}
