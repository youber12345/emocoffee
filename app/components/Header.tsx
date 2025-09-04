import Link from 'next/link';
import MusicPlayer from './MusicPlayer';

export default function Header() {
  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          Emotion Coffee
        </Link>
        <ul className="flex space-x-4 items-center">
          <li>
            <Link href="/cafe" className="hover:text-gray-300">
              Cafe
            </Link>
          </li>
          <li>
            <Link href="/history" className="hover:text-gray-300">
              History
            </Link>
          </li>
          <li>
            <MusicPlayer />
          </li>
        </ul>
      </nav>
    </header>
  );
}
