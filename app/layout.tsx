import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PrepWise AI - Smart Study Planner',
  description: 'Generate personalized study plans using AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body 
        className={`${inter.className} min-h-screen`}
        style={{
          background: 'linear-gradient(135deg, #e0e7ff 0%, #dbeafe 50%, #eff6ff 100%)',
          color: '#0f172a'
        }}
      >
        <nav className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">
              PrepWise AI
            </Link>
            <div className="space-x-4">
              <Link href="/" className="text-gray-700 hover:text-blue-600">
                Home
              </Link>
              <Link href="/plans" className="text-gray-700 hover:text-blue-600">
                My Plans
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}
