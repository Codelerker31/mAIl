import React, { useState } from 'react';
import { UserSettings, Theme, Account, AIMetrics } from '../types';
import { MOCK_METRICS } from '../constants';

interface Props {
  settings: UserSettings;
  onUpdate: (newSettings: UserSettings) => void;
  theme: Theme;
  toggleTheme: () => void;
  currentAccount: Account;
}

type Tab = 'account' | 'theme' | 'subscription' | 'learning' | 'advanced';

const ProfileSettings: React.FC<Props> = ({ settings, onUpdate, theme, toggleTheme, currentAccount }) => {
  const [activeTab, setActiveTab] = useState<Tab>('learning');
  const [editingAccount, setEditingAccount] = useState(false);
  const [tempName, setTempName] = useState(currentAccount.name);
  const [tempTitle, setTempTitle] = useState(currentAccount.title || '');

  // --- Theme Colors ---
  // Ensuring light mode uses dark browns for text to be visible against yellow/white backgrounds
  const textPrimary = theme === Theme.DARK ? 'text-[#D7CCC8]' : 'text-[#3E2723]';
  const textSecondary = theme === Theme.DARK ? 'text-[#A1887F]' : 'text-[#5D4037]';
  const sectionBg = theme === Theme.DARK ? 'bg-[#4E342E]' : 'bg-[#FFF8E1]';
  const cardBg = theme === Theme.DARK ? 'bg-[#3E2723]' : 'bg-white';
  const borderColor = theme === Theme.DARK ? 'border-[#6F4E37]' : 'border-[#FFE082]';
  const highlightBg = theme === Theme.DARK ? 'bg-[#FFD180]' : 'bg-[#FFBF00]';
  const highlightText = theme === Theme.DARK ? 'text-[#3E2723]' : 'text-[#3E2723]';

  // --- Handlers ---
  const togglePro = () => {
    onUpdate({ ...settings, isPro: !settings.isPro });
  };

  const toggleLearning = (key: keyof UserSettings['learning']) => {
    onUpdate({
      ...settings,
      learning: { ...settings.learning, [key]: !settings.learning[key] }
    });
  };

  const updateAccountInfo = () => {
    const updatedAccounts = settings.connectedAccounts.map(acc => 
      acc.id === currentAccount.id ? { ...acc, name: tempName, title: tempTitle } : acc
    );
    onUpdate({ ...settings, connectedAccounts: updatedAccounts });
    setEditingAccount(false);
  };

  const addAccount = () => {
    if (settings.connectedAccounts.length >= 3 && settings.isPro) return;
    // Mock adding an account
    const newAcc: Account = {
      id: `acc_${Date.now()}`,
      name: 'New User',
      email: `new.user.${Date.now()}@gmail.com`,
      avatarUrl: `https://picsum.photos/200?random=${Date.now()}`,
      title: 'New Account'
    };
    onUpdate({ ...settings, connectedAccounts: [...settings.connectedAccounts, newAcc] });
  };

  const removeAccount = (id: string) => {
    if (settings.connectedAccounts.length <= 1) return; // Prevent removing last account
    onUpdate({ ...settings, connectedAccounts: settings.connectedAccounts.filter(a => a.id !== id) });
  };

  const updateNotifPref = (key: keyof UserSettings['notificationContent']) => {
    onUpdate({
      ...settings,
      notificationContent: { ...settings.notificationContent, [key]: !settings.notificationContent[key] }
    });
  };

  // --- Render Helpers ---
  const TabButton = ({ id, label, icon }: { id: Tab, label: string, icon: string }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-3
        ${activeTab === id 
          ? `${highlightBg} ${highlightText} shadow-md scale-[1.02]` 
          : `${theme === Theme.DARK ? 'text-[#D7CCC8] hover:bg-[#4E342E]' : 'text-[#5D4037] hover:bg-white'}`
        }`}
    >
      <i className={`fa-solid w-5 text-center ${icon}`}></i>
      {label}
    </button>
  );

  return (
    <div className="animate-fade-in pb-12">
      <h2 className={`text-3xl font-bold font-branding mb-8 ${textPrimary}`}>Profile Settings</h2>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Nav */}
        <div className="w-full md:w-64 space-y-2 shrink-0">
          <TabButton id="account" label="Account Info" icon="fa-user" />
          <TabButton id="theme" label="Theme" icon="fa-palette" />
          <TabButton id="subscription" label="Subscription" icon="fa-crown" />
          <TabButton id="learning" label="AI Learning" icon="fa-brain" />
          <TabButton id="advanced" label="Advanced" icon="fa-gear" />
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          
          {/* --- ACCOUNT INFO TAB --- */}
          {activeTab === 'account' && (
            <div className={`p-6 rounded-2xl border ${sectionBg} ${borderColor} animate-fade-in`}>
              <h3 className={`font-bold text-lg mb-6 flex items-center gap-2 ${theme === Theme.DARK ? 'text-[#FFD180]' : 'text-[#B28900]'}`}>
                 <i className="fa-solid fa-id-card"></i> Personal Information
              </h3>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="relative group">
                  <img src={currentAccount.avatarUrl} className={`w-24 h-24 rounded-full border-4 shadow-lg ${theme === Theme.DARK ? 'border-[#3E2723]' : 'border-white'}`} alt="Profile" />
                  <button className={`absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md ${highlightBg} ${highlightText}`}>
                    <i className="fa-solid fa-camera text-xs"></i>
                  </button>
                </div>
                <div className="flex-1">
                  {editingAccount ? (
                    <div className="space-y-2">
                      <input 
                        value={tempName} 
                        onChange={e => setTempName(e.target.value)}
                        className={`block w-full p-2 rounded border ${cardBg} ${borderColor} ${textPrimary}`}
                        placeholder="Display Name"
                      />
                      <input 
                        value={tempTitle} 
                        onChange={e => setTempTitle(e.target.value)}
                        className={`block w-full p-2 rounded border ${cardBg} ${borderColor} ${textPrimary}`}
                        placeholder="Job Title"
                      />
                      <div className="flex gap-2 mt-2">
                        <button onClick={updateAccountInfo} className="px-3 py-1 bg-green-500 text-white rounded text-sm font-bold">Save</button>
                        <button onClick={() => setEditingAccount(false)} className="px-3 py-1 bg-gray-400 text-white rounded text-sm font-bold">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2">
                        <h4 className={`text-xl font-bold ${textPrimary}`}>{currentAccount.name}</h4>
                        <button onClick={() => setEditingAccount(true)} className={`text-xs opacity-50 hover:opacity-100 ${textPrimary}`}><i className="fa-solid fa-pen"></i></button>
                      </div>
                      <p className={textSecondary}>{currentAccount.title || 'No Title Set'}</p>
                      <p className={`text-sm opacity-70 ${textSecondary}`}>{currentAccount.email}</p>
                    </>
                  )}
                </div>
              </div>

              {/* Connected Accounts List */}
              <div className="mb-6">
                <h4 className={`text-sm font-bold uppercase mb-3 ${textSecondary}`}>Connected Accounts ({settings.connectedAccounts.length}/{settings.isPro ? '3' : '1'})</h4>
                <div className="space-y-3">
                  {settings.connectedAccounts.map(acc => (
                    <div key={acc.id} className={`p-3 rounded-xl border flex items-center justify-between ${cardBg} ${borderColor}`}>
                       <div className="flex items-center gap-3">
                          <img src={acc.avatarUrl} className="w-10 h-10 rounded-full" alt="avi" />
                          <div>
                            <p className={`text-sm font-bold ${textPrimary}`}>{acc.name}</p>
                            <p className={`text-xs ${textSecondary}`}>{acc.email}</p>
                          </div>
                       </div>
                       {acc.id !== currentAccount.id && (
                          <button onClick={() => removeAccount(acc.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors">
                            <i className="fa-solid fa-trash-can"></i>
                          </button>
                       )}
                       {acc.id === currentAccount.id && (
                         <span className="text-green-500 text-xs font-bold px-2 py-1 bg-green-100 rounded-full">Active</span>
                       )}
                    </div>
                  ))}
                </div>
                {settings.isPro && settings.connectedAccounts.length < 3 && (
                  <button onClick={addAccount} className={`mt-3 w-full py-2 border-2 border-dashed rounded-xl font-bold text-sm transition-colors ${borderColor} ${textSecondary} hover:bg-black/5`}>
                    <i className="fa-solid fa-plus mr-2"></i> Add Another Account
                  </button>
                )}
              </div>

              <div className={`p-4 rounded-xl border mb-6 flex items-center justify-between ${cardBg} ${theme === Theme.DARK ? 'border-green-900/50' : 'border-green-100'}`}>
                <div className="flex items-center gap-3">
                   <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                   <div>
                      <p className={`font-bold text-sm ${textPrimary}`}>Gmail Status</p>
                      <p className="text-xs opacity-60">Connected and syncing</p>
                   </div>
                </div>
                <button className="text-xs font-bold text-red-500 hover:underline">Disconnect</button>
              </div>
            </div>
          )}

          {/* --- THEME TAB --- */}
          {activeTab === 'theme' && (
            <div className={`p-6 rounded-2xl border ${sectionBg} ${borderColor} animate-fade-in`}>
              <h3 className={`font-bold text-lg mb-6 flex items-center gap-2 ${theme === Theme.DARK ? 'text-[#FFD180]' : 'text-[#B28900]'}`}>
                 <i className="fa-solid fa-palette"></i> Appearance
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Honeycomb Preview */}
                <div 
                  onClick={() => theme === Theme.DARK && toggleTheme()}
                  className={`cursor-pointer rounded-xl border-2 p-4 transition-all hover:scale-[1.02]
                    ${theme === Theme.LIGHT ? 'border-[#FFBF00] ring-2 ring-[#FFBF00]/30' : 'border-transparent opacity-60 hover:opacity-100'} bg-[#FFF8E1]`}
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-[#3E2723]">Honeycomb (Light)</span>
                    {theme === Theme.LIGHT && <i className="fa-solid fa-check-circle text-[#FFBF00] text-xl"></i>}
                  </div>
                  <div className="flex gap-2 mb-2">
                     <div className="w-8 h-8 rounded-full bg-[#FFBF00]"></div>
                     <div className="w-8 h-8 rounded-full bg-[#FFE082]"></div>
                     <div className="w-8 h-8 rounded-full bg-[#FFF8E1] border border-amber-200"></div>
                     <div className="w-8 h-8 rounded-full bg-white border border-gray-100"></div>
                  </div>
                  <p className="text-xs text-[#3E2723] mt-2 font-medium">Sample text in Coffee color</p>
                </div>

                {/* Coffee Preview */}
                <div 
                  onClick={() => theme === Theme.LIGHT && toggleTheme()}
                  className={`cursor-pointer rounded-xl border-2 p-4 transition-all hover:scale-[1.02]
                    ${theme === Theme.DARK ? 'border-[#FFD180] ring-2 ring-[#FFD180]/30' : 'border-transparent opacity-60 hover:opacity-100'} bg-[#3E2723]`}
                >
                   <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-[#D7CCC8]">Coffee (Dark)</span>
                    {theme === Theme.DARK && <i className="fa-solid fa-check-circle text-[#FFD180] text-xl"></i>}
                  </div>
                  <div className="flex gap-2 mb-2">
                     <div className="w-8 h-8 rounded-full bg-[#6F4E37]"></div>
                     <div className="w-8 h-8 rounded-full bg-[#4E342E]"></div>
                     <div className="w-8 h-8 rounded-full bg-[#3E2723] border border-[#4E342E]"></div>
                     <div className="w-8 h-8 rounded-full bg-[#FFD180]"></div>
                  </div>
                  <p className="text-xs text-[#D7CCC8] mt-2 font-medium">Sample text in Beige color</p>
                </div>
              </div>
            </div>
          )}

          {/* --- SUBSCRIPTION TAB --- */}
          {activeTab === 'subscription' && (
            <div className={`p-6 rounded-2xl border ${sectionBg} ${borderColor} animate-fade-in`}>
              <h3 className={`font-bold text-lg mb-6 flex items-center gap-2 ${theme === Theme.DARK ? 'text-[#FFD180]' : 'text-[#B28900]'}`}>
                 <i className="fa-solid fa-crown"></i> Manage Plan
              </h3>

              <div className={`mb-8 p-6 rounded-2xl border-2 relative overflow-hidden ${settings.isPro 
                ? (theme === Theme.DARK ? 'border-[#FFD180] bg-gradient-to-br from-[#4E342E] to-[#3E2723]' : 'border-[#FFBF00] bg-gradient-to-br from-[#FFF8E1] to-white')
                : (theme === Theme.DARK ? 'border-gray-700 bg-[#3E2723]' : 'border-gray-200 bg-gray-50')
              }`}>
                {settings.isPro && (
                  <div className={`absolute top-0 right-0 px-4 py-1 text-xs font-bold rounded-bl-xl ${highlightBg} ${highlightText}`}>
                    ACTIVE
                  </div>
                )}
                
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg ${settings.isPro ? (theme === Theme.DARK ? 'bg-[#FFD180] text-[#3E2723]' : 'bg-[#FFBF00] text-[#3E2723]') : 'bg-gray-300 text-gray-500'}`}>
                    <i className={`fa-solid ${settings.isPro ? 'fa-crown' : 'fa-user'}`}></i>
                  </div>
                  <div>
                    <h4 className={`text-2xl font-bold ${textPrimary}`}>{settings.isPro ? 'Pro Plan' : 'Free Plan'}</h4>
                    <p className={textSecondary}>{settings.isPro ? '$12.99 / month' : 'Basic features forever'}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {[
                    { txt: 'Unlimited AI Summaries', check: true },
                    { txt: 'Advanced Prioritization Rules', check: settings.isPro },
                    { txt: 'Multiple Gmail Accounts (Up to 3)', check: settings.isPro },
                    { txt: 'Priority Support', check: settings.isPro },
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <i className={`fa-solid ${feat.check ? 'fa-check text-green-500' : 'fa-xmark text-gray-400'} w-4 text-center`}></i>
                      <span className={`text-sm ${feat.check ? textPrimary : textSecondary}`}>{feat.txt}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={togglePro}
                  className={`w-full py-3 rounded-xl font-bold shadow-lg transition-transform active:scale-95
                    ${settings.isPro 
                      ? 'border border-gray-300 bg-transparent opacity-70 hover:opacity-100 ' + textPrimary
                      : highlightBg + ' ' + highlightText
                    }`}
                >
                  {settings.isPro ? 'Cancel Subscription' : 'Upgrade to Pro'}
                </button>
              </div>
            </div>
          )}

          {/* --- AI LEARNING TAB (Enhanced) --- */}
          {activeTab === 'learning' && (
             <div className={`p-6 rounded-2xl border ${sectionBg} ${borderColor} animate-fade-in`}>
             <h3 className={`font-bold text-lg mb-4 flex items-center gap-2 ${theme === Theme.DARK ? 'text-[#FFD180]' : 'text-[#B28900]'}`}>
               <i className="fa-solid fa-brain"></i> AI Learning & Metrics
             </h3>

             {/* Metrics Grid */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Emails Analyzed', val: MOCK_METRICS.emailsAnalyzed, icon: 'fa-envelope' },
                  { label: 'Hours Saved', val: (MOCK_METRICS.timeSavedMinutes / 60).toFixed(1), icon: 'fa-hourglass' },
                  { label: 'Auto-Actions', val: MOCK_METRICS.actionsAutomated, icon: 'fa-robot' },
                  { label: 'Accuracy', val: `${MOCK_METRICS.accuracyScore}%`, icon: 'fa-bullseye' },
                ].map((m, i) => (
                  <div key={i} className={`p-3 rounded-xl border text-center ${cardBg} ${borderColor}`}>
                     <i className={`fa-solid ${m.icon} text-lg mb-2 opacity-50 ${textSecondary}`}></i>
                     <p className={`text-xl font-bold ${textPrimary}`}>{m.val}</p>
                     <p className={`text-[10px] uppercase font-bold tracking-wider opacity-60 ${textSecondary}`}>{m.label}</p>
                  </div>
                ))}
             </div>
             
             <div className={`p-4 rounded-xl border mb-6 text-sm ${theme === Theme.DARK ? 'bg-[#3E2723] border-[#6F4E37]' : 'bg-orange-50 border-orange-100 text-[#5D4037]'}`}>
                Enable AI to learn from your email behavior and automatically improve prioritization accuracy over time.
             </div>
             
             <div className="space-y-4">
                {[
                  { key: 'behavioralAnalysis', label: 'Behavioral Pattern Analysis', desc: 'AI learns which emails you open, respond to, and ignore.' },
                  { key: 'interactionTracking', label: 'Interaction Tracking', desc: 'Track response times to understand priorities.' },
                  { key: 'responsePatterns', label: 'Response Pattern Learning', desc: 'Analyze your email responses to suggest better reply templates.' },
                  { key: 'timeBasedLearning', label: 'Time-Based Learning', desc: 'Learn when you typically check important emails.' }
                ].map((pref) => (
                  <label key={pref.key} className="flex items-start gap-3 cursor-pointer group p-3 rounded-lg hover:bg-black/5 transition-colors">
                     <div 
                        onClick={() => toggleLearning(pref.key as keyof UserSettings['learning'])}
                        className={`mt-1 w-5 h-5 rounded border flex items-center justify-center transition-colors 
                        ${settings.learning[pref.key as keyof UserSettings['learning']] 
                          ? (theme === Theme.DARK ? 'bg-[#FFD180] border-[#FFD180]' : 'bg-[#FFBF00] border-[#FFBF00]') 
                          : (theme === Theme.DARK ? 'border-[#A1887F] bg-[#3E2723]' : 'border-[#D7CCC8] bg-white')}`}
                     >
                        {settings.learning[pref.key as keyof UserSettings['learning']] && <i className={`fa-solid fa-check text-xs ${theme === Theme.DARK ? 'text-[#3E2723]' : 'text-[#3E2723]'}`}></i>}
                     </div>
                     <div>
                        <p className={`font-bold text-sm ${textPrimary}`}>{pref.label}</p>
                        <p className={`text-xs opacity-60 ${textSecondary}`}>{pref.desc}</p>
                     </div>
                  </label>
                ))}
             </div>
          </div>
          )}

          {/* --- ADVANCED TAB (Enhanced) --- */}
          {activeTab === 'advanced' && (
            <div className={`space-y-6 animate-fade-in`}>
              
              {/* Notification Settings */}
              <div className={`p-6 rounded-2xl border ${sectionBg} ${borderColor}`}>
                <h3 className={`font-bold text-lg mb-4 ${textPrimary}`}>Notification Settings</h3>
                <div className="space-y-4 mb-4">
                  <div className={`p-4 rounded-xl flex items-center justify-between ${cardBg}`}>
                    <div>
                      <p className={`font-bold text-sm ${textPrimary}`}>Enable Email Notifications</p>
                      <p className={`text-xs opacity-60 ${textSecondary}`}>Receive real-time notifications</p>
                    </div>
                    <div className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${theme === Theme.DARK ? 'bg-[#FFD180]' : 'bg-[#FFBF00]'}`}>
                      <div className="w-4 h-4 rounded-full bg-white shadow-sm translate-x-4"></div>
                    </div>
                  </div>
                </div>

                <div className={`p-4 rounded-xl border ${cardBg} ${borderColor}`}>
                  <p className={`text-xs font-bold uppercase mb-3 ${textSecondary}`}>Notification Content</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                     {[
                       { key: 'includeSender', label: 'Sender Name' },
                       { key: 'includeSubject', label: 'Subject Line' },
                       { key: 'includeSummary', label: 'AI Summary' },
                       { key: 'includeActions', label: 'Suggested Actions' },
                     ].map(opt => (
                       <label key={opt.key} className="flex items-center gap-2 cursor-pointer">
                         <input 
                            type="checkbox" 
                            checked={settings.notificationContent[opt.key as keyof typeof settings.notificationContent]}
                            onChange={() => updateNotifPref(opt.key as any)}
                            className={`rounded ${theme === Theme.DARK ? 'accent-[#FFD180]' : 'accent-[#FFBF00]'}`}
                         />
                         <span className={`text-sm ${textPrimary}`}>{opt.label}</span>
                       </label>
                     ))}
                  </div>
                </div>
              </div>

              {/* Data Retention (Enhanced Slider) */}
              <div className={`p-6 rounded-2xl border ${sectionBg} ${borderColor}`}>
                 <h3 className={`font-bold text-lg mb-4 ${textPrimary}`}>Data Retention</h3>
                 <div className={`mb-6 p-6 rounded-xl ${cardBg}`}>
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        <label className={`block text-sm font-bold mb-1 ${textPrimary}`}>Historical Data Retention</label>
                        <p className={`text-xs ${textSecondary}`}>
                          Currently storing {settings.dataRetentionDays * 12}MB of estimated data.
                        </p>
                      </div>
                      <span className={`text-2xl font-bold font-mono ${theme === Theme.DARK ? 'text-[#FFD180]' : 'text-[#B28900]'}`}>
                        {settings.dataRetentionDays} Days
                      </span>
                    </div>
                    
                    <input 
                      type="range" 
                      min="30" 
                      max="365" 
                      step="30"
                      value={settings.dataRetentionDays} 
                      onChange={(e) => onUpdate({...settings, dataRetentionDays: parseInt(e.target.value)})}
                      className={`w-full h-3 rounded-lg appearance-none cursor-pointer bg-gray-200 ${theme === Theme.DARK ? 'accent-[#FFD180]' : 'accent-[#FFBF00]'}`} 
                    />
                    
                    <div className="flex justify-between text-xs opacity-60 mt-2 font-medium">
                      <span>30 Days</span>
                      <span>6 Months</span>
                      <span>1 Year</span>
                    </div>
                 </div>

                 <h3 className={`font-bold text-lg mb-4 text-red-500`}>Danger Zone</h3>
                 <div className={`p-4 rounded-xl border border-red-200 bg-red-50 flex flex-col md:flex-row items-center justify-between gap-4`}>
                    <div>
                       <p className="font-bold text-red-700 text-sm">Delete Account</p>
                       <p className="text-xs text-red-600/70">Permanently delete your account and all associated data.</p>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-red-500 text-white font-bold text-xs hover:bg-red-600 transition-colors">
                      Delete Account
                    </button>
                 </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;