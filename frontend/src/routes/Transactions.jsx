// import React, {useEffect, useState} from 'react'
// import axios from 'axios'

// export default function Transactions({user}){
//   const [txs,setTxs] = useState([])
//   const [amount,setAmount] = useState('')
//   const [type,setType] = useState('credit')
//   const [desc,setDesc] = useState('')
//   const [balance,setBalance] = useState(0)

//   useEffect(()=>{ load() },[])
//   async function load(){
//     const token = localStorage.getItem('raynott_token')
//     if(!token) return
//     const res = await axios.get('http://localhost:5000/api/transactions',{ headers:{ Authorization: `Bearer ${token}` }})
//     setTxs(res.data.transactions)
//     setBalance(res.data.balance)
//   }

//   async function submit(e){
//     e.preventDefault();
//     const token = localStorage.getItem('raynott_token')
//     try{
//       const res = await axios.post('http://localhost:5000/api/transactions',{type, amount: Number(amount), desc},{ headers:{ Authorization: `Bearer ${token}` }})
//       setBalance(res.data.balance)
//       setAmount(''); setDesc('')
//       await load()
//     }catch(err){ alert(err.response?.data?.error || 'Failed') }
//   }

//   return (
//     <div className="grid md:grid-cols-3 gap-6">
//       <div className="md:col-span-2 bg-white p-6 rounded shadow">
//         <h3 className="font-semibold">Transactions</h3>
//         <div className="text-sm text-slate-500 mb-4">Balance: ₹{balance}</div>
//         <ul className="space-y-3">
//           {txs.map(t=> (
//             <li key={t._id} className="flex justify-between">
//               <div>
//                 <div className="font-medium">{t.desc || t.type}</div>
//                 <div className="text-xs text-slate-500">{new Date(t.date).toLocaleString()}</div>
//               </div>
//               <div className={t.type==='credit'? 'text-green-600' : 'text-red-600'}>
//                 {t.type==='credit' ? '+' : '-'}₹{t.amount}
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>

//       <div className="bg-white p-6 rounded shadow">
//         <h4 className="font-semibold mb-3">New transaction</h4>
//         <form onSubmit={submit} className="space-y-3">
//           <select value={type} onChange={e=>setType(e.target.value)} className="w-full p-2 border rounded">
//             <option value="credit">Credit</option>
//             <option value="debit">Debit</option>
//           </select>
//           <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount" className="w-full p-2 border rounded" />
//           <input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" className="w-full p-2 border rounded" />
//           <button className="w-full bg-sky-600 text-white p-2 rounded">Submit</button>
//         </form>
//       </div>
//     </div>
//   )
// }

// frontend/src/routes/Transactions.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api"; // centralized axios instance (VITE_API_BASE_URL or localhost)

const inr = (v) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(v);

export default function Transactions({ user }) {
  const [txs, setTxs] = useState([]);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("credit");
  const [desc, setDesc] = useState("");
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    // api will attach token automatically via interceptor if present
    setError("");
    setLoading(true);
    try {
      const res = await api.get("/transactions");
      setTxs(res.data.transactions || []);
      setBalance(res.data.balance ?? 0);
    } catch (err) {
      console.error("Failed to load transactions:", err);
      setError(err?.response?.data?.error || "Failed to load transactions");
    } finally {
      setLoading(false);
    }
  }

  async function submit(e) {
    e.preventDefault();
    setError("");

    const num = Number(amount);
    if (!num || num <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/transactions", {
        type,
        amount: num,
        desc,
      });

      setBalance(res.data.balance);
      setAmount("");
      setDesc("");

      // refresh list
      await load();
    } catch (err) {
      console.error("Transaction failed:", err);
      setError(err?.response?.data?.error || "Transaction failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* LEFT — All transactions */}
      <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-slate-700 text-lg">All Transactions</h3>
            <div className="text-sm text-slate-500">Current Balance: {inr(balance)}</div>
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
        </div>

        {loading ? (
          <div className="text-slate-500 text-sm">Loading...</div>
        ) : (
          <ul className="space-y-4">
            {txs.length === 0 && <div className="text-sm text-slate-500">No transactions yet.</div>}
            {txs.map((t) => {
              const isCredit = t.type === "credit";
              return (
                <li
                  key={t._id || t.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                        isCredit ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                      }`}
                    >
                      {isCredit ? "Cr" : "Db"}
                    </div>

                    <div>
                      <div className="font-medium text-slate-700">
                        {t.desc || (isCredit ? "Credit" : "Debit")}
                      </div>
                      <div className="text-xs text-slate-400">{new Date(t.date).toLocaleString()}</div>
                    </div>
                  </div>

                  <div className={`font-semibold ${isCredit ? "text-green-600" : "text-red-600"}`}>
                    {isCredit ? "+" : "-"}
                    {inr(t.amount)}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* RIGHT — Add new transaction */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h4 className="font-semibold mb-4 text-slate-700 text-lg">New Transaction</h4>

        <form onSubmit={submit} className="space-y-4">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-3 border rounded-lg"
          >
            <option value="credit">Credit</option>
            <option value="debit">Debit</option>
          </select>

          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            type="number"
            min="1"
            className="w-full p-3 border rounded-lg"
            required
          />

          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Description"
            className="w-full p-3 border rounded-lg"
          />

          <button
            type="submit"
            disabled={submitting}
            className={`w-full ${submitting ? "bg-slate-400" : "bg-blue-700 hover:bg-blue-800"} text-white p-3 rounded-lg font-semibold shadow`}
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
