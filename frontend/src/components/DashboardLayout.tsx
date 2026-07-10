import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import type { UserRole } from '../store/authStore'
import {
  School,
  LogOut,
  Shield,
  FileText,
  CheckSquare,
  CreditCard,
  PlusCircle,
  Clock,
  UserCheck,
  BarChart3,
  Settings,
  ChevronDown,
  Menu,
  X,
  Bell,
} from 'lucide-react'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, login, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false)

  if (!user) return null

  const roles: UserRole[] = [
    'Parent',
    'Admission Officer',
    'Operating Staff',
    'Admission Incharge',
    'Accounts',
    'Vice Principal',
    'Principal',
  ]

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'Parent':
        return 'from-emerald-500 to-teal-600'
      case 'Admission Officer':
        return 'from-blue-500 to-indigo-600'
      case 'Operating Staff':
        return 'from-cyan-500 to-blue-600'
      case 'Admission Incharge':
        return 'from-violet-500 to-purple-600'
      case 'Accounts':
        return 'from-amber-500 to-orange-600'
      case 'Vice Principal':
        return 'from-rose-500 to-pink-600'
      case 'Principal':
        return 'from-red-500 to-rose-600'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  const getNavigation = (role: UserRole) => {
    const common = [{ label: 'Settings', path: '/settings', icon: Settings }]
    switch (role) {
      case 'Parent':
        return [
          { label: 'Application Form', path: '/parent/form', icon: FileText },
          { label: 'Upload Documents', path: '/parent/documents', icon: PlusCircle },
          { label: 'Payment Gateway', path: '/parent/payment', icon: CreditCard },
          ...common,
        ]
      case 'Admission Officer':
        return [
          { label: 'Template Builder', path: '/ao/templates', icon: PlusCircle },
          { label: 'Applications Queue', path: '/ao/applications', icon: Clock },
          { label: 'Notification Logs', path: '/ao/notifications', icon: Bell },
          ...common,
        ]
      case 'Operating Staff':
        return [
          { label: 'Verify Documents', path: '/os/documents', icon: CheckSquare },
          { label: 'Roll & House Allocator', path: '/os/allocator', icon: UserCheck },
          ...common,
        ]
      case 'Admission Incharge':
        return [
          { label: 'Validation Inbox', path: '/incharge/inbox', icon: CheckSquare },
          { label: 'Approval Status', path: '/incharge/status', icon: Clock },
          ...common,
        ]
      case 'Accounts':
        return [
          { label: 'Payments Dashboard', path: '/accounts/payments', icon: CreditCard },
          { label: 'Verification Queue', path: '/accounts/verify', icon: CheckSquare },
          ...common,
        ]
      case 'Vice Principal':
        return [
          { label: 'Review Queue', path: '/vp/queue', icon: Clock },
          { label: 'Analytics Insights', path: '/vp/analytics', icon: BarChart3 },
          ...common,
        ]
      case 'Principal':
        return [
          { label: 'Final Approvals', path: '/principal/approvals', icon: Shield },
          { label: 'Digital Signatures', path: '/principal/signatures', icon: FileText },
          { label: 'System Analytics', path: '/principal/analytics', icon: BarChart3 },
          ...common,
        ]
      default:
        return common
    }
  }

  const handleRoleChange = (role: UserRole) => {
    login(role)
    setIsRoleDropdownOpen(false)
    // Redirect to correct dashboard path
    switch (role) {
      case 'Parent':
        navigate('/parent/form')
        break
      case 'Admission Officer':
        navigate('/ao/templates')
        break
      case 'Operating Staff':
        navigate('/os/documents')
        break
      case 'Admission Incharge':
        navigate('/incharge/inbox')
        break
      case 'Accounts':
        navigate('/accounts/payments')
        break
      case 'Vice Principal':
        navigate('/vp/queue')
        break
      case 'Principal':
        navigate('/principal/approvals')
        break
    }
  }

  const navItems = getNavigation(user.role)

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-slate-900 text-slate-300 border-r border-slate-800 shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className={`p-2 rounded-xl bg-gradient-to-tr ${getRoleColor(user.role)} text-white shadow-lg shadow-indigo-500/10`}>
            <School className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-white leading-tight">School ERP</h1>
            <span className="text-xs text-slate-500">v1.0 (Mock Engine)</span>
          </div>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            {user.role} Portal
          </div>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* User profile section */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold shadow-inner">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <h2 className="text-sm font-semibold text-slate-200 truncate">{user.name}</h2>
              <p className="text-xs text-slate-500 truncate">{user.schoolName}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-rose-900/40 hover:text-rose-400 border border-slate-700 hover:border-rose-900/30 rounded-lg text-sm font-medium text-slate-300 transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 bg-slate-900 text-white shadow-md z-20">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl bg-gradient-to-tr ${getRoleColor(user.role)} text-white`}>
            <School className="w-5 h-5" />
          </div>
          <h1 className="font-bold text-lg">School ERP</h1>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-1 hover:bg-slate-800 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-slate-900 text-slate-300 z-10 flex flex-col pt-20">
          <nav className="flex-1 px-6 py-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Link>
              )}
            )}
          </nav>
          <div className="p-6 border-t border-slate-800">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">
                {user.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-200">{user.name}</h2>
                <p className="text-xs text-slate-500">{user.schoolName}</p>
              </div>
            </div>
            <button
              onClick={() => {
                logout()
                setIsMobileMenuOpen(false)
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-rose-900/20 text-rose-400 border border-rose-900/30 rounded-lg text-sm font-semibold transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header (Demo Sandbox & Switcher) */}
        <div className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm z-10">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Demo Sandbox Environment</h2>
            <p className="text-xs text-slate-500">Currently presenting: <span className="font-semibold text-indigo-600">{user.role}</span> views</p>
          </div>

          {/* Quick Role Switcher for Clients */}
          <div className="relative">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center justify-between gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100/80 rounded-xl text-indigo-700 text-sm font-semibold transition-all duration-200"
            >
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${getRoleColor(user.role)}`}></span>
                <span>Switch Role Dashboard</span>
              </div>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isRoleDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isRoleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-30">
                <div className="px-4 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100 mb-1">
                  Select User View
                </div>
                {roles.map((role) => (
                  <button
                    key={role}
                    onClick={() => handleRoleChange(role)}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 flex items-center gap-2.5 transition-colors ${
                      user.role === role ? 'bg-indigo-50/50 font-bold text-indigo-700' : 'text-slate-700'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${getRoleColor(role)}`}></span>
                    {role}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
