export default function LogTable({ logs, loading }){
  return (
    <div className="card" style={{ overflow:'auto' }}>
      <h3>Event Logs</h3>
      {loading ? <div>Loading...</div> : (
        <table>
          <thead>
            <tr><th>Time</th><th>Event</th><th>Src</th><th>Dst</th><th>Severity</th><th>Score</th></tr>
          </thead>
          <tbody>
            {logs.map(l=>(
              <tr key={l.id}>
                <td>{new Date(l.timestamp).toLocaleString()}</td>
                <td>{l.event}</td>
                <td>{l.source_ip}</td>
                <td>{l.dest_ip}</td>
                <td className={`sev-${l.severity}`}>{l.severity}</td>
                <td>{l.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
