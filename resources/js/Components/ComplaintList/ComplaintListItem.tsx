import { Complaint } from '../../Pages/ComplaintList/ComplaintListPage'
import React from 'react'

interface Properties {
  complaint: Complaint
  setComplaint: React.Dispatch<React.SetStateAction<Complaint | null>>
  onViewAppeal: (complaint: Complaint) => void
}

const ComplaintListItem = ({ complaint, setComplaint, onViewAppeal }: Properties) => {
  const projectId = complaint.ProjectId?.trim()
  const hasProject = complaint.HasProject === '1' && projectId !== undefined && projectId !== '' && Number(projectId) > 0

  return (
    <div className='flex flex-col md:flex-row bg-white rounded-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden w-full relative pl-1.5 md:pl-2 hover:shadow-md transition-shadow'>
      <div className='absolute left-0 top-0 bottom-0 w-1.5 md:w-2.5 bg-[#085484] rounded-l-[20px]'></div>
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_190px_170px] w-full p-4 md:p-6 lg:p-8 items-start xl:items-center gap-5'>

        {/* Col 1: Complaint Number & Project Name */}
        <div className='flex min-w-0 flex-col gap-4 md:gap-6 w-full border-b xl:border-b-0 xl:border-r border-gray-100/80 pb-4 xl:pb-0 xl:pr-6 [overflow-wrap:anywhere]'>
          <div className='flex flex-col gap-1.5'>
            <div className='flex items-center gap-2 text-[#085484] font-normal text-[15px] md:text-[16px]' style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <img src="/svg/pronum.svg" alt="Complaint Number" className="w-[13px] h-[13px] shrink-0 object-contain" />
              Complaint Number
            </div>
            <span className='text-[#444444] text-[13px] md:text-[14px] font-normal ml-6' style={{ fontFamily: "'DM Sans', sans-serif" }}>{complaint.ComplaintNo}</span>
          </div>
          <div className='flex flex-col gap-1.5'>
            <div className='flex items-center gap-2 text-[#085484] font-normal text-[15px] md:text-[16px]' style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <img src="/svg/projectname.svg" alt="Project Name" className="w-[13px] h-[13px] shrink-0 object-contain" />
              Project Name
            </div>
            <div className='ml-6 flex min-w-0 items-center gap-2'>
              <span className='min-w-0 text-[#444444] text-[13px] md:text-[14px] font-normal' style={{ fontFamily: "'DM Sans', sans-serif" }}>{complaint.ProjectName || '-'}</span>
              {hasProject && (
                <a
                  href={`/projects/${projectId}?lang=en`}
                  target='_blank'
                  rel='noreferrer'
                  aria-label={`View project: ${complaint.ProjectName || 'project'}`}
                  title='View project'
                  className='inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#fff4d6] text-[#9a6700] ring-1 ring-[#f0c75e] transition-colors hover:bg-[#ffe7a3] focus:outline-none focus:ring-2 focus:ring-[#085484] focus:ring-offset-2'
                >
                  <svg className='h-4 w-4' viewBox='0 0 24 24' fill='none' stroke='currentColor' aria-hidden='true'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z' />
                    <circle cx='12' cy='12' r='2.5' strokeWidth='2' />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Col 2: Complainant Name & Respondent Name */}
        <div className='flex min-w-0 flex-col gap-4 md:gap-6 w-full border-b xl:border-b-0 xl:border-r border-gray-100/80 pb-4 xl:pb-0 xl:pr-6 [overflow-wrap:anywhere]'>
          <div className='flex flex-col gap-1.5'>
            <div className='flex items-center gap-2 text-[#085484] font-normal text-[15px] md:text-[16px]' style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <img src="/svg/comnanem.svg" alt="Complainant Name" className="w-[13px] h-[13px] shrink-0 object-contain" />
              Complainant Name
            </div>
            <span className='text-[#444444] text-[13px] md:text-[14px] font-normal ml-6 leading-relaxed' style={{ fontFamily: "'DM Sans', sans-serif" }}>{complaint.ComplainantName || '-'}</span>
          </div>
          <div className='flex flex-col gap-1.5'>
            <div className='flex items-center gap-2 text-[#085484] font-normal text-[15px] md:text-[16px]' style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <img src="/svg/respond.svg" alt="Respondent Name" className="w-[13px] h-[13px] shrink-0 object-contain" />
              Respondent Name
            </div>
            <span className='text-[#444444] text-[13px] md:text-[14px] font-normal ml-6 leading-relaxed' style={{ fontFamily: "'DM Sans', sans-serif" }}>{complaint.RespondentName || '-'}</span>
          </div>
        </div>

        {/* Col 3: Orders */}
        <div className='flex min-w-0 flex-col gap-4 w-full border-b sm:border-b-0 xl:border-r border-gray-100/80 pb-4 sm:pb-0 xl:pr-6'>
          <div className='flex flex-col gap-1.5'>
            <div className='flex items-center gap-2 text-[#6c8cac] font-semibold text-[13px] md:text-[14px] uppercase' style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <img src="/svg/order1.svg" alt="" className="w-[13px] h-[13px] shrink-0 object-contain" />
              K-RERA ORDER
            </div>
            <div className='flex flex-col gap-1 ml-5 min-w-0'>
            {complaint.InteriumOrder === '1' && (
              <a href={complaint.Tbl_Name === 'RegisteredAppeal' ? `/appeal-file/${complaint.ID}` : `/complaint-file/${complaint.ComplaintNo}/${complaint.ComplainantName}`} target='_blank' rel='noreferrer' className='flex items-center justify-between gap-2 border border-gray-200 rounded-full px-3 py-1.5 text-[11.5px] md:text-[12px] text-gray-600 hover:bg-gray-50 hover:text-[#085484] transition-colors w-full min-w-0'>
                <span>Interim order</span>
                <svg className='w-3.5 h-3.5 shrink-0 text-[#085484]' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' /></svg>
              </a>
            )}
            {complaint.FinalOrder === '1' && (
              <a href={complaint.Tbl_Name === 'RegisteredAppeal' ? `/appeal-file/${complaint.ID}` : `/complaint-file/${complaint.ComplaintNo}/${complaint.ComplainantName}`} target='_blank' rel='noreferrer' className='flex items-center justify-between gap-2 border border-gray-200 rounded-full px-3 py-1.5 text-[11.5px] md:text-[12px] text-gray-600 hover:bg-gray-50 hover:text-[#085484] transition-colors w-full min-w-0'>
                <span>Final order</span>
                <svg className='w-3.5 h-3.5 shrink-0 text-[#085484]' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' /></svg>
              </a>
            )}
            {complaint.InteriumOrder !== '1' && complaint.FinalOrder !== '1' && <span className='text-[12px] text-gray-400'>Not Available</span>}
            </div>
          </div>
          <div className='flex flex-col gap-1.5'>
            <div className='flex items-center gap-2 text-[#6c8cac] font-semibold text-[13px] md:text-[14px] uppercase' style={{ fontFamily: "'DM Sans', sans-serif" }}>
              <img src="/svg/order1.svg" alt="" className="w-[13px] h-[13px] shrink-0 object-contain" />
              APPEAL ORDER
            </div>
            <div className='ml-5 min-w-0'>
              {complaint.AppealOrderID && complaint.AppealOrderAvailable === '1' ? (
                <a href={`/appeal-file/${complaint.AppealOrderID}`} target='_blank' rel='noreferrer' className='flex items-center justify-between gap-2 border border-gray-200 rounded-full px-3 py-1.5 text-[11.5px] md:text-[12px] text-gray-600 hover:bg-gray-50 hover:text-[#085484] transition-colors w-full min-w-0'>
                  <span className='min-w-0 truncate'>View appeal order</span>
                  <svg className='w-3.5 h-3.5 shrink-0 text-[#085484]' fill='none' stroke='currentColor' viewBox='0 0 24 24'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' /></svg>
                </a>
              ) : <span className='text-[12px] text-gray-400'>Not Available</span>}
            </div>
          </div>
        </div>
		
		
        {/* Col 4: Status */}
        {/* <div className='flex justify-start md:justify-center w-full md:w-[15%] shrink-0 border-b md:border-b-0 md:border-r border-gray-100/80 pb-4 md:pb-0 md:px-6'>
          {complaint.FinalOrder === '1' ? (
            <span className='bg-[#e3fbe3] text-[#2c982c] px-6 py-2 rounded-full text-[12px] font-medium min-w-[90px] text-center'>Closed</span>
          ) : (
            <span className='bg-orange-100 text-orange-700 px-6 py-2 rounded-full text-[12px] font-medium min-w-[90px] text-center'>Pending</span>
          )}
        </div> */}

        {/* Col 4: Actions */}
        <div className='flex min-w-0 flex-col gap-3 w-full'>
          {complaint.Tbl_Name === 'AlreadyRegisteredComplaints' && (
            <button
              className='w-full whitespace-nowrap bg-[#085484] text-white px-4 py-2.5 rounded-[8px] text-[12.5px] font-medium hover:bg-[#063e63] transition-colors text-center'
              onClick={() => setComplaint(complaint)}
            >
              View Case Details
            </button>
          )}
          {complaint.AppealOrderID && (
            <button
              type='button'
              onClick={() => onViewAppeal(complaint)}
              className='w-full whitespace-nowrap bg-[#085484] text-white px-4 py-2.5 rounded-[8px] text-[12.5px] font-medium hover:bg-[#063e63] transition-colors text-center'
            >
              View Appeal Details
            </button>
          )}
      </div>

    </div>
    </div >
  )
}

export default ComplaintListItem
