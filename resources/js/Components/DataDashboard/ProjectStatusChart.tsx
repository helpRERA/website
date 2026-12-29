import { useMemo } from 'react'
import { MeasureUnit } from '../../rechart/chart-interfaces'
import BarWrapper from '../../rechart/BarWrapper'

interface Props {
  registeredProjects: { completion_document_count: number }[]
}

const statusUnits: MeasureUnit[] = [{
  axis: 'left',
  unit: 'projects',
  measurement: 'Registered Projects',
}]

export default function ProjectStatusChart({ registeredProjects }: Props) {
  const statusData = useMemo(() => {
    const completed = registeredProjects.filter((project) =>
      project.completion_document_count > 0
    ).length

    return [{
      status: 'Projects',
      'Ongoing Projects': registeredProjects.length - completed,
      'Completed Projects': completed,
    }]
  }, [registeredProjects])

  return (
    <div className='flex flex-col gap-4'>
      <div>
        <h2 className='text-[#085484] font-semibold text-lg md:text-[22px]' style={{ fontFamily: "'Urbanist', sans-serif" }}>
          Registered Projects by Status
        </h2>
      </div>
      <div className='h-80 w-full'>
        <BarWrapper
          xLabel=''
          yLabel='Registered Projects'
          xAxisKey='status'
          measurementUnits={statusUnits}
          dataset={statusData}
        />
      </div>
    </div>
  )
}
