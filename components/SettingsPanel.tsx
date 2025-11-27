import React, { useState } from 'react';
import { UserSettings } from '../types';

interface Props {
  settings: UserSettings;
  onUpdate: (newSettings: UserSettings) => void;
  onClose: () => void;
  theme: 'light' | 'dark';
}

const SettingsPanel: React.FC<Props> = ({ settings, onUpdate, onClose, theme }) => {
  const [localSettings, setLocalSettings] = useState<UserSettings>(settings);
  const [newKeyword, setNewKeyword] = useState('');

  const bgColor = theme === 'dark' ? 'bg-[#4E342E]' : 'bg-white';
  const textColor = theme === 'dark' ? 'text-[#D7CCC8]' : 'text-gray-800';
  const borderColor = theme === 'dark' ? 'border-[#6F4E37]' : 'border-gray-200';
  const inputBg = theme === 'dark' ? 'bg-[#3E2723]' : 'bg-gray-50';

  const togglePro = () => {
    setLocalSettings(prev => ({ ...prev, isPro: !prev.isPro }));
  };

  const addKeyword = () => {
    if (newKeyword.trim()) {
      setLocalSettings(prev => ({
        ...prev,
        importantKeywords: [...prev.importantKeywords, newKeyword.trim()]
      }));
      setNewKeyword('');
    }
  };

  const removeKeyword = (kw: string) => {
    setLocalSettings(prev => ({
      ...prev,
      importantKeywords: prev.importantKeywords.filter(k => k !== kw)
    }));
  };

  const saveAndClose = () => {
    onUpdate(localSettings);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className={`${bgColor} ${textColor} w-full max-w-lg p-6 rounded-2xl shadow-2xl border ${borderColor} m-4`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold font-serif">Settings</h2>
          <button onClick={onClose} className="hover:opacity-70 transition-opacity">
            <i className="fa-solid fa-times text-xl"></i>
          </button>
        </div>

        <div className="space-y-6">
          {/* Pro Toggle */}
          <div className={`p-4 rounded-xl border ${borderColor} flex justify-between items-center`}>
            <div>
              <h3 className="font-semibold text-lg">Pro Features</h3>
              <p className="text-sm opacity-75">Enable AI learning and advanced filters</p>
            </div>
            <button 
              onClick={togglePro}
              className={`w-14 h-8 rounded-full transition-colors relative ${localSettings.isPro ? (theme === 'dark' ? 'bg-[#6F4E37]' : 'bg-[#FFBF00]') : 'bg-gray-400'}`}
            >
              <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-transform duration-300 ${localSettings.isPro ? 'left-7' : 'left-1'}`}></div>
            </button>
          </div>

          {/* Rules Section (Only if Pro) */}
          {localSettings.isPro && (
            <div className={`p-4 rounded-xl border ${borderColor} space-y-4`}>
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <i className="fa-solid fa-brain"></i> Knowledge Parameters
              </h3>
              
              <div>
                <label className="block text-sm mb-1 opacity-80">Important Context Keywords</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    placeholder="e.g. Invoice, Project Alpha"
                    className={`flex-1 p-2 rounded-lg border ${borderColor} ${inputBg} outline-none focus:ring-2 focus:ring-yellow-500`}
                  />
                  <button 
                    onClick={addKeyword}
                    className={`px-4 py-2 rounded-lg font-medium transition ${theme === 'dark' ? 'bg-[#6F4E37] text-white' : 'bg-[#FFBF00] text-black'}`}
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {localSettings.importantKeywords.map(kw => (
                    <span key={kw} className={`px-2 py-1 rounded-md text-xs font-bold flex items-center gap-2 ${theme === 'dark' ? 'bg-[#3E2723] border border-[#6F4E37]' : 'bg-yellow-100 text-yellow-800'}`}>
                      {kw}
                      <button onClick={() => removeKeyword(kw)}><i className="fa-solid fa-times"></i></button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          <button 
            onClick={saveAndClose}
            className={`w-full py-3 rounded-xl font-bold text-lg shadow-lg transition-transform active:scale-95 ${theme === 'dark' ? 'bg-[#6F4E37] text-white hover:bg-[#5D4037]' : 'bg-[#FFBF00] text-black hover:bg-[#FFC107]'}`}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;