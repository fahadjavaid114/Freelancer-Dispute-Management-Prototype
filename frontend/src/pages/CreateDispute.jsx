import { useState } from "react";

import { createDispute } from "../services/api";

function CreateDispute() {

  const [form, setForm] = useState({

    project: "",

    client: "",

    freelancer: "",

    amount: "",

    description: ""

  });

  const submit = async () => {

    await createDispute(form);

    alert("Dispute Created!");

  };

  return (

    <div>

      <h2>Create Dispute</h2>

      <input placeholder="Project"

        onChange={(e) => setForm({ ...form, project: e.target.value })} />

      <input placeholder="Client"

        onChange={(e) => setForm({ ...form, client: e.target.value })} />

      <input placeholder="Freelancer"

        onChange={(e) => setForm({ ...form, freelancer: e.target.value })} />

      <input placeholder="Amount"

        onChange={(e) => setForm({ ...form, amount: e.target.value })} />

      <textarea placeholder="Issue"

        onChange={(e) => setForm({ ...form, description: e.target.value })} />

      <button onClick={submit}>Submit</button>

    </div>

  );

}

export default CreateDispute;
