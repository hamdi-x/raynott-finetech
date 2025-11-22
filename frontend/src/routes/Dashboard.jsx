// import React, {useEffect, useState} from 'react'
// import axios from 'axios'
// import { Link } from 'react-router-dom'

// export default function Dashboard({user}){
//   const [balance,setBalance] = useState(user?.balance || 0)
//   const [txs,setTxs] = useState([])

//   useEffect(()=>{
//     async function load(){
//       const token = localStorage.getItem('raynott_token')
//       if(!token) return
//       try{
//         const res = await axios.get('http://localhost:5000/api/transactions',{ headers:{ Authorization: `Bearer ${token}` }})
//         setBalance(res.data.balance)
//         setTxs(res.data.transactions.slice(0,5))
//       }catch(err){ console.warn(err) }
//     }
//     load();
//   },[])

//   return (
//     <div className="grid md:grid-cols-3 gap-6">
//       <div className="md:col-span-2">
//         <div className="bg-white p-6 rounded shadow">
//           <div className="flex items-center justify-between">
//             <div>
//               <h3 className="text-slate-500">Available balance</h3>
//               <div className="text-3xl font-semibold">₹{balance}</div>
//             </div>
//             <div>
//               <Link to="/transactions" className="px-3 py-2 bg-sky-600 text-white rounded">View transactions</Link>
//             </div>
//           </div>
//         </div>

//         <div className="mt-6 bg-white p-6 rounded shadow">
//           <h4 className="font-semibold mb-3">Recent transactions</h4>
//           {txs.length===0 ? <div className="text-sm text-slate-500">No recent activity</div> : (
//             <ul className="space-y-3">
//               {txs.map(t=> (
//                 <li key={t._id} className="flex justify-between items-center">
//                   <div>
//                     <div className="font-medium">{t.desc || (t.type==='credit' ? 'Credit' : 'Debit')}</div>
//                     <div className="text-sm text-slate-500">{new Date(t.date).toLocaleString()}</div>
//                   </div>
//                   <div className={t.type==='credit'? 'text-green-600' : 'text-red-600'}>
//                     {t.type==='credit' ? '+' : '-'}₹{t.amount}
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>

//       <div>
//         <div className="bg-white p-6 rounded shadow">
//           <h4 className="font-semibold mb-3">Quick actions</h4>
//           <Link to="/transactions" className="block mb-3 px-3 py-2 bg-slate-100 rounded">Send money</Link>
//           <button className="block w-full px-3 py-2 bg-sky-600 text-white rounded">Top up</button>
//         </div>
//       </div>
//     </div>
//   )
// }

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const inr = (v) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v);

export default function Dashboard({ user }) {
  const [balance, setBalance] = useState(user?.balance ?? 0);
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    async function load() {
      const token = localStorage.getItem("raynott_token");
      if (!token) return;
      setLoading(true);
      setErr("");
      try {
        const res = await axios.get("http://localhost:5000/api/transactions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBalance(res.data.balance ?? balance);
        setTxs((res.data.transactions || []).slice(0, 6));
      } catch (e) {
        console.warn(e);
        setErr("Could not fetch transactions");
      } finally {
        setLoading(false);
      }
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Main column */}
      <div className="md:col-span-2 space-y-6">
        {/* Balance card */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-blue-200">Available balance</h3>
              <div className="text-4xl font-extrabold mt-1">{inr(balance)}</div>
              <div className="text-sm text-blue-100 mt-2">Updated: {new Date().toLocaleString()}</div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/transactions"
                className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-lg text-sm font-medium hover:opacity-95 transition"
              >
                View full ledger
              </Link>

              <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg shadow">
                Top up
              </button>
            </div>
          </div>
        </div>

        {/* Recent transactions */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-slate-700">Recent transactions</h4>
            <Link to="/transactions" className="text-sm text-sky-600 hover:underline">
              See all
            </Link>
          </div>

          {loading ? (
            <div className="text-sm text-slate-500">Loading...</div>
          ) : err ? (
            <div className="text-sm text-red-500">{err}</div>
          ) : txs.length === 0 ? (
            <div className="text-sm text-slate-500">No recent activity</div>
          ) : (
            <ul className="space-y-3">
              {txs.map((t) => {
                const isCredit = t.type === "credit";
                return (
                  <li
                    key={t._id || `${t.amount}-${t.date}`}
                    className="flex items-center justify-between"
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
                        <div className="font-medium text-slate-700">{t.desc || (isCredit ? "Credit" : "Debit")}</div>
                        <div className="text-xs text-slate-400">{new Date(t.date).toLocaleString()}</div>
                      </div>
                    </div>

                    <div className={`font-semibold ${isCredit ? "text-green-600" : "text-red-600"}`}>
                      {isCredit ? "+" : "-"}{inr(t.amount)}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Right column (quick actions + summary) */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h4 className="font-semibold mb-4 text-slate-700">Quick actions</h4>
          <div className="space-y-3">
            <Link to="/send" className="block w-full text-left px-4 py-2 border border-slate-100 rounded-lg hover:bg-slate-50">
              Send money
            </Link>
            <Link to="/topup" className="block w-full text-left px-4 py-2 bg-sky-600 text-white rounded-lg">
              Top up wallet
            </Link>
            <Link to="/request" className="block w-full text-left px-4 py-2 border border-slate-100 rounded-lg hover:bg-slate-50">
              Request payment
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h4 className="font-semibold mb-3 text-slate-700">Balance breakdown</h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-lg bg-slate-50">
              <div className="text-slate-500">Savings</div>
              <div className="font-medium mt-1">{inr((balance * 0.6) | 0)}</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50">
              <div className="text-slate-500">Available</div>
              <div className="font-medium mt-1">{inr((balance * 0.4) | 0)}</div>
            </div>
            <div className="col-span-2 text-xs text-slate-400 mt-1">
              Tip: Tap <strong>Send money</strong> to quickly transfer funds.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
