import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuthStore } from '../store/authStore'
import type { UserRole } from '../store/authStore'
import { School, ShieldAlert, Sparkles, KeyRound } from 'lucide-react'

const loginSchema = z.object({
  username: z.string().min(2, 'Username must be at least 2 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum([
    'Parent',
    'Admission Officer',
    'Operating Staff',
    'Admission Incharge',
    'Accounts',
    'Vice Principal',
    'Principal',
  ] as const),
})

type LoginFormInputs = z.infer<typeof loginSchema>

export const Login: React.FC = () => {
  const { login } = useAuthStore()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
      role: 'Parent',
    },
  })

  const onSubmit = (data: LoginFormInputs) => {
    // Simulated successful auth
    login(data.role)
  }

  const handleQuickSelect = (role: UserRole) => {
    setValue('role', role)
    const usernames: Record<UserRole, string> = {
      'Parent': 'parent_john',
      'Admission Officer': 'ao_sarah',
      'Operating Staff': 'os_mike',
      'Admission Incharge': 'incharge_clara',
      'Accounts': 'accounts_harvey',
      'Vice Principal': 'vp_donna',
      'Principal': 'principal_jessica',
    }
    setValue('username', usernames[role])
    setValue('password', 'password123')
  }

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'Parent':
        return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/25'
      case 'Admission Officer':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/25'
      case 'Operating Staff':
        return 'bg-cyan-500/10 text-cyan-600 border-cyan-500/25'
      case 'Admission Incharge':
        return 'bg-violet-500/10 text-violet-600 border-violet-500/25'
      case 'Accounts':
        return 'bg-amber-500/10 text-amber-600 border-amber-500/25'
      case 'Vice Principal':
        return 'bg-rose-500/10 text-rose-600 border-rose-500/25'
      case 'Principal':
        return 'bg-red-500/10 text-red-600 border-red-500/25'
      default:
        return 'bg-slate-500/10 text-slate-600 border-slate-500/25'
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-rose-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 z-10">
        {/* Left Info Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between text-slate-300 p-4 lg:p-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-600/10 border border-indigo-500/20 rounded-2xl text-indigo-400">
              <School className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">School ERP</h1>
              <p className="text-xs text-slate-500">Enterprise Administration Suite</p>
            </div>
          </div>

          <div className="my-12 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Client Presentation</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              One unified platform for modern schools.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Experience a highly structured, role-based approval engine, automated fee tracking, document validation, and parent engagement in a single deployment.
            </p>
          </div>

          <div className="text-xs text-slate-600">
            &copy; 2026 School ERP Inc. All rights reserved.
          </div>
        </div>

        {/* Right Form & Quick Select Panel */}
        <div className="lg:col-span-7 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 lg:p-10 shadow-2xl flex flex-col justify-between gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-indigo-400" />
              Sign in to Portal
            </h3>
            <p className="text-xs text-slate-500 mb-6">Select a profile below or enter credentials to start testing</p>

            {/* Quick Login Section */}
            <div className="mb-8">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">
                Quick Select Client Views
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-3 gap-2">
                {(
                  [
                    'Parent',
                    'Admission Officer',
                    'Operating Staff',
                    'Admission Incharge',
                    'Accounts',
                    'Vice Principal',
                    'Principal',
                  ] as UserRole[]
                ).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleQuickSelect(role)}
                    className={`px-3 py-2 text-xs font-semibold rounded-xl border text-center transition-all duration-200 cursor-pointer ${getRoleBadgeColor(
                      role
                    )} hover:scale-105 active:scale-95`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Role Profile
                </label>
                <select
                  {...register('role')}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all outline-none"
                >
                  <option value="Parent">Parent Portal</option>
                  <option value="Admission Officer">Admission Officer (AO)</option>
                  <option value="Operating Staff">Operating Staff (OS)</option>
                  <option value="Admission Incharge">Admission Incharge</option>
                  <option value="Accounts">Accounts Department</option>
                  <option value="Vice Principal">Vice Principal (VP)</option>
                  <option value="Principal">Principal</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    {...register('username')}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all outline-none placeholder:text-slate-700"
                    placeholder="Enter username"
                  />
                  {errors.username && (
                    <span className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      {errors.username.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    {...register('password')}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all outline-none placeholder:text-slate-700"
                    placeholder="Enter password"
                  />
                  {errors.password && (
                    <span className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      {errors.password.message}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 active:scale-98 disabled:opacity-50"
              >
                Sign In to Sandbox
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
