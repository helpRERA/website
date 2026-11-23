import { Head, Link, router } from '@inertiajs/react'
import { FormEvent, useEffect, useState } from 'react'
import ExpiredAgentList from '../../Components/AgentList/ExpiredAgentList'
import PaddedDashboardContent from '../../Components/Layout/Dashboard/PaddedDashboardContent'
import { Paginator } from '../../ui/ui_interfaces'
import { ExpiredAgent } from './AgentListPage'

interface Properties {
  expiredAgents: Paginator<ExpiredAgent>
  oldAgentName: string
}

const ExpiredAgentsPage = ({ expiredAgents, oldAgentName }: Properties) => {
  const [agentName, setAgentName] = useState(oldAgentName)

  useEffect(() => {
    setAgentName(oldAgentName)
  }, [oldAgentName])

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    router.get('/expired-agents', { agent_name: agentName }, { preserveState: true })
  }

  return (
    <PaddedDashboardContent>
      <Head title='Expired Agents' />
      <div className='rounded-lg bg-white p-6 shadow'>
        <h1 className='mb-5 text-2xl font-semibold'>Expired Agents</h1>
        <form onSubmit={search} className='mb-5 flex flex-wrap items-end gap-3'>
          <div>
            <label htmlFor='expired-agent-name' className='mb-1 block text-sm'>Agent Name</label>
            <input
              id='expired-agent-name'
              type='search'
              value={agentName}
              onChange={(event) => setAgentName(event.target.value)}
              maxLength={255}
              className='rounded border-gray-300'
            />
          </div>
          <button type='submit' className='rounded bg-primary-700 px-4 py-2 text-white'>Search</button>
          <Link href='/expired-agents' className='rounded border border-gray-300 px-4 py-2'>Reset</Link>
        </form>
        <p className='mb-4 text-sm text-gray-600'>{expiredAgents.total} Results</p>
        {expiredAgents.data.length > 0 ? (
          <ExpiredAgentList expiredAgents={expiredAgents} />
        ) : (
          <p className='py-6 text-gray-600'>No expired agents found.</p>
        )}
      </div>
    </PaddedDashboardContent>
  )
}

export default ExpiredAgentsPage
