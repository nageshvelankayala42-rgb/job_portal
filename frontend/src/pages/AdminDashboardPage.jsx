import { useEffect, useState } from 'react'
import { adminApplications, adminJobs, adminUsers } from '../services/portalApi'

export default function AdminDashboardPage() {
  const [state, setState] = useState({ loading: true, error: '', users: [], jobs: [], applications: [] })
  useEffect(() => {
    Promise.all([adminUsers(), adminJobs(), adminApplications()])
      .then(([users, jobs, applications]) => setState({ loading: false, error: '', users: users.data, jobs: jobs.data, applications: applications.data }))
      .catch((error) => setState((current) => ({ ...current, loading: false, error: error.message })))
  }, [])
  return <main className="page-shell content-page"><p className="eyebrow">Administrator</p><h1>Platform overview</h1>{state.loading ? <p>Loading dashboard…</p> : state.error ? <div className="empty-card"><h2>Admin access required</h2><p>{state.error}</p></div> : <div className="feature-grid"><article><span>USERS</span><h2>{state.users.length}</h2></article><article><span>JOBS</span><h2>{state.jobs.length}</h2></article><article><span>APPLICATIONS</span><h2>{state.applications.length}</h2></article></div>}</main>
}
