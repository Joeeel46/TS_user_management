import React, { useState } from 'react';
import axios from 'axios';

interface Props {
  onClose: () => void;
  onCreate: () => void;
}

const CreateUserForm: React.FC<Props> = ({ onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('user');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post('/api/admin/user', { name, email, password, role });
    onCreate();
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded bg-gray-50">
      <h3 className="text-lg font-semibold mb-2">Create New User</h3>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        className="w-full border p-2 mb-2"
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="w-full border p-2 mb-2"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="w-full border p-2 mb-2"
        required
      />
      <select
        value={role}
        onChange={e => setRole(e.target.value)}
        className="w-full border p-2 mb-4"
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <button className="bg-green-600 text-white py-2 px-4 rounded">Create</button>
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

export default CreateUserForm;
