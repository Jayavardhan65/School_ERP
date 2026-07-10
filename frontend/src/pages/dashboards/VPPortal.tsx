import React, { useState } from 'react'
import { Clock, BarChart3, CheckCircle, ArrowRight, CornerUpLeft } from 'lucide-react'

// Vice Principal - Review Queue
export const VPQueue: React.FC = () => {
  const [queue, setQueue] = useState([
    { id: 'APP-1029', student: 'Aria Dev', grade: 'Class 1', remarks: 'OS: Aadhaar validated. Incharge: Approved recommendations.', status: 'Pending VP Approval' },
  ])
  const [actioningId, setActioningId] = useState<string | null>(null)
  const [actionType, setActionType] = useState<'Approve' | 'SendBack' | null>(null)

  const handleAction = (id: string, type: 'Approve' | 'SendBack') => {
    setActionType(type)
    setActioningId(id)
    setTimeout(() => {
      setQueue(queue.filter((item) => item.id !== id))
      setActioningId(null)
      setActionType(null)
    }, 2000)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Clock className="w-5 h-5 text-rose-500" />
            Vice Principal Audit Queue
          </h2>
          <p className="text-xs text-slate-500 mt-1">Perform academic policy review and gatekeep approvals before Principal's final digital signature</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
          Queue: {queue.length} Pending
        </span>
      </div>

      {queue.length === 0 ? (
        <div className="p-8 text-center text-slate-400 space-y-2">
          <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
          <h4 className="font-bold text-slate-700">Review Inbox Clear!</h4>
          <p className="text-xs">All candidate recommendations have been processed.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {queue.map((item) => (
            <div key={item.id} className="p-5 border border-slate-100 rounded-2xl hover:border-slate-200 transition-all space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{item.student}</h4>
                  <p className="text-slate-500 mt-1">Form ID: {item.id} ({item.grade})</p>
                </div>
                <span className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-full">
                  {item.status}
                </span>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-150 text-xs">
                <span className="text-slate-400 block font-semibold mb-1">Previous Auditor Logs:</span>
                <p className="text-slate-700">{item.remarks}</p>
              </div>

              {actioningId === item.id ? (
                <div className={`p-3 border rounded-xl flex items-center justify-center gap-3 text-xs font-semibold animate-pulse ${
                  actionType === 'Approve' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-amber-50 border-amber-100 text-amber-700'
                }`}>
                  <div className={`w-3.5 h-3.5 border-2 border-t-transparent rounded-full animate-spin ${
                    actionType === 'Approve' ? 'border-emerald-500' : 'border-amber-500'
                  }`}></div>
                  <span>{actionType === 'Approve' ? 'Forwarding to Principal for digital signature...' : 'Routing back to Admission Incharge with notes...'}</span>
                </div>
              ) : (
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100/60">
                  <button
                    onClick={() => handleAction(item.id, 'SendBack')}
                    className="flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-lg transition-all cursor-pointer"
                  >
                    <CornerUpLeft className="w-3.5 h-3.5 text-slate-500" />
                    Send Back
                  </button>
                  <button
                    onClick={() => handleAction(item.id, 'Approve')}
                    className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg shadow-md shadow-rose-600/10 transition-all cursor-pointer"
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

// Vice Principal - Analytics Insights
export const VPAnalytics: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-rose-500" />
          Academic Admissions Insights
        </h2>
        <p className="text-xs text-slate-500 mt-1">Analytics on student enrollments, school ratios, and conversion trends</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-700">
        <div className="p-4 border border-slate-100 rounded-xl space-y-4">
          <h4 className="text-sm font-bold text-slate-800">Conversion funnel</h4>
          <div className="space-y-2.5 text-xs">
            <div>
              <div className="flex justify-between mb-1"><span>Forms scaffolded / opened:</span> <span className="font-bold">1,240</span></div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1"><span>Submitted by Parents:</span> <span className="font-bold">450</span></div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: '36%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1"><span>Admissions Confirmed:</span> <span className="font-bold">85</span></div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: '7%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border border-slate-100 rounded-xl flex flex-col justify-between">
          <h4 className="text-sm font-bold text-slate-800 mb-2">Key Enrollment Metrics</h4>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
              <span>Avg. processing speed per file:</span>
              <span className="font-bold text-rose-600">3.4 Days</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
              <span>Aadhaar mismatch rate:</span>
              <span className="font-bold text-rose-600">1.2%</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
              <span>Hostel demand (vs capacity):</span>
              <span className="font-bold text-rose-600">76% Utilized</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
