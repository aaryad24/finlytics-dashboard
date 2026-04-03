import React, { useState } from 'react';

const DragDropUpload = ({ onImport, role }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (role !== 'admin') return;
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'text/csv') {
      const reader = new FileReader();
      reader.onload = (ev) => {
        onImport(ev.target.result);
      };
      reader.readAsText(file);
    } else {
      alert('Please drop a valid CSV file');
    }
  };

  if (role !== 'admin') return null;

  return (
    <div
      className={`glass-card p-6 mb-8 text-center drag-area ${dragActive ? 'active' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
    >
      <i className="fas fa-cloud-upload-alt text-4xl text-green-400 mb-2"></i>
      <p className="text-gray-300">Drag & drop a CSV file here</p>
      <p className="text-gray-500 text-xs mt-1">Format: date,description,amount,type,category</p>
    </div>
  );
};

export default DragDropUpload;