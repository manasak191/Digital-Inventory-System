import React, { useEffect, useState } from "react";

function UsersPanel() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  });
  const roles = ["Admin", "Inventory Staff"];

  // Fetch all users
  const fetchUsers = () => {
    fetch("http://localhost:5000/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching users:", err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleAddUser = () => {
    const { name, email, role } = formData;

    if (!name || !email || !role) {
      return alert("Name, Email, and Role are required");
    }

    fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        setUsers([...users, { user_id: data.user_id, ...formData }]);
        setFormData({ name: "", email: "", role: "" }); // Reset form
      })
      .catch((err) => console.error(err));
  };

  // Delete user
  const handleDelete = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      fetch(`http://localhost:5000/api/users/${userId}`, { method: "DELETE" })
        .then((res) => res.json())
        .then(() => setUsers(users.filter((u) => u.user_id !== userId)))
        .catch((err) => console.error(err));
    }
  };

  // Edit user
  const handleEdit = (user) => {
    const newName = prompt("Enter new name:", user.name);
    const newEmail = prompt("Enter new email:", user.email);
    const newRole = prompt(`Enter new role (${roles.join("/")})`, user.role);

    if (!newName || !newEmail || !roles.includes(newRole)) {
      alert("Invalid input. Make sure all fields are filled correctly.");
      return;
    }

    fetch(`http://localhost:5000/api/users/${user.user_id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName, email: newEmail, role: newRole }),
    })
      .then((res) => res.json())
      .then(() => {
        setUsers(
          users.map((u) =>
            u.user_id === user.user_id
              ? { ...u, name: newName, email: newEmail, role: newRole }
              : u
          )
        );
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Management</h2>

      {/* Add User Form */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          style={{ marginRight: "10px", padding: "5px" }}
        >
          <option value="">Select Role</option> {/* default placeholder */}
          {roles.map((role, idx) => (
            <option key={idx} value={role}>
              {role}
            </option>
          ))}
        </select>
        <button onClick={handleAddUser}>Add User</button>
      </div>

      {/* Users Table */}
      <table
        border="1"
        cellPadding="8"
        cellSpacing="0"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u) => (
              <tr key={u.user_id}>
                <td>{u.user_id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <button onClick={() => handleEdit(u)} style={{ marginRight: "8px" }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(u.user_id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UsersPanel;