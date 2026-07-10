import React, { useState } from 'react'
import { FileText, UploadCloud, CreditCard, CheckCircle, ShieldAlert, Clock, Sparkles } from 'lucide-react'

// Parent - Application Form
export const ParentForm: React.FC = () => {
  const [isSaved, setIsSaved] = useState(false)
  const [formData, setFormData] = useState({
    studentName: 'Aria Dev',
    dob: '2016-05-12',
    aadhaar: '1234 5678 9012',
    secondLanguage: 'Spanish',
    hostelRequired: 'no',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 4000)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-500" />
            Dynamic Admission Form
          </h2>
          <p className="text-xs text-slate-500 mt-1">Fields driven dynamically by the Admission Officer's template</p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
          <Clock className="w-3.5 h-3.5" />
          <span>Status: Draft</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Student Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.studentName}
              onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800 text-sm transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Date of Birth *
            </label>
            <input
              type="date"
              required
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800 text-sm transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Aadhaar Number *
            </label>
            <input
              type="text"
              required
              value={formData.aadhaar}
              onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800 text-sm transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Second Language Option *
            </label>
            <select
              value={formData.secondLanguage}
              onChange={(e) => setFormData({ ...formData, secondLanguage: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-800 text-sm transition-all"
            >
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="German">German</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Hostel Accommodation Required?
            </label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="radio"
                  name="hostel"
                  value="yes"
                  checked={formData.hostelRequired === 'yes'}
                  onChange={() => setFormData({ ...formData, hostelRequired: 'yes' })}
                  className="w-4 h-4 text-emerald-500 focus:ring-emerald-500"
                />
                Yes
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="radio"
                  name="hostel"
                  value="no"
                  checked={formData.hostelRequired === 'no'}
                  onChange={() => setFormData({ ...formData, hostelRequired: 'no' })}
                  className="w-4 h-4 text-emerald-500 focus:ring-emerald-500"
                />
                No
              </label>
            </div>
          </div>
        </div>

        {isSaved && (
          <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-2 text-emerald-700 text-sm font-semibold">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>Form saved successfully as draft! Notifications generated.</span>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-all"
          >
            Save Draft
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-sm shadow-md shadow-emerald-600/10 transition-all"
          >
            Submit Application
          </button>
        </div>
      </form>
    </div>
  )
}

// Parent - Document Upload
export const ParentDocuments: React.FC = () => {
  const [uploads, setUploads] = useState({
    aadhaar: { name: 'aadhaar_card.pdf', size: '1.2 MB', status: 'Uploaded' },
    photo: { name: '', size: '', status: 'Pending' },
    marksheet: { name: 'grade_10_marksheet.pdf', size: '2.4 MB', status: 'Uploaded' },
    birthCert: { name: '', size: '', status: 'Pending' },
  })
  const [errorMsg, setErrorMsg] = useState('')

  const handleSimulateUpload = (key: keyof typeof uploads, fileName: string) => {
    setErrorMsg('')
    // Simulate size limit check (e.g. 5MB)
    const simulatedSize = (Math.random() * 4 + 0.5).toFixed(1) + ' MB'
    setUploads((prev) => ({
      ...prev,
      [key]: {
        name: fileName,
        size: simulatedSize,
        status: 'Uploaded',
      },
    }))
  }

  const handleSimulateError = () => {
    setErrorMsg('File size exceeds the 5MB limit. Please compress and try again.')
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <UploadCloud className="w-5 h-5 text-emerald-500" />
          Document Upload Center
        </h2>
        <p className="text-xs text-slate-500 mt-1">Upload verified files for document checking (Max size: 5MB)</p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2 text-rose-700 text-sm font-semibold">
          <ShieldAlert className="w-5 h-5 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="space-y-4">
        {Object.entries(uploads).map(([key, value]) => {
          const formattedKey = key === 'birthCert' ? 'Birth Certificate' : key.charAt(0).toUpperCase() + key.slice(1)
          return (
            <div
              key={key}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-slate-100 hover:border-slate-200 rounded-xl transition-all"
            >
              <div>
                <h4 className="text-sm font-bold text-slate-700">{formattedKey} *</h4>
                <p className="text-xs text-slate-500 mt-1">
                  {value.status === 'Uploaded' ? `${value.name} (${value.size})` : 'No file uploaded yet'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                    value.status === 'Uploaded'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                      : 'bg-amber-50 text-amber-700 border-amber-100'
                  }`}
                >
                  {value.status}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleSimulateUpload(key as keyof typeof uploads, `${key}_sample.pdf`)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all"
                  >
                    Upload Mock
                  </button>
                  {key === 'photo' && (
                    <button
                      onClick={handleSimulateError}
                      className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-lg transition-all"
                    >
                      Trigger Error
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Parent - Payment Screen
export const ParentPayment: React.FC = () => {
  const [paymentStatus, setPaymentStatus] = useState<'Unpaid' | 'Processing' | 'Paid'>('Unpaid')

  const handlePay = () => {
    setPaymentStatus('Processing')
    setTimeout(() => {
      setPaymentStatus('Paid')
    }, 2500)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-emerald-500" />
          Fees & Online Payment
        </h2>
        <p className="text-xs text-slate-500 mt-1">Pay the academic year security deposit and admission fee</p>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-semibold text-slate-500">Total Admission Fee</span>
          <span className="text-xl font-extrabold text-slate-800">₹45,000</span>
        </div>
        <div className="space-y-2 border-t border-slate-200/60 pt-4 text-xs text-slate-500">
          <div className="flex justify-between">
            <span>Tuition Deposit</span>
            <span>₹30,000</span>
          </div>
          <div className="flex justify-between">
            <span>Registration & Sports Fee</span>
            <span>₹10,000</span>
          </div>
          <div className="flex justify-between">
            <span>Lab & Library Deposit</span>
            <span>₹5,000</span>
          </div>
        </div>
      </div>

      {paymentStatus === 'Unpaid' && (
        <div>
          <button
            onClick={handlePay}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-emerald-600/10 active:scale-98"
          >
            Pay ₹45,000 via Razorpay
          </button>
        </div>
      )}

      {paymentStatus === 'Processing' && (
        <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-center gap-3 text-amber-700 text-sm font-semibold animate-pulse">
          <div className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <span>Contacting payment gateway. Please do not close this window...</span>
        </div>
      )}

      {paymentStatus === 'Paid' && (
        <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl flex flex-col items-center justify-center gap-3 text-center text-emerald-800">
          <CheckCircle className="w-12 h-12 text-emerald-500" />
          <div>
            <h4 className="font-extrabold text-lg">Payment Confirmed!</h4>
            <p className="text-xs text-emerald-600 mt-1">Receipt ID: #PAY-69230514</p>
          </div>
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-semibold mt-2">
            <Sparkles className="w-3 h-3" />
            <span>Webhook Sent: Payment Received</span>
          </div>
        </div>
      )}
    </div>
  )
}
