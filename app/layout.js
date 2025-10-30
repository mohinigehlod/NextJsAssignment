import './globals.css'
import './layout.css'

export const metadata = { title: 'NextCommerce' }

export default function RootLayout({ children }) {
  return (
    <html>
      <body className="p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">NextCommerce</h1>
          <nav className="mt-2 space-x-3">
            <a href="/">Home</a>
            <a href="/dashboard">Dashboard</a>
            <a href="/admin">Admin</a>
            <a href="/recommendations">Recommendations</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
