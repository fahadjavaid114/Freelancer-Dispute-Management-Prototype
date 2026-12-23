import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createDispute } from "../services/api";

const initial = { project: "", client: "", freelancer: "", amount: "", description: "" };
function CreateDispute() {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const set = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await createDispute(form);
      navigate("/dispute/" + data.id);
    } catch (err) {
      setError(err.message);
    }
  };
  return <section>
    <h1>Create dispute</h1>
    <p className="muted">Use fictional project and participant names only.</p>
    <form className="card form" onSubmit={submit}>
      <label>Project<input name="project" value={form.project} required maxLength={200} onChange={set} /></label>
      <label>Client alias<input name="client" value={form.client} required maxLength={200} onChange={set} /></label>
      <label>Freelancer alias<input name="freelancer" value={form.freelancer} required maxLength={200} onChange={set} /></label>
      <label>Fictional amount<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} required onChange={set} /></label>
      <label>Issue<textarea name="description" rows={5} value={form.description} required maxLength={2000} onChange={set} /></label>
      {error && <p role="alert">{error}</p>}
      <button type="submit">Create demo case</button>
    </form>
  </section>;
}
export default CreateDispute;
