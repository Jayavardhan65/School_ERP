import React, { useState } from 'react'
import { CheckSquare, UserCheck, ShieldCheck, XCircle, Info, Sparkles } from 'lucide-react'

// Operating Staff (OS) - Verify Documents
export const OSDocuments: React.FC = () => {
  const [remarks, setRemarks] = useState('')
  const [isChecked, setIsChecked] = useState(false)
  const [decision, setDecision] = useState<'Valid' | 'Invalid' | null>(null)

  const handleDecision = (status: 'Valid' | 'Invalid') => {
    setDecision(status)
    setIsChecked(true)
    setTimeout(() => setIsChecked(false), 3000)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-cyan-500" />
            Validate Documents
          </h2>
          <p className="text-xs text-slate-500 mt-1">Review uploads (Aadhaar, photo, birth certificate) and verify validity</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-100">
          Queue: 12 Pending
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Document Viewer Frame Mock */}
        <div className="lg:col-span-7 bg-slate-100 border border-slate-200 rounded-2xl p-6 min-h-[300px] flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
            <span>Viewing Document: aadhaar_card.pdf</span>
            <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">Aadhaar Card</span>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-3">
            <ShieldCheck className="w-16 h-16 text-indigo-400" />
            <div className="text-center">
              <h4 className="text-slate-700 font-bold text-sm">Aadhaar Mock Attachment</h4>
              <p className="text-xs text-slate-500 mt-1">Simulated ID: **** **** 9012 (Valid Signature Verified)</p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 text-[11px] text-slate-500 bg-white/60 rounded-lg p-2.5 border border-slate-200">
            <Info className="w-4 h-4 text-indigo-500 flex-shrink-0" />
            <span>Document details: File format PDF, Size 1.2 MB. Uploaded on 2026-07-09.</span>
          </div>
        </div>

        {/* Validation Action Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-2">Student Profile Reference</h3>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/60 text-xs space-y-1.5 text-slate-600">
              <div className="flex justify-between"><span className="font-semibold text-slate-500">Applicant:</span> <span className="font-bold text-slate-800">Aria Dev</span></div>
              <div className="flex justify-between"><span className="font-semibold text-slate-500">Form ID:</span> <span className="font-mono text-slate-800">APP-1029</span></div>
              <div className="flex justify-between"><span className="font-semibold text-slate-500">Grade:</span> <span className="font-bold text-slate-800">Class 1</span></div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Auditor Validation Remarks
            </label>
            <textarea
              rows={3}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g. Document clearly matches student profile details..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none text-slate-800 text-sm transition-all placeholder:text-slate-400"
            />
          </div>

          {isChecked && (
            <div className={`p-4 rounded-xl border flex items-center gap-2 text-sm font-semibold ${
              decision === 'Valid'
                ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                : 'bg-rose-50 border-rose-100 text-rose-700'
            }`}>
              {decision === 'Valid' ? <ShieldCheck className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
              <span>Status updated to: Document Validated ({decision === 'Valid' ? 'Valid' : 'Invalid'})</span>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => handleDecision('Invalid')}
              className="flex-1 flex items-center justify-center gap-2 py-3 border border-rose-200 bg-rose-50/50 hover:bg-rose-50 text-rose-700 font-bold rounded-xl text-sm transition-all cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
              Flag Invalid
            </button>
            <button
              onClick={() => handleDecision('Valid')}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl text-sm shadow-md shadow-cyan-600/10 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Mark Valid
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Operating Staff (OS) - Roll No & House Allocator
export const OSAllocator: React.FC = () => {
  const [allocation, setAllocation] = useState<{ rollNo: string; house: string } | null>(null)
  const [isAllocating, setIsAllocating] = useState(false)

  const handleAllocate = () => {
    setIsAllocating(true)
    setTimeout(() => {
      // Rule: [CLASS][YEAR][SEQ] -> e.g. C1-2026-004
      const roll = `C1-2026-004`
      const houses = ['Tagore House', 'Nehru House', 'Gandhi House', 'Bose House']
      const house = houses[Math.floor(Math.random() * houses.length)]
      setAllocation({ rollNo: roll, house })
      setIsAllocating(false)
    }, 2000)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-cyan-500" />
          Roll No & House Allocator
        </h2>
        <p className="text-xs text-slate-500 mt-1">Generate official identifiers and assign boarding houses for approved admissions</p>
      </div>

      <div className="max-w-xl mx-auto space-y-6 text-center">
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/60 text-left space-y-3">
          <h3 className="text-sm font-bold text-slate-800 border-b border-slate-200 pb-2">Target Applicant</h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block mb-0.5">Student Name:</span>
              <span className="font-bold text-slate-800">Aria Dev</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Class / Term:</span>
              <span className="font-bold text-slate-800">Class 1 (2026-27)</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Payment Ref:</span>
              <span className="font-semibold text-slate-800">#PAY-69230514</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Fee Status:</span>
              <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 inline-block">
                Fee Approved
              </span>
            </div>
          </div>
        </div>

        {isAllocating && (
          <div className="p-4 bg-cyan-50 border border-cyan-100 rounded-xl flex items-center justify-center gap-3 text-cyan-700 text-sm font-semibold animate-pulse">
            <div className="w-4 h-4 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            <span>Executing auto-allocation formula [CLASS][YEAR][SEQ]...</span>
          </div>
        )}

        {allocation && (
          <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Allocation Completed Successfully</span>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
              <div className="bg-white border border-slate-200/80 rounded-xl p-3 shadow-inner">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold mb-1">Assigned Roll No</span>
                <span className="text-base font-extrabold text-slate-800 font-mono">{allocation.rollNo}</span>
              </div>
              <div className="bg-white border border-slate-200/80 rounded-xl p-3 shadow-inner">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold mb-1">Boarding House</span>
                <span className="text-base font-extrabold text-indigo-700">{allocation.house}</span>
              </div>
            </div>
          </div>
        )}

        {!isAllocating && !allocation && (
          <button
            onClick={handleAllocate}
            className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl text-sm shadow-md shadow-cyan-600/10 transition-all cursor-pointer"
          >
            Allocate Roll No & House
          </button>
        )}
      </div>
    </div>
  )
}
