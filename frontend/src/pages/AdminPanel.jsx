import { useEffect, useState } from "react";
import { getDisputes, updateDispute, statuses } from "../services/api";
function AdminPanel() {
  const [disputes, setDisputes] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getDisputes().then(({ data }) => { if (active) setDisputes(data); })
      .catch(err => { if (active) setError(err.message); });
    return () => { active = false; };
  }, []);
  const updateStatus = async (id, status) => {
    try {
      const { data } = await updateDispute(id, { status });
      setDisputes(items => items.map(item => item.id === id ? data : item));
      setError("");
    } catch (err) { setError(err.message); }
  };
  return <section><h1>Demo admin</h1>
    <p className="muted">This screen illustrates status transitions only. It has no authentication or real administrative privileges.</p>
    {error && <p role="alert">{error}</p>}
    {disputes === null ? <p>Loading cases…</p> : disputes.length === 0 ? <p>No cases.</p> :
      <div className="grid">{disputes.map(d => <article className="card" key={d.id}>
        <h2>{d.project}</h2><p><b>Client:</b> {d.client}</p><p><b>Freelancer:</b> {d.freelancer}</p>
        <label>Status<select value={d.status} onChange={e => updateStatus(d.id, e.target.value)}>
          {statuses.map(status => <option key={status}>{status}</option>)}
        </select></label>
      </article>)}</div>}
  </section>;
}
export default AdminPanel;
