import { useState } from "react";
import axios from "axios";

const API = "https://YOUR-BACKEND-URL";

export default function Admin() {
  const [id, setId] = useState("");
  const [members, setMembers] = useState([]);

  const scan = async () => {
    const res = await axios.get(API + "/admin/" + id);
    setMembers(res.data);
  };

  const approve = async (mid) => {
    await axios.post(API + "/admin/approve", { memberId: mid });
    alert("Approved");
  };

  return (
    <div>
      <h2>Admin Verification</h2>
      <input placeholder="Registration ID" onChange={e=>setId(e.target.value)} />
      <button onClick={scan}>Fetch</button>

      {members.map(m => (
        <div key={m.id}>
          {m.full_name} ({m.serial_no})
          <button onClick={()=>approve(m.id)}>Approve</button>
        </div>
      ))}
    </div>
  );
}