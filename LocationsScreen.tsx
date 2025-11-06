import { useState } from 'react';
import { ChevronLeft, MapPin, Trash2, Plus } from 'lucide-react';
import { SavedLocation } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface LocationsScreenProps {
  locations: SavedLocation[];
  onBack: () => void;
  onSaveLocation: (location: SavedLocation) => void;
  onDeleteLocation: (id: string) => void;
}

export function LocationsScreen({ locations, onBack, onSaveLocation, onDeleteLocation }: LocationsScreenProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [label, setLabel] = useState('');
  const [address, setAddress] = useState('');

  const handleSave = () => {
    if (!label || !address) {
      alert('Please fill in all fields');
      return;
    }
    
    const newLocation: SavedLocation = {
      id: Date.now().toString(),
      label,
      address
    };
    
    onSaveLocation(newLocation);
    setLabel('');
    setAddress('');
    setShowAdd(false);
  };

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-6 rounded-b-3xl flex items-center justify-between shadow-lg">
        <button onClick={onBack} className="text-white">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white">My Locations</h2>
        <button 
          onClick={() => setShowAdd(true)}
          className="text-white"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {showAdd && (
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <h3 className="text-gray-800 mb-4">Add New Location</h3>
            
            <div className="space-y-3">
              <div>
                <label className="text-gray-600 text-xs mb-2 block">Label</label>
                <Input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="e.g., Home, Office"
                  className="border-gray-200"
                />
              </div>
              
              <div>
                <label className="text-gray-600 text-xs mb-2 block">Address</label>
                <Input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter full address"
                  className="border-gray-200"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-full"
                >
                  Save
                </Button>
                <Button
                  onClick={() => {
                    setShowAdd(false);
                    setLabel('');
                    setAddress('');
                  }}
                  variant="outline"
                  className="flex-1 border-gray-300 rounded-full"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {locations.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <MapPin size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No saved locations</p>
            <p className="text-gray-400 text-sm mt-1">
              Add locations for faster checkout
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {locations.map((location) => (
              <div
                key={location.id}
                className="bg-white rounded-2xl p-4 flex items-start gap-4"
              >
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-red-600" />
                </div>
                
                <div className="flex-1">
                  <h4 className="text-gray-800">{location.label}</h4>
                  <p className="text-gray-500 text-sm mt-1">{location.address}</p>
                </div>

                <button
                  onClick={() => onDeleteLocation(location.id)}
                  className="text-gray-400 hover:text-red-600 flex-shrink-0"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
