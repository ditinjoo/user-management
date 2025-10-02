import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaBuilding, FaPhone, FaGlobe, FaMapMarkerAlt } from "react-icons/fa";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const localUser = savedUsers.find((u) => u.id === parseInt(id));

    if (localUser) {
      setUser(localUser);
    } else {
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res) => res.json())
        .then((data) => setUser(data));
    }
  }, [id]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <p className="text-xl text-gray-500">Loading...</p>
      </div>
    );
  }

  // Përdor default empty strings për fushat që mund të mungojnë
  const address = user.address
    ? `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`
    : "N/A";

  const company = user.company?.name || "N/A";
  const phone = user.phone || "N/A";
  const website = user.website || "N/A";

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="card w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-primary">{user.name}</h1>
          <Link to="/" className="btn btn-outline btn-primary flex items-center gap-2">
            <FaArrowLeft /> Back
          </Link>
        </div>

        <div className="space-y-4 text-lg">
          <p><span className="font-semibold">Email:</span> {user.email}</p>
          <p className="flex items-center gap-2"><FaPhone /> {phone}</p>
          <p className="flex items-center gap-2"><FaGlobe /> {website}</p>
          <p className="flex items-center gap-2"><FaBuilding /> {company}</p>
          <p className="flex items-center gap-2"><FaMapMarkerAlt /> {address}</p>
        </div>
      </div>
    </div>
  );
}
