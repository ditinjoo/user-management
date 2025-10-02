import React, { useState, useEffect } from "react";
import { FaUsers, FaSearch, FaBuilding, FaEnvelope, FaUser, FaSort } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", company: "" });
  const [errors, setErrors] = useState({});
  const [sortBy, setSortBy] = useState("name");
  const [sortAsc, setSortAsc] = useState(true);
  const [editingId, setEditingId] = useState(null);

  
  useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => {
      setUsers(data); // vendos të gjithë 10 user-at
      localStorage.setItem("users", JSON.stringify(data));
    });
}, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase())
  );

  const getSortedUsers = () => {
    return [...filteredUsers].sort((a, b) => {
      let valA, valB;
      if (sortBy === "company") {
        valA = a.company?.name || "";
        valB = b.company?.name || "";
      } else {
        valA = a[sortBy] || "";
        valB = b[sortBy] || "";
      }
      return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });
  };

  const sortedUsers = getSortedUsers();

  const validate = () => {
    const errs = {};
    if (!newUser.name.trim()) errs.name = "Name is required";
    if (!newUser.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(newUser.email)) errs.email = "Email is invalid";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    if (editingId) {
      // Update user
      const updatedUsers = users.map(u =>
        u.id === editingId ? { id: editingId, ...newUser, company: { name: newUser.company } } : u
      );
      setUsers(updatedUsers);
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      setEditingId(null);
    } else {
      // Add new user
      const id = users.length ? users[0].id + 1 : 1;
      const userToAdd = { id, ...newUser, company: { name: newUser.company } };
      setUsers([userToAdd, ...users]);
      localStorage.setItem("users", JSON.stringify([userToAdd, ...users]));
    }

    setNewUser({ name: "", email: "", company: "" });
    setErrors({});
    setModalOpen(false);
  };

  const toggleSort = (key) => {
    if (sortBy === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(key);
      setSortAsc(true);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white dark:bg-base-100 rounded-2xl shadow-2xl p-6 sm:p-8">
        {/* Title dhe Icon */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <h1 className="text-4xl font-extrabold text-primary">User List</h1>
          <div className="bg-primary text-white rounded-full mt-1 w-12 h-12 flex items-center justify-center text-2xl">
            <FaUsers />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          {/* Search */}
          <div className="form-control w-full sm:w-2/3 relative">
            <input
              type="text"
              placeholder="Search by name or email"
              className="input input-bordered input-primary w-full pr-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
              <FaSearch />
            </span>
          </div>

          {/* Add New User */}
          <button
            className="btn btn-primary w-full sm:w-auto mt-1"
            onClick={() => setModalOpen(true)}
          >
            Add New User
          </button>
        </div>

        {/* Sort By */}
        <div className="flex items-center gap-2 mb-4">
  <label className="flex items-center gap-1 font-semibold">
    <FaSort /> Sort by:
  </label>
  <select
    className="select select-bordered select-sm"
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
  >
    <option value="name">Name</option>
    <option value="email">Email</option>
    <option value="company">Company</option>
  </select>
  
</div>

        {/* User Table */}
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full rounded-lg">
            <thead>
              <tr className="bg-primary text-white text-lg">
                <th className="cursor-pointer" onClick={() => toggleSort("name")}>Name</th>
                <th className="cursor-pointer" onClick={() => toggleSort("email")}>Email</th>
                <th className="cursor-pointer" onClick={() => toggleSort("company")}>Company</th>
                <th className="rounded-tr-lg">Operations</th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-gray-400">
                    No users found.
                  </td>
                </tr>
              ) : (
                sortedUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-base-300 transition">
                    <td className="font-semibold">
                      <Link
                        to={`/users/${user.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        {user.name}
                      </Link>
                    </td>
                    <td>{user.email}</td>
                    <td>{user.company?.name}</td>
                    <td className="flex gap-2">
                      <button
                        className="btn btn-sm btn-warning btn-outline"
                        onClick={() => {
                          setNewUser({
                            name: user.name,
                            email: user.email,
                            company: user.company?.name || "",
                          });
                          setEditingId(user.id);
                          setModalOpen(true);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-error btn-outline"
                        onClick={() => {
                          const updatedUsers = users.filter(u => u.id !== user.id);
                          setUsers(updatedUsers);
                          localStorage.setItem("users", JSON.stringify(updatedUsers));
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {modalOpen && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 transition-opacity duration-300">
            <div className="bg-white dark:bg-base-100 rounded-2xl shadow-xl w-full max-w-md p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-4">
                {editingId ? "Edit User" : "Add New User"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div className="relative">
                  <label className="block font-semibold mb-1">Name*</label>
                  <div className="flex items-center">
                    <FaUser className="text-primary absolute ml-2 z-10" />
                    <input
                      type="text"
                      className={`input input-bordered input-primary w-full pl-8 ${
                        errors.name ? "border-red-500" : ""
                      }`}
                      value={newUser.name}
                      onChange={(e) =>
                        setNewUser({ ...newUser, name: e.target.value })
                      }
                      placeholder="Enter name"
                    />
                  </div>
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div className="relative">
                  <label className="block font-semibold mb-1">Email*</label>
                  <div className="flex items-center">
                    <FaEnvelope className="text-primary absolute ml-2 z-10" />
                    <input
                      type="email"
                      className={`input input-bordered input-primary w-full pl-8 ${
                        errors.email ? "border-red-500" : ""
                      }`}
                      value={newUser.email}
                      onChange={(e) =>
                        setNewUser({ ...newUser, email: e.target.value })
                      }
                      placeholder="Enter email"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Company */}
                <div className="relative">
                  <label className="block font-semibold mb-1">Company</label>
                  <div className="flex items-center">
                    <FaBuilding className="text-primary absolute ml-2 z-10" />
                    <input
                      type="text"
                      className="input input-bordered input-primary w-full pl-8"
                      value={newUser.company}
                      onChange={(e) =>
                        setNewUser({ ...newUser, company: e.target.value })
                      }
                      placeholder="Enter company (optional)"
                    />
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingId ? "Update User" : "Add User"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
