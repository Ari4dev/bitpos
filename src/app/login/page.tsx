import { LoginCard } from "@/components/auth/LoginCard"
import { Badge } from "@/components/ui/badge"

export default function LoginPage() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden">
      {/* Modern Gradient Background */}
      <div className="aurora-bg" />
      
      {/* Grid Overlay */}
      <div className="grid-overlay" />
      
      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-xl animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-20 w-20 h-20 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full blur-xl animate-pulse delay-2000" />
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md">
        <LoginCard />
        
        {/* Demo Credentials Card */}
        <div className="mt-8 glass-card rounded-2xl p-5 animate-fade-in delay-help border border-border/30">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Badge variant="outline" className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-blue-200 dark:border-blue-800">
              🎆 Demo Account
            </Badge>
          </div>
          
          <div className="grid gap-3 text-sm">
            <div className="flex items-center justify-between p-2 rounded-lg bg-gradient-to-r from-blue-50/50 to-purple-50/50 dark:from-blue-950/50 dark:to-purple-950/50">
              <span className="text-muted-foreground font-medium">Email:</span>
              <code className="bg-background/80 backdrop-blur px-2 py-1 rounded font-mono text-xs border border-border/50">
                admin@bitpos.com
              </code>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-950/50 dark:to-pink-950/50">
              <span className="text-muted-foreground font-medium">Password:</span>
              <code className="bg-background/80 backdrop-blur px-2 py-1 rounded font-mono text-xs border border-border/50">
                password123
              </code>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground text-center mt-3 leading-relaxed">
            Gunakan akun demo di atas untuk mencoba sistem kasir
          </p>
        </div>
        
        {/* Footer */}
        <div className="mt-6 text-center animate-fade-in delay-help">
          <p className="text-xs text-muted-foreground">
            © 2024 <span className="font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">Bitkode POS</span>. 
            <br />Solusi kasir modern untuk bisnis Anda.
          </p>
        </div>
      </div>
      
      {/* Version Badge */}
      <div className="absolute bottom-6 left-6 animate-fade-in delay-help">
        <Badge variant="outline" className="bg-background/80 backdrop-blur border-border/50">
          v1.0.0 Beta
        </Badge>
      </div>
      
      {/* Status Indicator */}
      <div className="absolute top-6 right-6 animate-fade-in delay-help">
        <div className="flex items-center space-x-2 bg-background/80 backdrop-blur rounded-full px-3 py-1.5 border border-border/50">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-medium">Online</span>
        </div>
      </div>
    </div>
  )
}
