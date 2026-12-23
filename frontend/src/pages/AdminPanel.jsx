import { useEffect, useState } from "react";

import { getDisputes, updateDispute } from "../services/api";


function AdminPanel() {

  const [disputes, setDisputes] = useState([]);

  // load all disputes

  const loadData = () => {

    getDisputes().then((res) => {

      setDisputes(res.data);

    });

  };

  useEffect(() => {

    loadData();

  }, []);

  // update status

  const updateStatus = async (id, status) => {

    await updateDispute(id, {

      status: status

    });

    loadData(); // refresh data

  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>Admin Panel</h2>

      {disputes.map((d) => (

        <div

          key={d.id}

          style={{

            border: "1px solid black",

            margin: "10px",

            padding: "10px"

          }}

        >

          <h3>{d.project}</h3>

          <p><b>Client:</b> {d.client}</p>

          <p><b>Freelancer:</b> {d.freelancer}</p>

          <p><b>Status:</b> {d.status}</p>

          {/* STATUS BUTTONS */}

          <button onClick={() => updateStatus(d.id, "Pending")}>

            Pending

          </button>

          <button onClick={() => updateStatus(d.id, "Under Review")}>

            Under Review

          </button>

          <button onClick={() => updateStatus(d.id, "Resolved")}>

            Resolved

          </button>

        </div>

      ))}

    </div>

  );

}

export default AdminPanel;
