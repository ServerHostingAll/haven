'use client';
import Link from 'next/link';

export default function Navbar() {
  const NavDrop = ({ title, links }: { title: string, links: {name: string, url: string}[] }) => (
    <div className="group relative">
      <button className="flex items-center gap-1 hover:text-[#00d4ff] transition">
        {title} <span className="text-[10px]">▼</span>
      </button>
      <div className="absolute hidden group-hover:block bg-[#111111] border border-[#222] p-2 w-40 rounded shadow-2xl">
        {links.map(l => <Link key={l.name} href={l.url} className="block py-1 hover:text-[#00d4ff]">{l.name}</Link>)}
      </div>
    </div>
  );

  return (
    <nav className="flex items-center justify-between px-10 py-5 border-b border-[#222]">
      <div className="text-2xl font-bold tracking-tighter">HAVEN</div>
      <div className="flex gap-8">
        <NavDrop title="Richieste" links={[{name: 'Unban', url: '/unban'}, {name: 'Candidature', url: '/candidature'}]} />
        <NavDrop title="Community" links={[{name: 'Regole', url: '/regole'}, {name: 'FAQ', url: '/faq'}]} />
        <NavDrop title="Supporta" links={[{name: 'Vota', url: '/vote'}]} />
        <Link href="/sponsor" className="hover:text-[#00d4ff]">Sponsor & Partnership</Link>
        <Link href="/wiki" className="hover:text-[#00d4ff]">Wiki</Link>
      </div>
    </nav>
  );
}