import AppLayout from '../../Components/Layout/AppLayout/AppLayout'
import {
  District,
  Project,
  ProjectStatusType,
} from '../../DataStructures/krera_interfaces'
import ProjectUnitsChart from '../../Components/DataDashboard/ProjectUnitsChart'
import React, { useCallback, useMemo, useState } from 'react'
import ProjectAreaChart from '../../Components/DataDashboard/ProjectAreaChart'
import MapCustomControl from '../../leaflet/MapCustomControl'
import DashboardTopSection from '../../Components/DataDashboard/DashboardTopSection'
import ProjectCumulativeArea from '../../Components/DataDashboard/ProjectCumulativeArea'
import SelectList from '../../ui/form/SelectList'
import ComplaintDashboard from '../../Components/DataDashboard/ComplaintDashboard'
import ProjectStatusChart from '../../Components/DataDashboard/ProjectStatusChart'

export interface ApartmentTypeSummary {
  ProjectID: string
  type: string
  count: string
  District: string
  ProjectType: string
  ProjectYear: string
}


interface ComplaintYear {
  year: string
  count: number
}

interface ComplaintType {
  type: string
  count: number
}

interface ComplaintSource {
  source: string
  count: number
}

interface ComplaintItem {
  id: string | number
  complaintId: string | number
  complaintNo: string
  complaintYear: string
  complainantName: string
  respondentName: string
  projectName: string
  rulingByMaharera: number
  judgementByOfficer: number
  rulingDate: string | null
  interiumOrder: number
  finalOrder: number
  type: string
  tableName: string
  division: string
}

interface ComplaintDashboardData {
  total: number
  byYear: ComplaintYear[]
  byType: ComplaintType[]
  bySource: ComplaintSource[]
  finalOrders: number
  interimOrders: number
  recent: ComplaintItem[]
  selectedYear: string | null
}

interface Props {
  isInternalUser: boolean
  registeredProjects: (Pick<
    Project,
    | 'ID'
    | 'Name'
    | 'District'
    | 'PType'
    | 'ProjectStartDate'
    | 'ProjectEndDate'
    | 'TotalFloorAreaOfProjectProposedForRegistration'
    | 'TotalFloorAreaUnderResidentialUse'
    | 'TotalFloorAreaUnderOtherUse'
    | 'apartments'
    | 'project_type'
    | 'NumberOfResidentialUnits'
    | 'NumberOfCommercialUnits'
    | 'Area'
    | 'ProjectType'
    | 'ProjectYear'
  > & { completion_document_count: number })[]
  districts: District[]
  today: string
  promotersCount: number
  complaintsCount: number
  registeredAgents: number
  years: { year: string }[]
  projectTypes: ProjectStatusType[]
  apartmentTypeSummary: ApartmentTypeSummary[]
   complaintDashboard: ComplaintDashboardData
}

