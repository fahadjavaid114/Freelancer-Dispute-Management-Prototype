import { useEffect, useState } from "react";
import { getDisputes } from "../services/api";
import { Link } from "react-router-dom";
function DisputeList() {
  const [disputes, setDisputes] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getDisputes().then(({ data }) => { if (active) setDisputes(data); })
      .catch(err => { if (active) setError(err.message); });
    return () => { active = false; };
  }, []);
  return <section>
    <div className="section-heading"><h1>All disputes</h1><Link className="button" to="/create">Create case</Link></div>
    {error ? <p role="alert">{error}</p> : disputes === null ? <p>Loading cases…</p> :
      disputes.length === 0 ? <p>No disputes found.</p> :
      <div className="grid">{disputes.map(d => (
        <article className="card" key={d.id}>
          <span className="status">{d.status}</span><h2>{d.project}</h2>
          <p><b>Client:</b> {d.client}</p><p><b>Freelancer:</b> {d.freelancer}</p>
          <Link className="button secondary" to={"/dispute/" + d.id}>View details</Link>
        </article>
      ))}</div>}
  </section>;
}
export default DisputeList;
