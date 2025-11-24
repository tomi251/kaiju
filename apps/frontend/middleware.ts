import { NextResponse, type NextRequest } from 'next/server';

const protectedRoutes = ['/dashboard'];

export function middleware(req: NextRequest) {
  if (protectedRoutes.some((path) => req.nextUrl.pathname.startsWith(path))) {
    // TODO: Replace with Cognito session check
    const isAuthed = true;
    if (!isAuthed) {
      const loginUrl = new URL('/login', req.url);
      return NextResponse.redirect(loginUrl);
    }
  }
  return NextResponse.next();
}
