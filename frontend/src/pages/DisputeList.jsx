import { useEffect, useState } from "react";

import { getDisputes } from "../services/api";

import { Link } from "react-router-dom";

function DisputeList() {

  const [disputes, setDisputes] = useState([]);

  // load data from backend

  useEffect(() => {

    getDisputes().then((res) => {

      setDisputes(res.data);

    });

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h2>All Disputes</h2>

      <Link to="/create">

        <button>Create New Dispute</button>

      </Link>

      <Link to="/dashboard">

        <button>Go to Dashboard</button>

      </Link>

      {disputes.length === 0 ? (

        <p>No disputes found</p>

      ) : (

        disputes.map((d) => (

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

            <Link to={`/dispute/${d.id}`}>

              <button>View Details</button>

            </Link>

          </div>

        ))

      )}

    </div>

  );

}

export default DisputeList;
