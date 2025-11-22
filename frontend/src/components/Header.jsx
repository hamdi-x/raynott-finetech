// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Header({user, onLogout}){
//   return (
//     <header className="bg-white shadow">
//       <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <div className="font-bold text-xl text-sky-600">Raynott</div>
//           <div className="text-sm text-slate-500">Fintech</div>
//         </div>
//         <nav className="flex items-center gap-4">
//           <Link to="/" className="text-slate-700">Dashboard</Link>
//           <Link to="/transactions" className="text-slate-700">Transactions</Link>
//           {user ? (
//             <>
//               <Link to="/profile" className="text-slate-700">{user.name}</Link>
//               <button onClick={onLogout} className="px-3 py-1 bg-slate-100 rounded">Logout</button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="px-3 py-1 bg-sky-600 text-white rounded">Login</Link>
//             </>
//           )}
//         </nav>
//       </div>
//     </header>
//   )
// }

import React from 'react'
import { Link } from 'react-router-dom'

export default function Header({ user, onLogout }) {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="font-extrabold text-2xl text-white tracking-wide">
            Raynott
          </div>
          <div className="text-sm text-blue-200 font-medium">
            Fintech
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <Link 
            to="/" 
            className="text-blue-100 hover:text-white transition font-medium"
          >
            Dashboard
          </Link>

          <Link 
            to="/transactions" 
            className="text-blue-100 hover:text-white transition font-medium"
          >
            Transactions
          </Link>

          {user ? (
            <>
              <Link 
                to="/profile" 
                className="text-blue-100 hover:text-white transition font-medium"
              >
                {user.name}
              </Link>

              <button
                onClick={onLogout}
                className="px-4 py-1.5 bg-white text-blue-700 font-semibold rounded-lg shadow-sm hover:bg-blue-50 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg shadow transition"
              >
                Login
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
