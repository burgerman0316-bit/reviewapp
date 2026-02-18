import React, { useState } from 'react';
import { PlusCircle, Database, Trash2, AlertCircle, Save } from 'lucide-react';

export default function AdminDashboard() {
  const [kitchens, setKitchens] = useState([]);
  const [formData, setFormData] = useState({
    brandName: '',
    parentCompany: '',
    physicalAddress: '',
    status: 'Corporate Ghost',
    healthScore: '',
    isRedFlag: true
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const addKitchen = (e) => {
    e.preventDefault();
    const newKitchen = { ...formData, id: Date.now() };
    setKitchens([newKitchen, ...kitchens]);
    // Reset form
    setFormData({
      brandName: '',
      parentCompany: '',
      physicalAddress: '',
      status: 'Corporate Ghost',
      healthScore: '',
      isRedFlag: true
    });
  };

  const deleteKitchen = (id) => {
    setKitchens(kitchens.filter(k => k.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8">
      <header className="max-w-6xl mx-auto mb-12 flex justify-between items-center border-b border-slate-700 pb-6">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-2">
            <Database className="text-orange-500" /> TRUEKITCHEN ADMIN
          </h1>
          <p className="text-slate-400 mt-1">Database Management Console v1.0</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Database Status</p>
          <p className="text-green-400 font-mono">● LIVE_SYNC_ACTIVE</p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* FORM SECTION */}
        <div className="lg:col-span-1 bg-slate-800 p-6 rounded-2xl border border-slate-700 h-fit">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-orange-400">
            <PlusCircle size={20} /> Add New Kitchen
          </h2>
          <form onSubmit={addKitchen} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Brand Name (App Face)</label>
              <input 
                name="brandName" value={formData.brandName} onChange={handleInputChange} required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-orange-500 transition-all"
                placeholder="e.g. Pasqually's Pizza"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Actual Parent Company</label>
              <input 
                name="parentCompany" value={formData.parentCompany} onChange={handleInputChange} required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-orange-500"
                placeholder="e.g. Chuck E. Cheese"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Physical Address</label>
              <input 
                name="physicalAddress" value={formData.physicalAddress} onChange={handleInputChange} required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-orange-500"
                placeholder="Street, City, State"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Health Score</label>
                  <input 
                    name="healthScore" value={formData.healthScore} onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-orange-500"
                    placeholder="98/100"
                  />
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Type</label>
                  <select 
                    name="status" value={formData.status} onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none"
                  >
                    <option>Corporate Ghost</option>
                    <option>Virtual Kitchen</option>
                    <option>Verified Local</option>
                  </select>
               </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <input 
                type="checkbox" name="isRedFlag" checked={formData.isRedFlag} onChange={handleInputChange}
                className="w-5 h-5 accent-orange-600"
              />
              <label className="text-sm font-medium">Flag as "Non-Independent"</label>
            </div>
            <button className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 rounded-lg mt-4 flex items-center justify-center gap-2">
              <Save size={18} /> Sync to Database
            </button>
          </form>
        </div>

        {/* LIST SECTION */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-300">
            Existing Entries ({kitchens.length})
          </h2>
          <div className="space-y-4">
            {kitchens.length === 0 && (
              <div className="border-2 border-dashed border-slate-700 rounded-2xl p-12 text-center text-slate-500">
                <AlertCircle className="mx-auto mb-2 opacity-20" size={48} />
                <p>No kitchens in staging. Add one to see it here.</p>
              </div>
            )}
            {kitchens.map(k => (
              <div key={k.id} className="bg-slate-800 border border-slate-700 p-5 rounded-xl flex justify-between items-center group">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg">{k.brandName}</span>
                    <span className="text-xs bg-slate-700 px-2 py-0.5 rounded text-slate-400 font-mono">ID-{k.id.toString().slice(-4)}</span>
                  </div>
                  <p className="text-sm text-slate-400 font-medium italic">Owned by: {k.parentCompany}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold uppercase text-slate-500 tracking-tighter">Status</p>
                    <p className={k.isRedFlag ? "text-red-400" : "text-green-400"}>{k.status}</p>
                  </div>
                  <button 
                    onClick={() => deleteKitchen(k.id)}
                    className="p-2 text-slate-500 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
