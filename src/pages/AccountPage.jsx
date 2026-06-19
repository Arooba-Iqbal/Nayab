import { useState } from 'react'
import { User, Package, Heart, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AccountPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({ email: '', password: '', name: '' })
  const [loggedIn, setLoggedIn] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoggedIn(true)
  }

  if (loggedIn) {
    return (
      <div className="page-container py-14 max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-gold-100 rounded-full flex items-center justify-center">
            <User size={24} className="text-gold-500" />
          </div>
          <div>
            <h1 className="font-serif text-2xl">Welcome back, {form.name || 'Customer'}</h1>
            <p className="text-sm text-gray-500">{form.email || 'customer@example.com'}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Package, title: 'My Orders', desc: 'View and track your orders', link: '/track-order' },
            { icon: Heart, title: 'Wishlist', desc: 'Your saved items', link: '/wishlist' },
            { icon: User, title: 'Profile Settings', desc: 'Update your information', link: '#' },
          ].map(({ icon: Icon, title, desc, link }) => (
            <Link key={title} to={link} className="border border-gray-100 p-6 hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-10 h-10 bg-gold-50 flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-gold-500" />
              </div>
              <div>
                <h3 className="font-medium text-sm">{title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <button onClick={() => setLoggedIn(false)} className="mt-8 flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 transition-colors">
          <LogOut size={15} /> Sign Out
        </button>
      </div>
    )
  }

  return (
    <div className="page-container py-14 max-w-md">
      <div className="text-center mb-8">
        <h1 className="font-serif text-3xl text-charcoal mb-2">{isLogin ? 'Sign In' : 'Create Account'}</h1>
        <p className="text-gray-500 text-sm">{isLogin ? 'Welcome back to Nishat' : 'Join the Nishat family'}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Full Name *</label>
            <input required type="text" placeholder="Fatima Khan" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" />
          </div>
        )}
        <div>
          <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Email Address *</label>
          <input required type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="input-field" />
        </div>
        <div>
          <label className="text-xs font-medium uppercase tracking-wider text-gray-600 block mb-1.5">Password *</label>
          <input required type="password" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} className="input-field" />
        </div>
        {isLogin && (
          <div className="text-right">
            <button type="button" className="text-xs text-gold-500 hover:text-gold-600 transition-colors">Forgot password?</button>
          </div>
        )}
        <button type="submit" className="btn-primary w-full">
          {isLogin ? 'Sign In' : 'Create Account'}
        </button>
      </form>

      <div className="text-center mt-6">
        <p className="text-sm text-gray-500">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button onClick={() => setIsLogin(!isLogin)} className="text-gold-500 hover:text-gold-600 ml-1 transition-colors">
            {isLogin ? 'Create one' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}
