import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getAuthFromRequest } from '@/lib/auth-middleware'
import { hasRoutePermission, shouldRedirectRoute, SPECIAL_ROUTES } from '@/lib/rbac'

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname
  
  // Get user authentication and role
  const { isAuthenticated, user } = await getAuthFromRequest(req)
  
  // If user is not authenticated and trying to access protected routes
  if (!isAuthenticated && pathname !== SPECIAL_ROUTES.LOGIN) {
    return NextResponse.redirect(new URL(SPECIAL_ROUTES.LOGIN, req.url))
  }
  
  // If user is authenticated
  if (isAuthenticated && user) {
    // Check if route should be redirected based on role
    const redirectTo = shouldRedirectRoute(pathname, user.role)
    
    if (redirectTo && redirectTo !== pathname) {
      return NextResponse.redirect(new URL(redirectTo, req.url))
    }
    
    // Check if user has permission to access the route
    if (!hasRoutePermission(pathname, user.role)) {
      // Redirect to user's default page if no permission
      const defaultRoute = user.role === 'admin' ? SPECIAL_ROUTES.DEFAULT_ADMIN : SPECIAL_ROUTES.DEFAULT_KASIR
      return NextResponse.redirect(new URL(defaultRoute, req.url))
    }
  }
  
  // Allow access
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}