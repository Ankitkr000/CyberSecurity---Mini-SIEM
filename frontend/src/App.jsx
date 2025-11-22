import { useEffect, useState } from 'react';
import axios from 'axios';
import LogTable from './components/LogTable';
import Dashboard from './components/Dashboard';

export default function App(){
  const [logs, setLogs] = useState([]);
  const [count, setCount] = useState(100);
  const [loading, setLoading] = useState(false);

  const fetchLogs = async (c=100) => {
    setLoading(true);
    try{
      const res = await axios.get(`http://localhost:5000/api/logs?count=${c}`);
      setLogs(res.data.logs || []);
    }catch(e){
      console.error('Fetch error', e);
      setLogs([]);
    }finally{
      setLoading(false);
    }
  };

  useEffect(()=>{ fetchLogs(count); }, []);

  return (
    <div className="app">
      <header>
        <h1>Mini SIEM — Security Event Viewer</h1>
        <div className="controls">
          <label>Log Count:
            <select value={count} onChange={e=>{ setCount(parseInt(e.target.value)); fetchLogs(parseInt(e.target.value)); }}>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={200}>200</option>
            </select>
          </label>
          <button onClick={()=>fetchLogs(count)}>Refresh</button>
        </div>
      </header>

      <main>
        <Dashboard logs={logs} />
        <LogTable logs={logs} loading={loading}/>
      </main>

      <footer>
        <small>Mini SIEM demo • For learning only</small>
      </footer>
    </div>
  );
}
