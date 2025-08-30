// Role-Based Access Control Configuration

export type UserRole = 'admin' | 'kasir'

// Define route permissions for each role
export const ROUTE_PERMISSIONS: Record<string, UserRole[]> = {
  // Public routes (accessible to all)
  '/': ['admin', 'kasir'],
  '/login': ['admin', 'kasir'], // Should be handled specially - redirect if logged in
  
  // Kasir routes
  '/kasir': ['admin', 'kasir'],
  
  // Admin-only routes
  '/dashboard': ['admin'],
  '/api/register-user': ['admin'], // API route for user registration
}

// Special routes that have different logic
export const SPECIAL_ROUTES = {
  LOGIN: '/login',
  DEFAULT_ADMIN: '/dashboard',
  DEFAULT_KASIR: '/kasir',
}

/**
 * Check if a user role has permission to access a route
 */
export function hasRoutePermission(route: string, userRole: UserRole): boolean {
  // Check exact route match first
  if (ROUTE_PERMISSIONS[route]) {
    return ROUTE_PERMISSIONS[route].includes(userRole)
  }
  
  // Check for route patterns (e.g., /api/*)
  for (const permissionRoute in ROUTE_PERMISSIONS) {
    if (permissionRoute.includes('*')) {
      const pattern = permissionRoute.replace('*', '')
      if (route.startsWith(pattern)) {
        return ROUTE_PERMISSIONS[permissionRoute].includes(userRole)
      }
    }
  }
  
  // Default: check if route starts with any defined route
  for (const permissionRoute in ROUTE_PERMISSIONS) {
    if (route.startsWith(permissionRoute) && permissionRoute !== '/') {
      return ROUTE_PERMISSIONS[permissionRoute].includes(userRole)
    }
  }
  
  // Default behavior: allow kasir and admin to access most routes
  // You can make this more restrictive as needed
  return true
}

/**
 * Get the default route for a user role
 */
export function getDefaultRouteForRole(role: UserRole): string {
  switch (role) {
    case 'admin':
      return SPECIAL_ROUTES.DEFAULT_ADMIN
    case 'kasir':
      return SPECIAL_ROUTES.DEFAULT_KASIR
    default:
      return SPECIAL_ROUTES.DEFAULT_KASIR
  }
}

/**
 * Determine if a route should be redirected based on user role
 */
export function shouldRedirectRoute(route: string, userRole: UserRole): string | null {
  // If user is on login page and authenticated, redirect to default page
  if (route === SPECIAL_ROUTES.LOGIN) {
    return getDefaultRouteForRole(userRole)
  }
  
  // If user doesn't have permission, redirect to their default page
  if (!hasRoutePermission(route, userRole)) {
    return getDefaultRouteForRole(userRole)
  }
  
  return null
}

/**
 * Get all accessible routes for a role
 */
export function getAccessibleRoutes(role: UserRole): string[] {
  return Object.keys(ROUTE_PERMISSIONS).filter(route => 
    ROUTE_PERMISSIONS[route].includes(role)
  )
}