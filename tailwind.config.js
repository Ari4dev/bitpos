/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		colors: {
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
		keyframes: {
			'accordion-down': {
				from: {
					height: '0'
				},
				to: {
					height: 'var(--radix-accordion-content-height)'
				}
			},
			'accordion-up': {
				from: {
					height: 'var(--radix-accordion-content-height)'
				},
				to: {
					height: '0'
				}
			},
			'aurora-blob-1': {
				'0%, 100%': {
					transform: 'translateX(0) translateY(0) scale(1) rotate(0deg)',
					opacity: '0.3'
				},
				'25%': {
					transform: 'translateX(100px) translateY(-50px) scale(1.1) rotate(90deg)',
					opacity: '0.25'
				},
				'50%': {
					transform: 'translateX(50px) translateY(100px) scale(0.9) rotate(180deg)',
					opacity: '0.35'
				},
				'75%': {
					transform: 'translateX(-50px) translateY(50px) scale(1.05) rotate(270deg)',
					opacity: '0.28'
				}
			},
			'aurora-blob-2': {
				'0%, 100%': {
					transform: 'translateX(0) translateY(0) scale(1) rotate(0deg)',
					opacity: '0.28'
				},
				'33%': {
					transform: 'translateX(-80px) translateY(-100px) scale(1.15) rotate(120deg)',
					opacity: '0.32'
				},
				'66%': {
					transform: 'translateX(120px) translateY(80px) scale(0.85) rotate(240deg)',
					opacity: '0.25'
				}
			},
			'fade-in': {
				from: {
					opacity: '0',
					transform: 'translateY(10px)'
				},
				to: {
					opacity: '1',
					transform: 'translateY(0)'
				}
			},
			'slide-up': {
				from: {
					opacity: '0',
					transform: 'translateY(20px)'
				},
				to: {
					opacity: '1',
					transform: 'translateY(0)'
				}
			},
			'scale-in': {
				from: {
					opacity: '0',
					transform: 'scale(0.98)'
				},
				to: {
					opacity: '1',
					transform: 'scale(1)'
				}
			},
			'shake-x': {
				'0%, 100%': { transform: 'translateX(0)' },
				'25%': { transform: 'translateX(-2px)' },
				'50%': { transform: 'translateX(2px)' },
				'75%': { transform: 'translateX(-1px)' }
			}
		},
		animation: {
			'accordion-down': 'accordion-down 0.2s ease-out',
			'accordion-up': 'accordion-up 0.2s ease-out',
			'aurora-blob-1': 'aurora-blob-1 20s ease-in-out infinite',
			'aurora-blob-2': 'aurora-blob-2 18s ease-in-out infinite reverse',
			'fade-in': 'fade-in 600ms cubic-bezier(0.4, 0, 0.2, 1) forwards',
			'slide-up': 'slide-up 500ms cubic-bezier(0.4, 0, 0.2, 1) forwards',
			'scale-in': 'scale-in 400ms cubic-bezier(0.4, 0, 0.2, 1) forwards',
			'shake-x': 'shake-x 300ms ease-in-out',
			'float-rotate': 'float-rotate 25s ease-in-out infinite',
			'float-rotate-reverse': 'float-rotate-reverse 20s ease-in-out infinite reverse'
		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}