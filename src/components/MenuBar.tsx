'use client';

import { ThemeToggle } from './ThemeToggle';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MenuBar() {
  const pathname = usePathname();

  const onLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/') return;
    e.preventDefault();
    history.replaceState(null, '', '/');
    document.getElementById('home-scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
<header
  className="fixed top-0 left-0 w-full flex justify-between items-center p-4 shadow z-50 bg-background text-foreground"
>
  <Link href="/" onClick={onLogoClick} aria-label="Home" className="flex items-center space-x-2">
    <Image src="/logo.png" alt="Logo" width={48} height={48} />
    <span
      className="font-mono text-5xl font-bold tracking-tight"
      style={{
        WebkitTextStroke: '1px var(--foreground)',
        color: 'color-mix(in srgb, var(--background) 95%, black 5%)',
      }}
    >
      Byte Engineering
    </span>
  </Link>
  <ThemeToggle />
</header>

  );
}
