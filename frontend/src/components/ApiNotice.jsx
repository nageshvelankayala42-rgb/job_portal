export default function ApiNotice({ apiStatus, onRefresh }) {
  if (apiStatus.loading) return <div className="api-notice loading"><span className="spinner" /> Connecting to the job portal API…</div>
  if (apiStatus.online) return <div className="api-notice success"><div><b>Backend connected.</b><span>The live API is responding at localhost:8080.</span></div><button className="text-button" onClick={onRefresh}>Check again</button></div>
  return <div className="api-notice warning"><div><b>Backend module unavailable.</b><span>{apiStatus.message || 'The API could not be reached.'}</span></div>{onRefresh && <button className="text-button" onClick={onRefresh}>Retry connection</button>}</div>
}
