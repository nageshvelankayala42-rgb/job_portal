import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { checkApiHealth } from './services/portalApi'
import HomePage from './pages/HomePage'
import JobsPage from './pages/JobsPage'
import JobDetailsPage from './pages/JobDetailsPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import CandidateDashboardPage from './pages/CandidateDashboardPage'
import ProfilePage from './pages/ProfilePage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import NotFoundPage from './pages/NotFoundPage'
import './App.css'

export default function App() {
  const [apiStatus, setApiStatus] = useState({ loading: true, online: false, message: '' })
  const refreshApiStatus = async () => {
    setApiStatus((current) => ({ ...current, loading: true }))
    try { const response = await checkApiHealth(); setApiStatus({ loading: false, online: response.data?.status === 'UP', message: '' }) }
    catch (error) { setApiStatus({ loading: false, online: false, message: error.message }) }
  }
  useEffect(() => { refreshApiStatus() }, [])
  return <BrowserRouter><Navbar apiStatus={apiStatus} /><Routes>
    <Route path="/" element={<HomePage apiStatus={apiStatus} onRefresh={refreshApiStatus} />} />
    <Route path="/jobs" element={<JobsPage apiStatus={apiStatus} />} />
    <Route path="/jobs/:jobId" element={<JobDetailsPage apiStatus={apiStatus} />} />
    <Route path="/login" element={<LoginPage apiStatus={apiStatus} />} />
    <Route path="/register" element={<RegisterPage apiStatus={apiStatus} />} />
    <Route path="/candidate/dashboard" element={<CandidateDashboardPage apiStatus={apiStatus} />} />
    <Route path="/candidate/profile" element={<ProfilePage apiStatus={apiStatus} />} />
    <Route path="/admin" element={<AdminDashboardPage apiStatus={apiStatus} />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></BrowserRouter>
}
