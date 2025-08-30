"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Loader2, Mail, Lock, Droplets, User, Phone } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input" 
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/providers/auth-provider"

// Form validation schema
const signUpSchema = z.object({
  fullName: z
    .string()
    .min(1, "Nama lengkap wajib diisi")
    .min(2, "Nama minimal 2 karakter"),
  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  phone: z
    .string()
    .min(1, "Nomor telepon wajib diisi")
    .min(10, "Nomor telepon minimal 10 digit"),
  password: z
    .string()
    .min(1, "Password wajib diisi")
    .min(8, "Password minimal 8 karakter")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password harus mengandung huruf besar, kecil, dan angka"),
  confirmPassword: z
    .string()
    .min(1, "Konfirmasi password wajib diisi"),
  acceptTerms: z.boolean().refine(val => val === true, "Anda harus menyetujui syarat dan ketentuan")
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"]
})

type SignUpFormData = z.infer<typeof signUpSchema>

interface SignUpCardProps {
  onBackToLogin: () => void
}

export function SignUpCard({ onBackToLogin }: SignUpCardProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const { signUp } = useAuth()

  const form = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false
    }
  })

  const onSubmit = async (data: SignUpFormData) => {
    console.log('SignUp form submitted with data:', data)
    setIsLoading(true)
    
    try {
      // Use real Supabase authentication
      console.log('Calling signUp function...')
      const { error } = await signUp({
        email: data.email,
        password: data.password,
        fullName: data.fullName,
        phone: data.phone
      })
      
      console.log('SignUp result:', { error })
      
      if (error) {
        // Show error toast
        toast({
          variant: "destructive",
          title: "Pendaftaran gagal",
          description: error,
          duration: 4000,
        })
        return
      }
      
      // Success toast
      toast({
        title: "Pendaftaran berhasil!",
        description: "Silakan cek email untuk konfirmasi akun, lalu login.",
        duration: 5000,
      })
      
      // Go back to login after successful registration
      setTimeout(() => {
        onBackToLogin()
      }, 2000)
      
    } catch (error) {
      // Unexpected error handling
      toast({
        variant: "destructive",
        title: "Pendaftaran gagal",
        description: "Terjadi kesalahan tak terduga. Silakan coba lagi.",
        duration: 4000,
      })
    } finally {
      setIsLoading(false)
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword)
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Mobile Card Container */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden animate-fade-in">
        {/* Header Section */}
        <div className="px-8 pt-12 pb-8 text-center">
          {/* Logo */}
          <div className="flex justify-center mb-6 animate-slide-up delay-brand">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center">
              <Droplets className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          {/* Title */}
          <div className="animate-slide-up delay-title">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Create Account
            </h1>
            <p className="text-gray-500 text-sm">
              Join BitPOS and start managing your business
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="px-8 pb-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Full Name Field */}
              <div className="animate-scale-in delay-name">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 mb-2 block">
                        Nama Lengkap
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <Input
                            type="text"
                            placeholder="Masukkan nama lengkap"
                            autoComplete="name"
                            disabled={isLoading}
                            className="h-14 pl-12 pr-4 border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Email Field */}
              <div className="animate-scale-in delay-email">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 mb-2 block">
                        Email
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <Input
                            type="email"
                            placeholder="nama@domain.com"
                            autoComplete="email"
                            disabled={isLoading}
                            className="h-14 pl-12 pr-4 border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Phone Field */}
              <div className="animate-scale-in delay-phone">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 mb-2 block">
                        Nomor Telepon
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <Input
                            type="tel"
                            placeholder="08xxxxxxxxxx"
                            autoComplete="tel"
                            disabled={isLoading}
                            className="h-14 pl-12 pr-4 border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Password Field */}
              <div className="animate-scale-in delay-password">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 mb-2 block">
                        Password
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="Minimal 8 karakter"
                            autoComplete="new-password"
                            disabled={isLoading}
                            className="h-14 pl-12 pr-12 border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                            {...field}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-10 w-10 hover:bg-gray-100 rounded-lg"
                            onClick={togglePasswordVisibility}
                            disabled={isLoading}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4 text-gray-400" />
                            ) : (
                              <Eye className="h-4 w-4 text-gray-400" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Confirm Password Field */}
              <div className="animate-scale-in delay-confirm-password">
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 mb-2 block">
                        Konfirmasi Password
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <Input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Ulangi password"
                            autoComplete="new-password"
                            disabled={isLoading}
                            className="h-14 pl-12 pr-12 border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                            {...field}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-10 w-10 hover:bg-gray-100 rounded-lg"
                            onClick={toggleConfirmPasswordVisibility}
                            disabled={isLoading}
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-4 w-4 text-gray-400" />
                            ) : (
                              <Eye className="h-4 w-4 text-gray-400" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>

              {/* Terms and Conditions */}
              <div className="animate-scale-in delay-terms">
                <FormField
                  control={form.control}
                  name="acceptTerms"
                  render={({ field }) => (
                    <div className="flex items-start space-x-3">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          disabled={isLoading}
                          className="rounded mt-1"
                        />
                      </FormControl>
                      <FormLabel className="text-sm text-gray-600 cursor-pointer leading-relaxed">
                        Saya setuju dengan{" "}
                        <Button 
                          variant="link" 
                          className="px-0 text-sm text-green-600 hover:text-green-700 h-auto"
                        >
                          Syarat & Ketentuan
                        </Button>
                        {" "}dan{" "}
                        <Button 
                          variant="link" 
                          className="px-0 text-sm text-green-600 hover:text-green-700 h-auto"
                        >
                          Kebijakan Privasi
                        </Button>
                      </FormLabel>
                    </div>
                  )}
                />
                <FormMessage className="text-xs mt-1" />
              </div>

              {/* Sign Up Button */}
              <div className="animate-slide-up delay-button pt-2">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-14 bg-gradient-to-r from-green-400 to-yellow-400 hover:from-green-500 hover:to-yellow-500 text-gray-800 font-semibold text-base rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 border-0"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </div>
            </form>
          </Form>

          {/* Social Sign Up */}
          <div className="mt-8 animate-fade-in delay-separator">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or sign up with</span>
              </div>
            </div>
            
            <div className="flex justify-center space-x-4 mt-6 animate-slide-up delay-help">
              <Button variant="outline" size="lg" className="w-14 h-14 rounded-xl border-gray-200 hover:bg-gray-50">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </Button>
              
              <Button variant="outline" size="lg" className="w-14 h-14 rounded-xl border-gray-200 hover:bg-gray-50">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                </svg>
              </Button>
              
              <Button variant="outline" size="lg" className="w-14 h-14 rounded-xl border-gray-200 hover:bg-gray-50">
                <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </Button>
            </div>
          </div>

          {/* Demo Helper */}
          <div className="text-center mt-6 animate-fade-in delay-help">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => {
                form.setValue('fullName', 'John Doe Demo')
                form.setValue('email', 'demo@example.com')
                form.setValue('phone', '08123456789')
                form.setValue('password', 'Demo123!')
                form.setValue('confirmPassword', 'Demo123!')
                form.setValue('acceptTerms', true)
              }}
            >
              Fill Demo Data
            </Button>
          </div>

          {/* Back to Login Link */}
          <div className="text-center mt-4 animate-fade-in delay-help">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Button 
                variant="link" 
                className="px-0 text-sm font-semibold text-gray-900 hover:text-gray-700"
                onClick={onBackToLogin}
              >
                Sign in
              </Button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
