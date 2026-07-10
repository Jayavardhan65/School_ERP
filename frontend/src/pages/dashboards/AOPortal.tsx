import React, { useState } from 'react'
import { PlusCircle, Trash2, Send, Save, CheckCircle, Bell, Clock, Eye } from 'lucide-react'

// Admission Officer (AO) - Mandatory Field Template Builder
export const AOTemplates: React.FC = () => {
  const [fields, setFields] = useState([
    { id: '1', label: 'Student Full Name', type: 'text', required: true },
    { id: '2', label: 'Date of Birth', type: 'date', required: true },
    { id: '3', label: 'Aadhaar Number', type: 'text', required: true },
  ])
  const [newLabel, setNewLabel] = useState('')
  const [newType, setNewType] = useState('text')
  const [isSaved, setIsSaved] = useState(false)

  const addField = () => {
    if (!newLabel.trim()) return
    setFields([
      ...fields,
      { id: Date.now().toString(), label: newLabel, type: newType, required: true },
    ])
    setNewLabel('')
  }

  const deleteField = (id: string) => {
    setFields(fields.filter((field) => field.id !== id))
  }

  const saveTemplate = () => {
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3000)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-blue-500" />
            Mandatory Field Builder
          </h2>
          <p className="text-xs text-slate-500 mt-1">Configure admission form questions dynamically per academic year</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
          Academic Year: 2026-27
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form: Field Editor */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/60 flex flex-col sm:flex-row items-end gap-3">
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Field Label Name
              </label>
              <input
                type="text"
                placeholder="e.g. Mother's Maiden Name"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 text-sm transition-all"
              />
            </div>
            <div className="w-full sm:w-40">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Field Type
              </label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-800 text-sm transition-all"
              >
                <option value="text">Text Box</option>
                <option value="number">Number</option>
                <option value="date">Date</option>
                <option value="select">Dropdown Choice</option>
              </select>
            </div>
            <button
              type="button"
              onClick={addField}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-blue-600/10 cursor-pointer"
            >
              Add Field
            </button>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Active Form Template Fields
            </span>
            {fields.map((field) => (
              <div
                key={field.id}
                className="flex items-center justify-between p-3.5 border border-slate-100 hover:border-slate-200 rounded-xl transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-slate-700">{field.label}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                    {field.type}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => deleteField(field.id)}
                  className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {isSaved && (
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-2 text-emerald-700 text-sm font-semibold">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span>Mandatory template saved & published successfully!</span>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={saveTemplate}
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Template Draft
            </button>
            <button
              onClick={saveTemplate}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm shadow-md shadow-blue-600/10 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Publish Form
            </button>
          </div>
        </div>

        {/* Right Preview Side */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200/60 rounded-2xl p-6">
          <h3 className="text-sm font-extrabold text-slate-800 mb-4 flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-blue-500" />
            Live Parent Portal Preview
          </h3>
          <div className="space-y-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            {fields.map((field) => (
              <div key={field.id}>
                <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                  {field.label} {field.required ? '*' : ''}
                </label>
                {field.type === 'select' ? (
                  <select disabled className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-400 text-xs outline-none">
                    <option>Select choice...</option>
                  </select>
                ) : (
                  <input
                    type={field.type}
                    disabled
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-400 text-xs outline-none"
                  />
                )}
              </div>
            ))}
            <button type="button" disabled className="w-full py-2 bg-slate-200 text-slate-400 rounded-lg text-xs font-semibold">
              Preview Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Admission Officer (AO) - Submitted Applications Queue
export const AOApplications: React.FC = () => {
  const applications = [
    { id: 'APP-1029', student: 'Aria Dev', date: '2026-07-09', status: 'Submitted by Parent' },
    { id: 'APP-1028', student: 'Kabir Mehta', date: '2026-07-08', status: 'Document Validated' },
    { id: 'APP-1027', student: 'Zara Khan', date: '2026-07-08', status: 'Re-submit' },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Submitted by Parent':
        return 'bg-blue-50 text-blue-700 border-blue-100'
      case 'Document Validated':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100'
      case 'Re-submit':
        return 'bg-rose-50 text-rose-700 border-rose-100'
      default:
        return 'bg-slate-50 text-slate-700 border-slate-100'
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-500" />
          Applications Review Inbox
        </h2>
        <p className="text-xs text-slate-500 mt-1">Manage, search, and audit all submitted school admissions</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <th className="py-3 px-4">Application ID</th>
              <th className="py-3 px-4">Student Name</th>
              <th className="py-3 px-4">Submission Date</th>
              <th className="py-3 px-4">Current Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-4 px-4 font-semibold text-slate-800">{app.id}</td>
                <td className="py-4 px-4 text-slate-700">{app.student}</td>
                <td className="py-4 px-4 text-slate-500">{app.date}</td>
                <td className="py-4 px-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${getStatusBadge(app.status)}`}>
                    {app.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-all">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Admission Officer (AO) - Notification Log History
export const AONotifications: React.FC = () => {
  const notifications = [
    { id: '1', recipient: 'Parent (John Doe)', channel: 'SMS/WhatsApp', msg: 'Admissions invitation link sent successfully.', time: '2 mins ago', status: 'Delivered' },
    { id: '2', recipient: 'Parent (Zara Khan)', channel: 'Email', msg: 'Application status update: Please re-upload Aadhaar.', time: '1 hour ago', status: 'Delivered' },
    { id: '3', recipient: 'Accounts Officer', channel: 'In-App', msg: 'Verification required: Payment received for APP-1028.', time: '3 hours ago', status: 'Delivered' },
  ]

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Bell className="w-5 h-5 text-blue-500" />
          Notification Broadcast logs
        </h2>
        <p className="text-xs text-slate-500 mt-1">Audit log of system-generated notifications sent to parents and staff</p>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <div key={notif.id} className="p-4 border border-slate-100 hover:border-slate-200 rounded-xl transition-all flex justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-700">{notif.recipient}</span>
                <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase tracking-wider">
                  {notif.channel}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1.5">{notif.msg}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 block">
                {notif.status}
              </span>
              <span className="text-[10px] text-slate-400 block mt-1.5">{notif.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
