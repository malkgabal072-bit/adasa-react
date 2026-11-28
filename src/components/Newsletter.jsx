import { useState } from "react";

export default function Newsletter({ compact }) {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg("اكتب بريد إلكتروني صحيح");
    setMsg("تم الاشتراك بنجاح");
    setEmail("");
  };

  return (
    <form onSubmit={submit} className={compact ? "news compact" : "news"}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="أدخل بريدك الإلكتروني" />
      <button className="btn">اشترك</button>
      {msg && <small className="mut">{msg}</small>}
    </form>
  );
}