export default function DataDashboardPage({
  registeredProjects,
  districts,
  today,
  promotersCount,
  complaintsCount,
  registeredAgents,
  years,
  projectTypes,
  apartmentTypeSummary,
  isInternalUser,
  complaintDashboard,
}: Readonly<Props>) {

  /*
   * Dashboard tab
   */
  const [activeTab, setActiveTab] = useState<'projects' | 'complaints'>(
    'projects'
  )

  /*
   * Project dashboard filters
   */
  const [selectedDistrict, setSelectedDistrict] =
    React.useState<District | null>(null)

  const [selectedYear, setSelectedYear] = useState('')

  const [selectedProjectType, setSelectedProjectType] = useState('')

  const [projectName, setProjectName] = useState('')

  const [draftFilters, setDraftFilters] = useState({
    name: '', type: '', district: '', year: '',
  })

  /*
   * District selection
   */
  const handleDistrictChange = useCallback(
    (district: string | null) => {
      if (district == null || district === '') {
        setSelectedDistrict(null)
      } else {
        const districtRecord = districts.find(
          (d) => d.Districtname === district
        )

        setSelectedDistrict(districtRecord ?? null)
      }
    },
    [districts]
  )

  /*
   * Filter projects
   */
  const filteredProjects = useMemo(() => {
    return registeredProjects.filter((project) => {
      return (
        (
          selectedDistrict == null ||
          String(project.District) === String(selectedDistrict.Districtcode)
        ) &&
        (
          selectedProjectType === '' ||
          String(project.ProjectType) === String(selectedProjectType)
        ) &&
        (selectedYear === '' || String(project.ProjectYear) === String(selectedYear)) &&
        (
          projectName === '' ||
          (
            project.Name &&
            project.Name
              .toLowerCase()
              .includes(projectName.toLowerCase())
          )
        )
      )
    })
  }, [
    registeredProjects,
    selectedDistrict,
    selectedProjectType,
    projectName,
    selectedYear,
  ])

  const districtChoropleth = useMemo(() => districts.map((district) => ({
    district: district.Districtname,
    project_count: filteredProjects.filter((project) =>
      String(project.District) === String(district.Districtcode)
    ).length,
  })), [districts, filteredProjects])

  const filteredApartmentTypes = useMemo(() => {
    const ids = new Set(filteredProjects.map((project) => String(project.ID)))
    return apartmentTypeSummary.filter((item) => ids.has(String(item.ProjectID)))
  }, [apartmentTypeSummary, filteredProjects])

  /*
   * Total units
   */
  const unitsRegistered = useMemo(() => {
    return filteredProjects.reduce((acc, p) => {
      return (
        acc +
        Number(p.NumberOfResidentialUnits || 0) +
        Number(p.NumberOfCommercialUnits || 0)
      )
    }, 0)
  }, [filteredProjects])

  /*
   * Reset project filters
   */
  const resetProjectFilters = () => {
    setDraftFilters({ name: '', type: '', district: '', year: '' })
    setProjectName('')
    setSelectedProjectType('')
    handleDistrictChange(null)
    setSelectedYear('')
  }

  return (
    <AppLayout>

      {/* --------------------------------------------------
          HERO
      -------------------------------------------------- */}

      <div className='relative flex h-[320px] md:min-h-[475px] w-full flex-col items-center justify-center bg-[url("/imge/newhome.webp")] bg-cover bg-center'>

        <div className='absolute inset-0 bg-black/40'></div>

        <div className='z-10 flex flex-col items-center text-white pt-12 md:pt-16 pb-10 md:pb-4'>

          <h1
            className='text-3xl font-bold md:text-4xl lg:text-5xl'
            style={{
              fontFamily: "'Urbanist', sans-serif",
            }}
          >
            Statistics
          </h1>

          <div className='mt-2 text-sm font-medium flex gap-2 items-center text-gray-200'>

            <a
              href='/'
              className='hover:text-white transition-colors'
            >
              Home
            </a>

            <span>&gt;</span>

            <span className='text-white'>
              Statistics
            </span>

          </div>

        </div>

      </div>

      {/* --------------------------------------------------
          DASHBOARD CONTENT
      -------------------------------------------------- */}

      <div className='cmpad relative z-20 mx-auto -mt-24 flex w-full flex-col pb-10 md:-mt-28'>

        {/* --------------------------------------------------
            TABS
        -------------------------------------------------- */}

        <div className='mb-6 flex justify-center'>

          <div className='inline-flex rounded-xl bg-white p-1.5 shadow-[0_0_15px_rgba(0,0,0,0.1)]'>

            <button
              type='button'
              onClick={() => setActiveTab('projects')}
              className={`rounded-lg px-6 md:px-10 py-3 text-sm font-semibold transition-all ${
                activeTab === 'projects'
                  ? 'bg-[#0463A0] text-white shadow'
                  : 'text-[#0463A0] hover:bg-gray-100'
              }`}
            >
              Project Dashboard
            </button>

            <button
              type='button'
              onClick={() => setActiveTab('complaints')}
              className={`rounded-lg px-6 md:px-10 py-3 text-sm font-semibold transition-all ${
                activeTab === 'complaints'
                  ? 'bg-[#0463A0] text-white shadow'
                  : 'text-[#0463A0] hover:bg-gray-100'
              }`}
            >
              Complaint Dashboard
            </button>

          </div>

        </div>

        {/* ==================================================
            PROJECT DASHBOARD
        ================================================== */}

        {activeTab === 'projects' && (
          <>

            {/* --------------------------------------------------
                PROJECT FILTERS
            -------------------------------------------------- */}

            <div className='w-full'>

              <form onSubmit={(event) => {
                event.preventDefault()
                setProjectName(draftFilters.name.trim())
                setSelectedProjectType(draftFilters.type)
                handleDistrictChange(draftFilters.district)
                setSelectedYear(draftFilters.year)
              }} className='mb-8 rounded-xl bg-white p-6 shadow-[0_0_15px_rgba(0,0,0,0.1)]'>

                <h2
                  className='mb-6 text-[#085484] font-medium text-xl md:text-[27px]'
                  style={{
                    fontFamily: "'Urbanist', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  Data Dashboard
                </h2>

                <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>

                  {/* Project Name */}

                  <div className='flex flex-col'>

                    <label className='mb-2 text-sm font-medium text-[#0463A0]'>
                      Project Name
                    </label>

                    <input
                      type='text'
                      className='w-full h-[42px] rounded-lg border border-gray-300 p-2.5 text-sm focus:border-[#0463A0] focus:outline-none focus:ring-1 focus:ring-[#0463A0]'
                      placeholder='Enter Project Name'
                      value={draftFilters.name}
                      onChange={(e) => setDraftFilters({ ...draftFilters, name: e.target.value })}
                    />

                  </div>

                  {/* Project Type */}

                  <div className='flex flex-col'>

                    <label className='mb-2 text-sm font-medium text-[#0463A0]'>
                      Project Type
                    </label>

                    <SelectList
                      list={projectTypes}
                      dataKey='Id'
                      displayKey='TypeName'
                      setData={(value) => setDraftFilters({ ...draftFilters, type: value })}
                      data={draftFilters.type}
                      showAllOption
                      allOptionText='Select Project Type'
                      className='rounded-lg border-gray-300 py-2.5 text-sm h-[42px]'
                    />

                  </div>

                  {/* District */}

                  <div className='flex flex-col'>

                    <label className='mb-2 text-sm font-medium text-[#0463A0]'>
                      District
                    </label>

                    <select
                      className='w-full h-[42px] rounded-lg border border-gray-300 bg-white p-2.5 text-sm focus:border-[#0463A0] focus:outline-none focus:ring-1 focus:ring-[#0463A0]'
                      value={draftFilters.district}
                      onChange={(e) =>
                        setDraftFilters({ ...draftFilters, district: e.target.value })
                      }
                    >

                      <option value=''>
                        Select District
                      </option>

                      {districts.map((d) => (
                        <option
                          key={d.Districtcode}
                          value={d.Districtname}
                        >
                          {d.Districtname}
                        </option>
                      ))}

                    </select>

                  </div>

                  {/* Year */}

                  <div className='flex flex-col'>

                    <label className='mb-2 text-sm font-medium text-[#0463A0]'>
                      Year
                    </label>

                    <SelectList
                      list={years}
                      dataKey='year'
                      displayKey='year'
                      setData={(value) => setDraftFilters({ ...draftFilters, year: value })}
                      data={draftFilters.year}
                      showAllOption
                      allOptionText='Select Year'
                      className='rounded-lg border-gray-300 py-2.5 text-sm h-[42px]'
                    />

                  </div>

                </div>

                {/* Buttons */}

                <div className='mt-6 flex gap-4'>

                  <button
                    type='submit'
                    className='rounded-md bg-[#0463A0] px-8 py-2 text-sm font-semibold text-white hover:bg-blue-800'
                  >
                    Search
                  </button>

                  <button
                    type='button'
                    className='rounded-md border border-[#0463A0] bg-white px-8 py-2 text-sm font-semibold text-[#0463A0] hover:bg-gray-50'
                    onClick={resetProjectFilters}
                  >
                    Reset
                  </button>

                </div>

              </form>

            </div>

            {/* --------------------------------------------------
                PROJECT SUMMARY
            -------------------------------------------------- */}

            <div className='mb-8'>

              <h2
                className='mb-4 text-[#085484] font-medium text-lg md:text-[22px]'
                style={{
                  fontFamily: "'Urbanist', sans-serif",
                  fontWeight: 500,
                }}
              >
                Summary Stats
              </h2>

              <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>

                {/* Registered Agents */}

                <div className='flex flex-col justify-center rounded-xl bg-white p-6 shadow-[0_0_15px_rgba(0,0,0,0.1)]'>

                  <div className='mb-4'>
                    <img
                      src='/svg/rgagent.svg'
                      alt='Registered Agents'
                      className='h-7 w-7 object-contain'
                    />
                  </div>

                  <h3 className='text-3xl font-bold text-gray-800'>
                    {registeredAgents}
                  </h3>

                  <p className='text-sm text-gray-500'>
                    Registered Agents
                  </p>

                </div>

                {/* Registered Projects */}

                <div className='flex flex-col justify-center rounded-xl bg-white p-6 shadow-[0_0_15px_rgba(0,0,0,0.1)]'>

                  <div className='mb-4'>
                    <img
                      src='/svg/rgprojects.svg'
                      alt='Registered Projects'
                      className='h-7 w-7 object-contain'
                    />
                  </div>

                  <h3 className='text-3xl font-bold text-gray-800'>
                    {registeredProjects.length}
                  </h3>

                  <p className='text-sm text-gray-500'>
                    Registered Projects
                  </p>

                </div>

                {/* Registered Promoters */}

                <div className='flex flex-col justify-center rounded-xl bg-white p-6 shadow-[0_0_15px_rgba(0,0,0,0.1)]'>

                  <div className='mb-4'>
                    <img
                      src='/svg/rgpromoter.svg'
                      alt='Registered Promoters'
                      className='h-7 w-7 object-contain'
                    />
                  </div>

                  <h3 className='text-3xl font-bold text-gray-800'>
                    {promotersCount}
                  </h3>

                  <p className='text-sm text-gray-500'>
                    Registered Promoters
                  </p>

                </div>

                {/* Complaints */}

                <div className='flex flex-col justify-center rounded-xl bg-white p-6 shadow-[0_0_15px_rgba(0,0,0,0.1)]'>

                  <div className='mb-4'>
                    <img
                      src='/svg/complaintsfiled.svg'
                      alt='Complaints Filed'
                      className='h-7 w-7 object-contain'
                    />
                  </div>

                  <h3 className='text-3xl font-bold text-gray-800'>
                    {complaintsCount}
                  </h3>

                  <p className='text-sm text-gray-500'>
                    Complaints Filed
                  </p>

                </div>

              </div>

            </div>

            {filteredProjects.length === 0 && (
              <p role='status' className='mb-6 rounded-lg bg-white p-4 text-gray-600'>
                No projects match the selected filters. Try another year or reset the filters.
              </p>
            )}

            {/* --------------------------------------------------
                PROJECT MAP + CHARTS
            -------------------------------------------------- */}

            <div className='grid grid-cols-1 gap-6 lg:grid-cols-12'>

              {/* Map */}

              <div className='flex flex-col gap-6 lg:col-span-4'>

                <div className='rounded-[20px] bg-white p-6 border border-[#E5E7EB]'>

                  <MapCustomControl
                    features={districtChoropleth}
                    title='Select a District'
                    handleDistrictChange={(district) => {
                      handleDistrictChange(district)
                      setDraftFilters((filters) => ({ ...filters, district: district ?? '' }))
                    }}
                  />

                </div>

              </div>

              {/* Charts */}

              <div className='flex flex-col gap-6 lg:col-span-8'>

                {/* Registered project status */}

                <div className='rounded-[20px] bg-white p-6 border border-[#E5E7EB]'>

                  <ProjectStatusChart
                    registeredProjects={filteredProjects}
                  />

                </div>

                {/* Selected district */}

                <div className='flex flex-col md:flex-row md:items-center justify-between rounded-[20px] md:rounded-l-[12px] border-l-[6px] border-[#085484] bg-[#F9FAFB] p-6 gap-4 md:gap-0'>

                  <div className='flex-1'>

                    <p className='text-sm text-gray-500'>
                      Selected District
                    </p>

                    <h3 className='text-xl font-bold text-[#0463A0]'>
                      {selectedDistrict?.Districtname || 'All Districts'}
                    </h3>

                  </div>

                  <div className='hidden md:block h-10 w-px bg-gray-200'></div>

                  <div className='flex-1 md:px-6'>

                    <p className='text-sm text-gray-500'>
                      Projects Registered
                    </p>

                    <h3 className='text-xl font-bold text-[#0463A0]'>
                      {filteredProjects.length}
                    </h3>

                  </div>

                  <div className='hidden md:block h-10 w-px bg-gray-200'></div>

                  {isInternalUser && <div className='flex-1 md:px-6'>

                    <p className='text-sm text-gray-500'>
                      Units Registered
                    </p>

                    <h3 className='text-xl font-bold text-[#0463A0]'>
                      {unitsRegistered.toLocaleString()}
                    </h3>

                  </div>}

                </div>

                {/* Project categorization */}

                <div className='rounded-[20px] bg-white p-6 border border-[#E5E7EB]'>

                  <h2
                    className='mb-4 text-[#085484] font-semibold text-lg md:text-[22px]'
                    style={{
                      fontFamily: "'Urbanist', sans-serif",
                    }}
                  >
                    Project Categorization Count
                  </h2>

                  <DashboardTopSection
                    registeredProjects={filteredProjects}
                    selectedYear={selectedYear}
                    selectedDistrict={selectedDistrict}
                    apartmentTypeSummary={filteredApartmentTypes}
                    selectedProjectType={selectedProjectType}
                  />

                </div>

                {/* Units */}

                {isInternalUser && <div className='rounded-[20px] bg-white p-6 border border-[#E5E7EB]'>

                  <ProjectUnitsChart
                    registeredProjects={filteredProjects}
                    selectedYear={selectedYear}
                    selectedDistrict={selectedDistrict}
                    today={today}
                  />

                </div>}

                {/* Area */}

                <div className='rounded-[20px] bg-white p-6 border border-[#E5E7EB]'>

                  <ProjectAreaChart
                    registeredProjects={filteredProjects}
                    districts={districts}
                    today={today}
                    selectedYear={selectedYear}
                    selectedDistrict={selectedDistrict}
                  />

                </div>

                {/* Cumulative Area */}

                <div className='rounded-[20px] bg-white p-6 border border-[#E5E7EB]'>

                  <ProjectCumulativeArea
                    registeredProjects={filteredProjects}
                    districts={districts}
                    today={today}
                    selectedYear={selectedYear}
                    selectedDistrict={selectedDistrict}
                  />

                </div>

              </div>

            </div>

          </>
        )}

        {/* ==================================================
            COMPLAINT DASHBOARD
        ================================================== */}

        {activeTab === 'complaints' && (
          <ComplaintDashboard
            complaintsCount={complaintsCount}
            complaintDashboard={complaintDashboard}
            isInternalUser={isInternalUser}
          />
        )}

      </div>

    </AppLayout>
  )
}
