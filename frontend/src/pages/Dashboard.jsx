import { useEffect, useState } from "react";
import { getDisputes, statuses } from "../services/api";
function Dashboard() {
  const [disputes, setDisputes] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getDisputes().then(({ data }) => { if (active) setDisputes(data); })
      .catch(err => { if (active) setError(err.message); });
    return () => { active = false; };
  }, []);
  return <section><h1>Dashboard</h1>
    <p className="muted">Counts reflect the current browser's fictional cases.</p>
    {error ? <p role="alert">{error}</p> : disputes === null ? <p>Loading metrics…</p> :
      <div className="grid metrics">{[["Total", disputes.length], ...statuses.map(s => [s, disputes.filter(d => d.status === s).length])].map(([label, count]) => <article className="card" key={label}><h2>{label}</h2><strong>{count}</strong></article>)}</div>}
  </section>;
}
export default Dashboard;
