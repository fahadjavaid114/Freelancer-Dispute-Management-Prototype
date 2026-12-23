import { useEffect, useState } from "react";

import { getDisputes } from "../services/api";

function Dashboard() {

  const [disputes, setDisputes] = useState([]);

  useEffect(() => {

    getDisputes().then((res) => {

      setDisputes(res.data);

    });

  }, []);

  // counts

  const total = disputes.length;

  const pending = disputes.filter(d => d.status === "Pending").length;

  const review = disputes.filter(d => d.status === "Under Review").length;

  const resolved = disputes.filter(d => d.status === "Resolved").length;

  return (

    <div style={{ padding: "20px" }}>

      <h2>📊 Dashboard</h2>

      <div style={{ display: "flex", gap: "20px" }}>

        <div style={{ border: "1px solid black", padding: "10px" }}>

          <h3>Total</h3>

          <p>{total}</p>

        </div>

        <div style={{ border: "1px solid orange", padding: "10px" }}>

          <h3>Pending</h3>

          <p>{pending}</p>

        </div>

        <div style={{ border: "1px solid blue", padding: "10px" }}>

          <h3>Under Review</h3>

          <p>{review}</p>

        </div>

        <div style={{ border: "1px solid green", padding: "10px" }}>

          <h3>Resolved</h3>

          <p>{resolved}</p>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;
