import { router } from '@inertiajs/react'
import React, { FormEvent, useEffect, useState } from 'react'
import useCustomForm from '../../hooks/useCustomForm'
import { Complaint } from '../../Pages/ComplaintList/ComplaintListPage'
import Button from '../../ui/button/Button'
import Input from '../../ui/form/Input'
import Pagination from '../../ui/table/Pagination'
import Table from '../../ui/table/Table'
import { Paginator } from '../../ui/ui_interfaces'
import FullSpinnerWrapper from '../../ui/FullSpinnerWrapper'
import ComplaintListItem from './ComplaintListItem'
import SelectList from '../../ui/form/SelectList'
import Modal from '../../ui/modal/Modal'
import { createPortal } from 'react-dom'
import ComplaintMoreInfo from './ComplaintMoreInfo'
import { ReliefSought } from '../../DataStructures/krera_interfaces'

const heads = [
  'Complaint No',
  'Complainant Name',
  'Respondent Name',
  'Project Name',
  'Order Detail',
  '',
]

const rulingTypes = [
  { value: 'all', label: 'All Judgements / Orders' },
  { value: 'Rulings of K-RERA Authority', label: 'Rulings of K-RERA Authority' },
  { value: 'Judgements by Adjudicating Officers', label: 'Judgements by Adjudicating Officers' },
]

const sort = [{ value: 'newest' }, { value: 'oldest' }]

