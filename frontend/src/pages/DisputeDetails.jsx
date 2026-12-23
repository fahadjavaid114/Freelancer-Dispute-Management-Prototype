import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getDisputeById, replyDispute } from "../services/api";

function DisputeDetails() {
  const { id } = useParams();
  const [caseState, setCaseState] = useState({ id: null });
  const [text, setText] = useState("");
  const [sender, setSender] = useState("Freelancer");
  const [replyError, setReplyError] = useState("");
  useEffect(() => {
    let active = true;
    getDisputeById(id).then(({ data }) => { if (active) setCaseState({ id, data }); })
      .catch(err => { if (active) setCaseState({ id, error: err.message }); });
    return () => { active = false; };
  }, [id]);
  const sendMessage = async e => {
    e.preventDefault();
    try {
      const { data } = await replyDispute(id, { sender, text });
      setCaseState({ id, data });
      setText("");
      setReplyError("");
    } catch (err) { setReplyError(err.message); }
  };
  if (caseState.id !== id) return <p>Loading case…</p>;
  if (caseState.error) return <p role="alert">{caseState.error} <Link to="/">Return to cases</Link></p>;
  const dispute = caseState.data;
  return <section>
    <Link to="/">← Back to cases</Link>
    <h1>{dispute.project}</h1>
    <article className="card">
      <span className="status">{dispute.status}</span>
      <p><b>Client:</b> {dispute.client}</p><p><b>Freelancer:</b> {dispute.freelancer}</p>
      <p><b>Demo amount:</b> {dispute.amount}</p><p><b>Issue:</b> {dispute.description}</p>
    </article>
    <article className="card">
      <h2>Messages</h2>
      {dispute.messages.length === 0 ? <p>No messages yet.</p> : dispute.messages.map((m,i) => <p className="message" key={i}><b>{m.sender}:</b> {m.text}</p>)}
      <form className="form" onSubmit={sendMessage}>
        <label>Demo sender<select value={sender} onChange={e => setSender(e.target.value)}><option>Freelancer</option><option>Client</option></select></label>
        <label>Reply<textarea value={text} onChange={e => setText(e.target.value)} required maxLength={1000} /></label>
        {replyError && <p role="alert">{replyError}</p>}
        <button type="submit">Send demo reply</button>
      </form>
    </article>
  </section>;
}
export default DisputeDetails;
