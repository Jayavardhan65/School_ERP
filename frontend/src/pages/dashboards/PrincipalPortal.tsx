import React, { useState } from 'react'
import { Shield, BarChart3, CheckCircle, Key, PenTool } from 'lucide-react'

// Principal - Final Approvals
export const PrincipalApprovals: React.FC = () => {
  const [queue, setQueue] = useState([
    { id: 'APP-1029', student: 'Aria Dev', grade: 'Class 1', remarks: 'VP Donna: Candidate criteria satisfied. Eligible for admission.', status: 'Pending Principal Signature' },
  ])
  const [signingId, setSigningId] = useState<string | null>(null)
  const [isSigned, setIsSigned] = useState(false)

  const handleSign = (id: string) => {
    setSigningId(id)
    setTimeout(() => {
      setQueue(queue.filter((item) => item.id !== id))
      setSigningId(null)
      setIsSigned(true)
    }, 3000)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-500" />
            Executive Approval Queue
          </h2>
          <p className="text-xs text-slate-500 mt-1">Review finalized profiles and apply cryptographic digital signature to issue Admission Letters</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-700 border border-red-100">
          Queue: {queue.length} Pending
        </span>
      </div>

      {isSigned && (
        <div className="mb-6 p-5 bg-emerald-50 border border-emerald-100 rounded-2xl space-y-2 text-emerald-800">
          <div className="flex items-center gap-2 font-bold text-sm">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            <span>Admission Confirmed & PDF Issued!</span>
          </div>
          <p className="text-xs text-emerald-600">
            Cryptographic key applied. The system has automatically generated the official Admission Letter for Aria Dev and sent an SMS link to the parent.
          </p>
        </div>
      )}

      {queue.length === 0 ? (
        <div className="p-8 text-center text-slate-400 space-y-2">
          <CheckCircle className="w-12 h-12 text-slate-300 mx-auto" />
          <h4 className="font-bold text-slate-700">All Approvals Completed</h4>
          <p className="text-xs">No pending student profiles require executive signatures.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {queue.map((item) => (
            <div key={item.id} className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              {/* Profile Card Header */}
              <div className="bg-slate-50 border-b border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{item.student}</h4>
                  <p className="text-slate-500 mt-0.5">Form Ref: {item.id} | Class: {item.grade}</p>
                </div>
                <span className="text-xs font-semibold text-red-600 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full">
                  {item.status}
                </span>
              </div>

              {/* Remarks Box */}
              <div className="p-5 space-y-4">
                <div className="bg-slate-50 border border-slate-150 p-3.5 rounded-xl text-xs space-y-2">
                  <span className="text-slate-400 font-bold block">Auditor Summary Timeline:</span>
                  <div className="space-y-1.5 text-slate-700 font-medium">
                    <p>• Operating Staff: Aadhaar document valid. Verified on 2026-07-09.</p>
                    <p>• Accounts: Registrations fees received & verified. Receipt #PAY-69230514.</p>
                    <p>• Vice Principal: Verified eligibility. Approved for Principal sign.</p>
                  </div>
                </div>

                {signingId === item.id ? (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center justify-center gap-3 text-red-700 text-xs font-semibold animate-pulse">
                    <PenTool className="w-4 h-4 text-red-500 animate-bounce" />
                    <span>Applying cryptographic digital signature DSC-2026-A23...</span>
                  </div>
                ) : (
                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors cursor-pointer">
                      Send Back
                    </button>
                    <button
                      onClick={() => handleSign(item.id)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg shadow-md shadow-red-600/10 transition-colors cursor-pointer"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      Digitally Sign & Confirm
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Principal - Digital Signatures Configuration
export const PrincipalSignatures: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Key className="w-5 h-5 text-red-500" />
            Digital Signature Certificates
          </h2>
          <p className="text-xs text-slate-500 mt-1">Configure and audit e-sign authorization credentials</p>
        </div>
      </div>

      <div className="p-5 border border-slate-200/80 rounded-2xl flex items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-slate-500 block mb-1">Active Certificate</span>
          <h4 className="text-sm font-bold text-slate-800">Principal Jessica Pearson eSign Key</h4>
          <span className="text-[10px] text-slate-400 block mt-1.5">Expires: Jan 2028 | Issuer: CCA India</span>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-bold">
          Active & Trusted
        </span>
      </div>
    </div>
  )
}

// Principal - System Analytics
export const PrincipalAnalytics: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-red-500" />
          ERP Core Systems Overview
        </h2>
        <p className="text-xs text-slate-500 mt-1">Cross-cutting health and enrollment dashboards across all deployment branches</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-700">
        <div className="p-4 border border-slate-100 rounded-xl space-y-3 text-xs">
          <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Multi-Tenant Status</h4>
          <div className="flex justify-between"><span>Active Schools (Tenants):</span> <span className="font-bold text-slate-800">4 Schools</span></div>
          <div className="flex justify-between"><span>Total Database Records:</span> <span className="font-bold text-slate-800">12,450 Rows</span></div>
          <div className="flex justify-between"><span>File Storage Utilization:</span> <span className="font-bold text-slate-800">14.8 GB / 50 GB (R2)</span></div>
        </div>

        <div className="p-4 border border-slate-100 rounded-xl space-y-3 text-xs">
          <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Tenant Scoping Safety</h4>
          <div className="flex justify-between"><span>Isolation Leaks Logged:</span> <span className="font-bold text-emerald-600">0 Leaks</span></div>
          <div className="flex justify-between"><span>Active Session Tokens:</span> <span className="font-bold text-slate-800">124 Tokens</span></div>
          <div className="flex justify-between"><span>Redis Egress Rate:</span> <span className="font-bold text-slate-800">1.2 MB/s</span></div>
        </div>
      </div>
    </div>
  )
}
