// import React from 'react'

// export default function Profile({user}){
//   if(!user) return <div className="bg-white p-6 rounded shadow">Please login</div>
//   return (
//     <div className="bg-white p-6 rounded shadow">
//       <h3 className="font-semibold">Profile</h3>
//       <p className="mt-2">Name: {user.name}</p>
//       <p>Email: {user.email}</p>
//     </div>
//   )
// }

import React from "react";

export default function Profile({ user }) {
  if (!user)
    return (
      <div className="bg-white p-6 rounded-2xl shadow text-center">
        <div className="text-slate-600">Please login to view your profile.</div>
      </div>
    );

  // Avatar initials
  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      
      {/* Profile header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
            {initials}
          </div>
          <div>
            <h3 className="text-xl font-semibold">{user.name}</h3>
            <div className="text-blue-200 text-sm">Raynott Fintech User</div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-4">
        {/* Email */}
        <div className="bg-slate-50 p-4 rounded-xl">
          <div className="text-xs text-slate-500 uppercase font-medium">Email</div>
          <div className="text-slate-700 mt-1">{user.email}</div>
        </div>

        {/* ID */}
        <div className="bg-slate-50 p-4 rounded-xl">
          <div className="text-xs text-slate-500 uppercase font-medium">User ID</div>
          <div className="text-slate-700 mt-1">{user._id}</div>
        </div>

        {/* Joined */}
        <div className="bg-slate-50 p-4 rounded-xl">
          <div className="text-xs text-slate-500 uppercase font-medium">Member Since</div>
          <div className="text-slate-700 mt-1">
            {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
          </div>
        </div>
      </div>
    </div>
  );
}
