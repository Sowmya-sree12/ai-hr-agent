import { Link } from 'react-router-dom'
import { Menu, X, Zap } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Upload Resume', path: '/resume-upload' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Chatbot', path: '/chatbot' },
  ]

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold gradient-text hover:opacity-80 transition-opacity">
            <Zap className="w-6 h-6 text-indigo-500" />
            <span>HR Agent</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-slate-300 hover:text-indigo-400 transition-colors duration-200 font-medium"
              >
                {link.name}
              </Link>
            ))}
            <button className="btn-primary text-sm">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block text-slate-300 hover:text-indigo-400 transition-colors font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button className="btn-primary w-full text-sm">
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
