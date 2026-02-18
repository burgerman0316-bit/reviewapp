import React, { useState } from 'react';
import { Search, MapPin, ShieldCheck, AlertTriangle, ExternalLink } from 'lucide-react';

// Mock Database: In a production app, this would come from your PostgreSQL/Node.js API
const GHOST_KITCHEN_DATA = [
  {
    id: 1,
    brandName: "The Burger Den",
    parentCompany: "Denny's",
    physicalAddress: "123 Main St, Downtown",
    status: "Corporate Ghost",
    rating: 3.2,
    healthScore: "95/100",
    isRedFlag: true
  },
  {
    id: 2,
    brandName: "Artisan Melt Co.",
    parentCompany: "Independent (CloudKitchens Facility)",
    physicalAddress: "55 Industrial Way, Unit B",
    status: "Virtual Kitchen",
    rating: 4.5,
    healthScore: "98/100",
    isRedFlag: false
  },
  {
    id: 3,
    brandName: "Conviction Chicken",
    parentCompany: "Bertucci’s Brick Oven Pizza",
    physicalAddress: "890 Park Ave",
    status: "Corporate Ghost",
    rating: 2.8,
    healthScore: "88/100",
    isRedFlag: true
  },
  {
    id: 4,
    brandName: "Local Roots Vegan",
    parentCompany: "Independent (Local Business)",
    physicalAddress: "12 Spruce St (Shared Space)",
    status: "Verified Small Biz",
    rating: 4.9,
    healthScore: "100/100",
    isRedFlag: false
  }
];

export default function TrueKitchenApp() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState(GHOST_KITCHEN_DATA);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    const filtered = GHOST_KITCHEN_DATA.filter(item => 
      item.brandName.toLowerCase().includes(value) || 
      item.parentCompany.toLowerCase().includes(value)
    );
    setResults(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Navigation */}
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-black text-orange-600 tracking-tighter">TRUEKITCHEN</h1>
        <div className="hidden md:flex space-x-6 font-medium text-sm">
          <a href="#" className="hover:text-orange-600">How it Works</a>
          <a href="#" className="hover:text-orange-600">Submit a Kitchen</a>
          <a href="#" className="bg-orange-600 text-white px-4 py-2 rounded-lg">Get Chrome Extension</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-4xl mx-auto pt-16 pb-12 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Who is <span className="text-orange-600">actually</span> cooking your food?
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Search any delivery app brand to find its physical kitchen and parent company.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-4 text-gray-400" size={24} />
          <input 
            type="text"
            placeholder="Search brand (e.g. 'The Burger Den')..."
            className="w-full pl-14 pr-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-orange-500 outline-none shadow-xl transition-all text-lg"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
      </header>

      {/* Results Grid */}
      <main className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((kitchen) => (
            <div key={kitchen.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{kitchen.brandName}</h3>
                    <p className="text-sm text-gray-500 flex items-center mt-1">
                      <MapPin size={14} className="mr-1" /> {kitchen.physicalAddress}
                    </p>
                  </div>
                  {kitchen.isRedFlag ? (
                    <span className="bg-red-100 text-red-600 p-2 rounded-full shadow-inner" title="Corporate Ghost Kitchen">
                      <AlertTriangle size={20} />
                    </span>
                  ) : (
                    <span className="bg-green-100 text-green-600 p-2 rounded-full shadow-inner" title="Verified Independent">
                      <ShieldCheck size={20} />
                    </span>
                  )}
                </div>

                <div className="space-y-3 border-t pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Operated by:</span>
                    <span className="font-bold text-gray-800">{kitchen.parentCompany}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Type:</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${
                      kitchen.isRedFlag ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {kitchen.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">Health Rating:</span>
                    <span className="font-bold text-green-600">{kitchen.healthScore}</span>
                  </div>
                </div>

                <button className="w-full mt-6 bg-gray-900 text-white py-3 rounded-xl font-bold flex items-center justify-center hover:bg-orange-600 transition-colors">
                  View Full Audit <ExternalLink size={16} className="ml-2" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {results.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl font-medium">No kitchens found matching "{searchTerm}"</p>
            <button className="mt-4 text-orange-600 font-bold underline">Report a missing kitchen</button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-12 px-6 text-center text-gray-500 text-sm">
        <p>© 2026 TrueKitchen - Restoring transparency to the delivery era.</p>
      </footer>
    </div>
  );
}
