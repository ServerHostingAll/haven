import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const isBanned = false; // Logica: check nel database
  if (isBanned && req.nextUrl.pathname !== '/ban') {
    return NextResponse.rewrite(new URL('/ban', req.url));
  }

  // Protezione Pannelli (Nightmare vs Staff)
  if (req.nextUrl.pathname.startsWith('/managementpanel')) {
     // Qui aggiungerai il controllo sessione
  }
  return NextResponse.next();
}