'use client';
import { useTheme } from '@teispace/next-themes';
import { LogoAcrobat } from '@gravity-ui/icons';
import Link from 'next/link';

export const Navbar = () => {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <LogoAcrobat />
          <p className="font-bold">Server Actions</p>
        </div>
        <ul className="flex items-center gap-4">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/tasks">Tasks</Link>
          </li>
          <li>
            <Link href="/products">Products</Link>
          </li>
        </ul>
        <div className="font-semibold">
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            Toggle Theme
          </button>
        </div>
      </header>
    </nav>
  );
};
