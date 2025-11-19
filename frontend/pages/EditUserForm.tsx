import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface Props {
  user: User;
  onClose: () => void;
  onUpdate: () => void;
}

const EditUserForm: React.FC<Props> = ({ user, onClose, onUpdate }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [role, setRole] = useState(user.role);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.put(`/api/admin/user/${user._id}`, { name, email, role });
    onUpdate(); // Refresh user list
    onClose();  // Close form
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded bg-gray-50">
      <h3 className="text-lg font-semibold mb-2">Edit User</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border p-2 mb-2"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2 mb-2"
      />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="w-full border p-2 mb-4"
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <button className="bg-blue-600 text-white py-2 px-4 rounded">Update</button>
      <button
        type="button"
        onClick={onClose}
        className="ml-4 text-gray-600"
      >
        Cancel
      </button>
    </form>
  );
};

export default EditUserForm;