const ComplaintList = ({
  complaints,
  oldSearch,
  oldProjectId,
  oldRulingBy,
  oldSort,
  reliefSought,
}: {
  complaints: Paginator<Complaint>
  oldSearch: string
  oldProjectId: string
  oldRulingBy: string
  oldSort: string
  reliefSought: ReliefSought[]
}) => {
  const [processing, setProcessing] = useState(false)
  const { form, setFormValue, setAll } = useCustomForm({
    search: '',
    project_id: oldProjectId,
    ruling_by: 'Rulings of K-RERA Authority',
    sort: '',
  })

  useEffect(() => {
    setAll({
      search: oldSearch,
      project_id: oldProjectId,
      ruling_by: oldRulingBy,
      sort: oldSort,
    })
  }, [oldSearch, oldProjectId, setAll, oldRulingBy, oldSort])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setProcessing(true)
    router.get(
      '/complaint-list',
      form,
      {
        onFinish: () => setProcessing(false),
      }
    )
  }

  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null)
  const [selectedAppeal, setSelectedAppeal] = useState<Complaint | null>(null)

  return (
    <div className='w-full'>
      {/* Search Card */}
      <div className='w-full rounded-[14px] bg-white p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 mb-8 relative z-30'>
        <h2 className='text-[20px] font-medium text-[#085484] mb-6' style={{ fontFamily: "'Urbanist', sans-serif" }}>
          Browse for Complaints
        </h2>
        <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-[1fr_35%] md:gap-x-8 gap-y-5 md:gap-y-0 items-start w-full'>
          {/* Input field */}
          <div className='flex w-full flex-col gap-2'>
            <label className='text-[#085484] text-[13px] font-medium tracking-wide'>
              Complaint No. / Respondent Name / Project Name / Year
            </label>
            <input
              type='text'
              placeholder='Enter Complaint No. / Respondent Name / Project Name / Year'
              value={form.search}
              onChange={(e) => setFormValue('search')(e.target.value)}
              className='bg-white rounded-md border border-gray-200 py-2.5 px-4 text-[13px] text-gray-800 focus:border-[#085484] focus:ring-1 focus:ring-[#085484] outline-none w-full'
            />
          </div>
          
          {/* Select field */}
          <div className='flex min-w-0 w-full flex-col gap-2'>
            <label className='text-[#085484] text-[13px] font-medium tracking-wide'>
              Judgement / Orders By
            </label>
            <div className='relative w-full'>
              <select 
                value={form.ruling_by}
                onChange={(e) => setFormValue('ruling_by')(e.target.value)}
                className='bg-white rounded-md border border-gray-200 py-2.5 pl-4 pr-10 truncate text-[13px] text-gray-800 focus:border-[#085484] focus:ring-1 focus:ring-[#085484] outline-none w-full min-w-0'
              >
                {rulingTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className='mt-1 md:mt-4 flex gap-3 md:col-start-1'>
            <button type='submit' className='bg-[#085484] text-white px-10 py-2.5 rounded-md font-medium text-[13px] hover:bg-[#063e63] transition-colors'>
              Search
            </button>
            <button 
              type='button' 
              onClick={() => {
                router.get('/complaint-list');
              }} 
              className='bg-white text-gray-600 border border-gray-300 px-10 py-2.5 rounded-md font-medium text-[13px] hover:bg-gray-50 transition-colors'
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      <FullSpinnerWrapper processing={processing}>
        {/* Results Info & Sort */}
        {complaints.data.length > 0 && (
          <div className='flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4 mt-6'>
            <div className='text-[13px] text-gray-500 font-medium tracking-wide'>
              Showing Results for {complaints.from}-{complaints.to} of {complaints.total} complaints
            </div>
            <div className='flex items-center gap-3'>
              <span className='text-[13px] text-gray-600 font-medium'>Sort By:</span>
              <div className='w-[140px] relative'>
                <select 
                  value={form.sort}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormValue('sort')(val);
                    router.get('/complaint-list', { ...form, sort: val });
                  }}
                  className='bg-white rounded-full border border-gray-300 py-1.5 px-4 text-[12.5px] text-gray-700 hover:border-gray-400 focus:border-[#085484] outline-none w-full appearance-none'
                >
                  <option value=''>Select Order</option>
                  <option value='newest'>Newest</option>
                  <option value='oldest'>Oldest</option>
                </select>
                <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500'>
                  <svg className='h-3.5 w-3.5' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M19 9l-7 7-7-7' /></svg>
                </div>
              </div>
            </div>
          </div>
        )}  
          {complaints.data.length === 0 && (
            <p className='py-10 text-center text-gray-600'>No complaints found matching your search.</p>
          )}
          <div className='flex flex-col gap-6'>
            {complaints.data?.map((complaint) => {
              return (
                <ComplaintListItem
                  complaint={complaint}
                  key={complaint.ComplaintNo}
                  setComplaint={setSelectedComplaint}
                  onViewAppeal={setSelectedAppeal}
                />
              )
            })}
          </div>
        
        <div className='my-10 flex justify-center'>
          <Pagination pagination={complaints} />
        </div>
        
        {selectedComplaint != null && typeof document !== 'undefined' && createPortal(
          <div className="fixed inset-0 z-[100000] pointer-events-none">
            <div className="pointer-events-auto">
              <Modal
                setShowModal={() => setSelectedComplaint(null)}
                title={`Complaint No: ${selectedComplaint.ComplaintNo}`}
              >
                <ComplaintMoreInfo
                  complaintId={selectedComplaint.ID}
                  reliefSought={reliefSought}
                />
              </Modal>
            </div>
          </div>,
          document.body
        )}
        {selectedAppeal != null && typeof document !== 'undefined' && createPortal(
          <div className='fixed inset-0 z-[100000] pointer-events-none'>
            <div className='pointer-events-auto'>
              <Modal
                setShowModal={() => setSelectedAppeal(null)}
                title={`Appeal Details: ${selectedAppeal.ComplaintNo}`}
              >
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 p-6'>
                  <div className='text-sm font-medium text-gray-600'>REFA No</div>
                  <div className='text-sm font-semibold text-gray-900'>{selectedAppeal.AppealRefaNo || 'Not Available'}</div>
                  <div className='text-sm font-medium text-gray-600'>K-RERA</div>
                  <div className='text-sm font-semibold text-gray-900'>{selectedAppeal.AppealKrerA || selectedAppeal.ComplaintNo}</div>
                  <div className='text-sm font-medium text-gray-600'>Name of Appellant</div>
                  <div className='text-sm font-semibold text-gray-900'>{selectedAppeal.AppealAppellantName || 'Not Available'}</div>
                  <div className='text-sm font-medium text-gray-600'>Respondent</div>
                  <div className='text-sm font-semibold text-gray-900'>{selectedAppeal.AppealRespondent || 'Not Available'}</div>
                </div>
              </Modal>
            </div>
          </div>,
          document.body
        )}
      </FullSpinnerWrapper>
    </div>
  )
}

export default ComplaintList
