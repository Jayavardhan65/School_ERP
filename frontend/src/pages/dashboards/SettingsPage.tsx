import React from 'react'
import { Settings, Sparkles } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

export const SettingsPage: React.FC = () => {
  const { user } = useAuthStore()

  if (!user) return null

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-500" />
          Portal Configurations
        </h2>
        <p className="text-xs text-slate-500 mt-1">Configure profile details and review active tenant-scoping parameters</p>
      </div>

      <div className="space-y-6">
        {/* User Info Card */}
        <div className="p-5 border border-slate-200/80 rounded-2xl bg-slate-50/50 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 border-b border-slate-200 pb-2">Active User Session</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block mb-0.5">Session User:</span>
              <span className="font-bold text-slate-800">{user.name}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Assigned Role:</span>
              <span className="font-bold text-indigo-600">{user.role}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Tenant School:</span>
              <span className="font-bold text-slate-800">{user.schoolName}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Tenant Scoping ID:</span>
              <span className="font-mono font-bold text-slate-800">{user.schoolId}</span>
            </div>
          </div>
        </div>

        {/* Tenant Scoping Note */}
        <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl flex items-start gap-3 text-indigo-800 text-xs">
          <Sparkles className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold block">Centralized Tenant Scoping Guard (NestJS Simulation)</span>
            <p className="text-indigo-600 leading-relaxed">
              Every request includes the verified `school_id` from the authorization JWT. The backend applies this value globally via interceptors, ensuring all DB queries are automatically isolated to `{user.schoolName}`.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
