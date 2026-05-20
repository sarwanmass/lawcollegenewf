'use client';
import { useState } from 'react';

export default function UploadFaculty() {
  const [formData, setFormData] = useState({
    name: '', designation: '', qualifications: '', imageUrl: '', bio: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/faculty', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      alert('Faculty profile uploaded successfully!');
      setFormData({ name: '', designation: '', qualifications: '', imageUrl: '', bio: '' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-6">Upload Faculty Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="text" placeholder="Full Name" required className="w-full border p-2 rounded"
          value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} 
        />
        <input 
          type="text" placeholder="Designation (e.g., Assistant Professor)" required className="w-full border p-2 rounded"
          value={formData.designation} onChange={e => setFormData({...formData, designation: e.target.value})} 
        />
        <input 
          type="text" placeholder="Qualifications (e.g., LL.M., Ph.D.)" required className="w-full border p-2 rounded"
          value={formData.qualifications} onChange={e => setFormData({...formData, qualifications: e.target.value})} 
        />
        <input 
          type="url" placeholder="Image URL" required className="w-full border p-2 rounded"
          value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
        />
        <textarea 
          placeholder="Brief Biography" rows="4" className="w-full border p-2 rounded"
          value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} 
        />
        <button type="submit" className="bg-blue-800 text-white px-6 py-2 rounded hover:bg-blue-900">
          Upload Profile
        </button>
      </form>
    </div>
  );
}
