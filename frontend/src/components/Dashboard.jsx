import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const COLORS = ['#06b6d4','#fbbf24','#fb7185','#f43f5e'];

export default function Dashboard({ logs }){
  const summary = useMemo(()=>{
    const bySeverity = { low:0, medium:0, high:0, critical:0 };
    let avgScore = 0;
    logs.forEach(l=>{
      bySeverity[l.severity] = (bySeverity[l.severity]||0)+1;
      avgScore += (l.score || 0);
    });
    avgScore = logs.length ? Math.round(avgScore / logs.length) : 0;
    return { bySeverity, avgScore };
  }, [logs]);

  const pieData = Object.keys(summary.bySeverity).map(k=>({ name:k, value: summary.bySeverity[k] }));

  return (
    <div className="card">
      <h3>Summary</h3>
      <div style={{ height:220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={40} outerRadius={80}>
              {pieData.map((entry, index)=> <Cell key={index} fill={COLORS[index%COLORS.length]} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display:'flex', justifyContent:'space-between', marginTop:8 }}>
        <div><strong>Total Events</strong><div>{logs.length}</div></div>
        <div><strong>Avg Score</strong><div>{summary.avgScore}</div></div>
      </div>
    </div>
  );
}
