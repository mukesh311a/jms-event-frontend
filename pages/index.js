import { useState } from "react";
import axios from "axios";
import QRCode from "qrcode.react";

const API = "https://YOUR-BACKEND-URL";

export default function Home() {
  const [user, setUser] = useState({});
  const [family, setFamily] = useState([]);
  const [done, setDone] = useState(null);

  const submit = async () => {
    const res = await axios.post(API + "/register", {
      user,
      family,
      donation: {}
    });
    setDone(res.data);
  };

  if (done) {
    return (
      <div>
        <h2>🎉 Registration Successful</h2>
        <p>ID: {done.regId}</p>
        <QRCode value={done.regId} />
        <p><b>Bring this ID card + one valid ID proof</b></p>
      </div>
    );
  }

  return (
    <div>
      <h1>JMS Family Get‑Together 2026</h1>
      <input placeholder="Name" onChange={e=>setUser({...user,name:e.target.value})}/>
      <input placeholder="Mobile" onChange={e=>setUser({...user,mobile:e.target.value})}/>
      <button onClick={submit}>Submit</button>
    </div>
  );
}