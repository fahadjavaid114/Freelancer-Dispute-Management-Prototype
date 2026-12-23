import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { getDisputeById, replyDispute } from "../services/api";

function DisputeDetails() {

  const { id } = useParams();

  const [dispute, setDispute] = useState(null);

  const [text, setText] = useState("");

  // load single dispute

  const loadDispute = () => {

    getDisputeById(id).then((res) => {

      setDispute(res.data);

    });

  };

  useEffect(() => {

    loadDispute();

  }, []);

  // send message

  const sendMessage = async () => {

    if (!text) return;

    await replyDispute(id, {

      sender: "Freelancer",

      text: text

    });

    setText("");

    loadDispute(); // refresh chat

  };

  if (!dispute) return <p>Loading...</p>;

  return (

    <div style={{ padding: "20px" }}>

      <h2>{dispute.project}</h2>

      <p><b>Status:</b> {dispute.status}</p>

      <hr />

      {/* CHAT SECTION */}

      <h3>Messages</h3>

      <div style={{ border: "1px solid gray", padding: "10px" }}>

        {dispute.messages.map((m, i) => (

          <div key={i} style={{ marginBottom: "10px" }}>

            <b>{m.sender}:</b> {m.text}

          </div>

        ))}

      </div>

      {/* INPUT BOX */}

      <div style={{ marginTop: "20px" }}>

        <input

          value={text}

          placeholder="Type reply..."

          onChange={(e) => setText(e.target.value)}

          style={{ width: "300px", padding: "5px" }}

        />

        <button onClick={sendMessage}>

          Send

        </button>

      </div>

    </div>

  );

}

export default DisputeDetails;
