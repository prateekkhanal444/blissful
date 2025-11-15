
import React, { useState } from 'react';
import type { Photo, Award, ContactSubmission } from '../types';
import { LogoutIcon, PlusIcon, TrashIcon } from './Icons';

interface AdminPanelProps {
  photos: Photo[];
  setPhotos: React.Dispatch<React.SetStateAction<Photo[]>>;
  awards: Award[];
  setAwards: React.Dispatch<React.SetStateAction<Award[]>>;
  contactSubmissions: ContactSubmission[];
  setContactSubmissions: React.Dispatch<React.SetStateAction<ContactSubmission[]>>;
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ photos, setPhotos, awards, setAwards, contactSubmissions, setContactSubmissions, onLogout }) => {
  const [newPhoto, setNewPhoto] = useState({ url: '', title: '', category: '' });
  const [newAward, setNewAward] = useState({ year: new Date().getFullYear(), title: '', description: '' });

  const handlePhotoInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewPhoto(prev => ({ ...prev, [name]: value }));
  };

  const addPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPhoto.url && newPhoto.title && newPhoto.category) {
      const photoToAdd: Photo = {
        ...newPhoto,
        id: Date.now(),
      };
      setPhotos([photoToAdd, ...photos]);
      setNewPhoto({ url: '', title: '', category: '' });
    }
  };

  const deletePhoto = (id: number) => {
    if (window.confirm('Are you sure you want to delete this photo?')) {
      setPhotos(photos.filter(p => p.id !== id));
    }
  };

  const handleAwardInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewAward(prev => ({ ...prev, [name]: value }));
  };

  const addAward = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAward.title && newAward.description) {
      const awardToAdd: Award = { ...newAward, id: Date.now(), year: Number(newAward.year) };
      setAwards([awardToAdd, ...awards]);
      setNewAward({ year: new Date().getFullYear(), title: '', description: '' });
    }
  };

  const deleteAward = (id: number) => {
     if (window.confirm('Are you sure you want to delete this award?')) {
        setAwards(awards.filter(a => a.id !== id));
     }
  };
  
  const deleteSubmission = (id: number) => {
    if (window.confirm('Are you sure you want to delete this contact submission?')) {
      setContactSubmissions(contactSubmissions.filter(s => s.id !== id));
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-brand-light">Admin Panel</h2>
        <button onClick={onLogout} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
          <LogoutIcon className="w-5 h-5" /> Logout
        </button>
      </div>

      {/* Photo Management */}
      <div className="bg-slate-800/50 p-6 rounded-xl mb-8 shadow-lg">
        <h3 className="text-2xl font-semibold text-brand-cyan mb-6">Manage Photos ({photos.length})</h3>
        <form onSubmit={addPhoto} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 items-end">
            <input type="url" name="url" value={newPhoto.url} onChange={handlePhotoInputChange} placeholder="Image URL" className="bg-slate-700 text-white p-2 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none" required />
            <input type="text" name="title" value={newPhoto.title} onChange={handlePhotoInputChange} placeholder="Title" className="bg-slate-700 text-white p-2 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none" required />
            <input type="text" name="category" value={newPhoto.category} onChange={handlePhotoInputChange} placeholder="Category" className="bg-slate-700 text-white p-2 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none" required />
            <button type="submit" className="md:col-span-3 flex justify-center items-center gap-2 bg-brand-cyan hover:bg-cyan-500 text-brand-dark font-bold py-2 px-4 rounded-lg transition-colors duration-300 h-10">
                <PlusIcon className="w-5 h-5" /> Add Photo
            </button>
        </form>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 max-h-96 overflow-y-auto pr-2">
          {photos.map(photo => (
            <div key={photo.id} className="relative group">
              <img src={photo.url} alt={photo.title} className="rounded-md w-full h-32 object-cover" />
              <button onClick={() => deletePhoto(photo.id)} className="absolute top-1 right-1 bg-red-600/80 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <TrashIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Award Management */}
      <div className="bg-slate-800/50 p-6 rounded-xl shadow-lg mb-8">
        <h3 className="text-2xl font-semibold text-brand-cyan mb-6">Manage Awards ({awards.length})</h3>
        <form onSubmit={addAward} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 items-end">
          <input type="number" name="year" value={newAward.year} onChange={handleAwardInputChange} placeholder="Year" className="bg-slate-700 text-white p-2 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none" required />
          <input type="text" name="title" value={newAward.title} onChange={handleAwardInputChange} placeholder="Award Title" className="md:col-span-2 bg-slate-700 text-white p-2 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none" required />
          <textarea name="description" value={newAward.description} onChange={handleAwardInputChange} placeholder="Description" className="md:col-span-3 bg-slate-700 text-white p-2 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none" required></textarea>
          <button type="submit" className="md:col-span-3 flex justify-center items-center gap-2 bg-brand-cyan hover:bg-cyan-500 text-brand-dark font-bold py-2 px-4 rounded-lg transition-colors duration-300 h-10">
            <PlusIcon className="w-5 h-5" /> Add Award
          </button>
        </form>
        <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
          {awards.map(award => (
            <div key={award.id} className="flex items-center justify-between bg-slate-700 p-4 rounded-md">
              <div>
                <p className="font-bold text-lg">{award.year} - {award.title}</p>
                <p className="text-sm text-gray-400">{award.description}</p>
              </div>
              <button onClick={() => deleteAward(award.id)} className="text-red-500 hover:text-red-400 p-2">
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Submissions Management */}
      <div className="bg-slate-800/50 p-6 rounded-xl shadow-lg">
        <h3 className="text-2xl font-semibold text-brand-cyan mb-6">Contact Submissions ({contactSubmissions.length})</h3>
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
          {contactSubmissions.length > 0 ? (
            contactSubmissions.map(submission => (
              <div key={submission.id} className="bg-slate-700 p-4 rounded-md">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-lg">{submission.subject}</p>
                    <p className="text-sm text-brand-cyan">{submission.name} - <a href={`mailto:${submission.email}`} className="hover:underline">{submission.email}</a></p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(submission.timestamp).toLocaleString()}</p>
                  </div>
                  <button onClick={() => deleteSubmission(submission.id)} className="text-red-500 hover:text-red-400 p-2 ml-4 flex-shrink-0">
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-gray-300 mt-3 bg-slate-800 p-3 rounded">{submission.message}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center py-4">No new submissions.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
