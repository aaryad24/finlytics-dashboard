import React from 'react';

const RoleToggle = ({ role, setRole }) => {
  return (
    <div className="glass-card px-4 py-2 rounded-full flex items-center gap-2">
      <i className="fas fa-user-tag text-green-400"></i>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="bg-transparent text-sm font-medium outline-none cursor-pointer"
      >
        <option value="admin">🔐 Admin (full access)</option>
        <option value="viewer">👁️ Viewer (read only)</option>
      </select>
    </div>
  );
};

export default RoleToggle;