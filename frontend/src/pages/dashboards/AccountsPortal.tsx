import React, { useState } from 'react'
import { CheckSquare, Users, DollarSign, CheckCircle, Clock } from 'lucide-react'

// Accounts - Payments Dashboard
export const AccountsPayments: React.FC = () => {
  const stats = [
    { label: 'Total Fees Collected', value: '₹14.2 Lakhs', change: '+12% this week', icon: DollarSign, color: 'text-amber-500 bg-amber-50' },
    { label: 'Awaiting Verification', value: '3 Applications', change: 'Immediate attention', icon: Clock, color: 'text-blue-500 bg-blue-50 text-blue-500' },
    { label: 'Registered Students', value: '320 Students', change: 'Active this term', icon: Users, color: 'text-emerald-500 bg-emerald-50' },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-slate-500 block mb-1">{stat.label}</span>
                <span className="text-2xl font-extrabold text-slate-800">{stat.value}</span>
                <span className="text-[10px] font-bold text-slate-400 block mt-1.5">{stat.change}</span>
              </div>
              <div className={`p-3.5 rounded-xl ${stat.color} shrink-0`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          )
        })}
      </div>

      {/* Ledger Mocks */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <h2 className="text-base font-bold text-slate-800 mb-4">Recent Receipts Ledger</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-2.5 px-3">Receipt ID</th>
                <th className="py-2.5 px-3">Applicant</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 px-3">Gateway</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3 px-3 font-semibold text-slate-900">#PAY-69230514</td>
                <td className="py-3 px-3">Aria Dev</td>
                <td className="py-3 px-3 font-bold">₹45,000</td>
                <td className="py-3 px-3">Razorpay Webhook</td>
                <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-100">Settled</span></td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-slate-900">#PAY-69230511</td>
                <td className="py-3 px-3">Kabir Mehta</td>
                <td className="py-3 px-3 font-bold">₹45,000</td>
                <td className="py-3 px-3">PayU Webhook</td>
                <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-100">Settled</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// Accounts - Verification Queue


export const AccountsVerify: React.FC = () => {
  const [queue, setQueue] = useState([
    { id: 'APP-1029', student: 'Aria Dev', amount: '₹45,000', method: 'Razorpay', status: 'Payment Received' },
  ])
  const [verifiedId, setVerifiedId] = useState<string | null>(null)

  const handleVerify = (id: string) => {
    setVerifiedId(id)
    setTimeout(() => {
      setQueue(queue.filter((item) => item.id !== id))
      setVerifiedId(null)
    }, 2000)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-amber-500" />
            Fee Verification Queue
          </h2>
          <p className="text-xs text-slate-500 mt-1">Audit ledger logs against payment gateway transactions and approve receipt generation</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
          {queue.length} Pending
        </span>
      </div>

      {queue.length === 0 ? (
        <div className="p-8 text-center text-slate-400 space-y-2">
          <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
          <h4 className="font-bold text-slate-700">Verification Complete!</h4>
          <p className="text-xs">No pending transaction audits in the ledger inbox.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {queue.map((item) => (
            <div key={item.id} className="p-5 border border-slate-100 rounded-2xl hover:border-slate-200 transition-all space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{item.student}</h4>
                  <p className="text-slate-500 mt-1">Form Ref: {item.id} ({item.method})</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold text-slate-900 block">{item.amount}</span>
                  <span className="text-[10px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 mt-1 inline-block">
                    {item.status}
                  </span>
                </div>
              </div>

              {verifiedId === item.id ? (
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center justify-center gap-3 text-emerald-700 text-xs font-semibold animate-pulse">
                  <div className="w-3.5 h-3.5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                  <span>Updating status to "Fee Approved" and publishing PDF receipt...</span>
                </div>
              ) : (
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100/60">
                  <button
                    onClick={() => handleVerify(item.id)}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg shadow-md shadow-amber-600/10 transition-all cursor-pointer"
                  >
                    Verify & Generate Receipt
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
