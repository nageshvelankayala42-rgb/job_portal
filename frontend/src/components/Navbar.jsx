import { NavLink, Link } from 'react-router-dom'
export default function Navbar({ apiStatus }) {
  const label = apiStatus.loading ? 'Checking API' : apiStatus.online ? 'API connected' : 'API unavailable'
  return <header className="site-header"><Link className="brand" to="/">careerly<span>.</span></Link><nav aria-label="Main navigation"><NavLink to="/jobs">Jobs</NavLink><NavLink to="/candidate/dashboard">Candidate space</NavLink><NavLink to="/admin">Admin</NavLink></nav><div className="header-actions"><span className={`connection ${apiStatus.online ? 'online' : ''}`}>{label}</span><Link className="sign-in" to="/login">Sign in</Link><Link className="button button-primary compact" to="/register">Join now</Link></div></header>
}
