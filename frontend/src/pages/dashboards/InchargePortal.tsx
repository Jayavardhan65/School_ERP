import React, { useState } from 'react'
import { CheckSquare, Clock, ArrowRight, ShieldCheck } from 'lucide-react'

// Admission Incharge - Validation Inbox
export const InchargeInbox: React.FC = () => {
  const [inbox, setInbox] = useState([
    { id: 'APP-1029', student: 'Aria Dev', grade: 'Class 1', docsStatus: 'Valid', feeStatus: 'Pending', status: 'Pending Incharge Approval' },
  ])
  const [approvedId, setApprovedId] = useState<string | null>(null)

  const handleApprove = (id: string) => {
    setApprovedId(id)
    setTimeout(() => {
      setInbox(inbox.filter((item) => item.id !== id))
      setApprovedId(null)
    }, 2000)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-violet-500" />
            Validation Inbox (Incharge)
          </h2>
          <p className="text-xs text-slate-500 mt-1">Review verified documents and forward recommendations to Vice Principal</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 border border-violet-100">
          Queue: {inbox.length} Pending
        </span>
      </div>

      {inbox.length === 0 ? (
        <div className="p-8 text-center text-slate-400 space-y-2">
          <ShieldCheck className="w-12 h-12 text-slate-300 mx-auto" />
          <h4 className="font-bold text-slate-700">Inbox Clear!</h4>
          <p className="text-xs">No pending applications require your attention.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inbox.map((app) => (
            <div
              key={app.id}
              className="p-5 border border-slate-100 hover:border-slate-200 rounded-2xl transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-800">{app.student}</span>
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {app.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Applying for: {app.grade}</p>
                </div>
                <span className="text-xs font-semibold text-violet-600 bg-violet-50 border border-violet-100 px-2.5 py-1 rounded-full self-start sm:self-auto">
                  {app.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-3 rounded-xl border border-slate-150">
                <div>
                  <span className="text-slate-400 block mb-0.5">Docs Validation:</span>
                  <span className="font-bold text-emerald-600">PASSED (Validated by OS)</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Fee Payment:</span>
                  <span className="font-bold text-amber-600">Awaiting accounts approval</span>
                </div>
              </div>

              {approvedId === app.id ? (
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center justify-center gap-3 text-emerald-700 text-xs font-semibold animate-pulse">
                  <div className="w-3.5 h-3.5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                  <span>Forwarding recommendation to Vice Principal queue...</span>
                </div>
              ) : (
                <div className="flex justify-end gap-2 pt-2">
                  <button className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors cursor-pointer">
                    Reject Application
                  </button>
                  <button
                    onClick={() => handleApprove(app.id)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-lg shadow-md shadow-violet-600/10 transition-colors cursor-pointer"
                  >
                    Approve & Forward
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Admission Incharge - Approval Status
export const InchargeStatus: React.FC = () => {
  const auditLogs = [
    { id: '1', app: 'Zara Khan (APP-1027)', action: 'Sent back to parent', operator: 'Incharge Clara', time: '10 mins ago' },
    { id: '2', app: 'Kabir Mehta (APP-1028)', action: 'Forwarded to Accounts', operator: 'Incharge Clara', time: '2 hours ago' },
  ]

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Clock className="w-5 h-5 text-violet-500" />
          Approval Log History
        </h2>
        <p className="text-xs text-slate-500 mt-1">Audit log of validation decisions taken by the admission office</p>
      </div>

      <div className="space-y-4">
        {auditLogs.map((log) => (
          <div
            key={log.id}
            className="p-4 border border-slate-100 hover:border-slate-200 rounded-xl transition-all flex items-start justify-between gap-4 text-xs"
          >
            <div>
              <span className="font-bold text-slate-700 block">{log.app}</span>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
                  {log.action}
                </span>
                <span className="text-slate-400">by {log.operator}</span>
              </div>
            </div>
            <span className="text-slate-400 font-semibold">{log.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
