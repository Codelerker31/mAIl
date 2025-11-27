
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MOCK_EMAILS, DEFAULT_SETTINGS, NEW_INCOMING_EMAIL } from './constants';
import { EmailData, EnrichedEmail, UserSettings, Theme, ViewState, Account } from './types';
import { analyzeEmailsWithGemini } from './services/geminiService';
import Dashboard from './components/Dashboard';
import PrioritizationSetup from './components/PrioritizationSetup';
import ProfileSettings from './components/ProfileSettings';
import SettingsPanel from './components/SettingsPanel';

const App: React.FC = () => {
  // --- State ---
  const [theme, setTheme] = useState<Theme>(Theme.LIGHT);
  const [view, setView] = useState<ViewState>('dashboard');
  const [emails, setEmails] = useState<EnrichedEmail[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userSettings, setUserSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [showSettings, setShowSettings] = useState(false);
  
  const [currentAccount, setCurrentAccount] = useState<Account>(DEFAULT_SETTINGS.connectedAccounts[0]);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  
  // Notification State
  const [notification, setNotification] = useState<EnrichedEmail | null>(null);

  const accountMenuRef = useRef<HTMLDivElement>(null);

  // --- Effects ---
  const fetchAndAnalyzeEmails = useCallback(async () => {
    setIsLoading(true);
    // Simulate API latency
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would fetch from Gmail API for the currentAccount
    const rawEmails: EmailData[] = [...MOCK_EMAILS]; 
    
    // AI Analysis using Gemini and user settings
    const analysisResults = await analyzeEmailsWithGemini(rawEmails, userSettings);
    
    // Merge results
    const enriched: EnrichedEmail[] = rawEmails.map(email => {
      const analysis = analysisResults.find(a => a.emailId === email.id);
      return { ...email, analysis };
    });

    setEmails(enriched);
    setIsLoading(false);
  }, [userSettings, currentAccount]);

  useEffect(() => {
    fetchAndAnalyzeEmails();
  }, [fetchAndAnalyzeEmails]);

  // --- Incoming Email Simulation ---
  useEffect(() => {
    // Only run this simulation once for demo purposes
    const timer = setTimeout(async () => {
      // Analyze the incoming email
      const newEmailData = [NEW_INCOMING_EMAIL];
      const analysisResults = await analyzeEmailsWithGemini(newEmailData, userSettings);
      const enrichedNewEmail: EnrichedEmail = {
        ...NEW_INCOMING_EMAIL,
        analysis: analysisResults[0]
      };

      // Add to state
      setEmails(prev => [enrichedNewEmail, ...prev]);
      
      // Trigger Notification
      setNotification(enrichedNewEmail);
      
      // Hide notification after 8 seconds
      setTimeout(() => setNotification(null), 8000);

    }, 8000); // Trigger after 8 seconds of app load

    return () => clearTimeout(timer);
  }, [userSettings]); // Re-run if settings change (e.g. going Pro) which might change analysis

  // Handle click outside to close menu
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) {
        setShowAccountMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [accountMenuRef]);

  // --- Handlers ---
  const toggleTheme = () => {
    setTheme(prev => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  const handleEmailClick = (email: EnrichedEmail) => {
    const gmailLink = `https://mail.google.com/mail/u/0/#inbox/${email.id}`;
    window.open(gmailLink, '_blank');
    if (notification && notification.id === email.id) setNotification(null);
  };

  const updateSettings = (newSettings: UserSettings) => {
    setUserSettings(newSettings);
  };

  const switchAccount = (account: Account) => {
    setCurrentAccount(account);
    setShowAccountMenu(false);
    setView('dashboard'); // Go to dashboard on switch
  };

  // --- Styles (Coffee & Honeycomb Palette) ---
  const mainBg = theme === Theme.DARK ? 'bg-[#3E2723]' : 'bg-[#FFF8E1]'; 
  const headerBg = theme === Theme.DARK ? 'bg-[#4E342E]' : 'bg-white';
  const headerText = theme === Theme.DARK ? 'text-[#D7CCC8]' : 'text-[#3E2723]'; 
  
  // Header Button Style - Fixed for Light Mode to use Amber BG + Brown Icon
  const headerBtnStyle = theme === Theme.DARK 
    ? 'bg-[#3E2723] text-[#FFD180] hover:bg-[#5D4037]' 
    : 'bg-[#FFBF00] text-[#3E2723] hover:bg-[#FFC107]';

  // Navigation Button Helper
  const NavBtn = ({ label, target, icon }: { label: string, target: ViewState, icon: string }) => {
    const isActive = view === target;
    return (
      <button 
        onClick={() => setView(target)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200
          ${isActive 
            ? (theme === Theme.DARK ? 'bg-[#FFD180] text-[#3E2723]' : 'bg-[#FFBF00] text-[#3E2723] shadow-md')
            : (theme === Theme.DARK ? 'text-[#A1887F] hover:bg-[#3E2723]' : 'text-[#5D4037] hover:bg-white')
          }
        `}
      >
        <i className={icon}></i>
        <span className="hidden md:inline">{label}</span>
      </button>
    );
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans ${mainBg}`}>
      
      {/* --- Header --- */}
      <header className={`sticky top-0 z-50 px-6 py-3 shadow-sm flex justify-between items-center ${headerBg}`}>
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('dashboard')}>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-inner ${theme === Theme.DARK ? 'bg-[#3E2723] text-[#FFD180]' : 'bg-yellow-100 text-[#5D4037]'}`}>
            <i className="fa-solid fa-envelope-open-text"></i>
          </div>
          <div>
            <h1 className={`text-2xl font-bold font-branding leading-tight ${headerText}`}>mAIl</h1>
          </div>
        </div>

        {/* Center Nav */}
        <div className="hidden md:flex gap-2">
           <NavBtn label="Dashboard" target="dashboard" icon="fa-solid fa-table-columns" />
           <NavBtn label="Prioritization" target="prioritization" icon="fa-solid fa-sliders" />
           <NavBtn label="Profile" target="profile" icon="fa-regular fa-user" />
        </div>
        
        <div className="flex items-center gap-3 relative" ref={accountMenuRef}>
          {/* Settings Button */}
          <button 
            onClick={() => setShowSettings(true)} 
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${headerBtnStyle}`}
          >
            <i className="fa-solid fa-gear"></i>
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${headerBtnStyle}`}
          >
            <i className={`fa-solid ${theme === Theme.DARK ? 'fa-coffee' : 'fa-sun'}`}></i>
          </button>
          
          {/* Account Menu Trigger */}
          <div 
            className="h-10 w-10 rounded-full p-[2px] bg-gradient-to-tr from-[#FFBF00] to-orange-500 cursor-pointer transition-transform hover:scale-105" 
            onClick={() => setShowAccountMenu(!showAccountMenu)}
          >
            <img src={currentAccount.avatarUrl} alt="User" className="rounded-full w-full h-full object-cover border-2 border-white" />
          </div>

          {/* Account Dropdown */}
          {showAccountMenu && (
            <div className={`absolute top-14 right-0 w-64 rounded-xl shadow-2xl p-2 animate-fade-in border ${theme === Theme.DARK ? 'bg-[#4E342E] border-[#6F4E37]' : 'bg-white border-[#FFBF00]'}`}>
              <div className="p-2 mb-2 border-b border-opacity-20 border-gray-500">
                <p className={`text-xs font-bold uppercase mb-1 ${theme === Theme.DARK ? 'text-[#A1887F]' : 'text-[#8D6E63]'}`}>Current Account</p>
                <div className="flex items-center gap-3">
                  <img src={currentAccount.avatarUrl} className="w-8 h-8 rounded-full" alt="avatar" />
                  <div className="overflow-hidden">
                    <p className={`text-sm font-bold truncate ${theme === Theme.DARK ? 'text-[#D7CCC8]' : 'text-[#3E2723]'}`}>{currentAccount.name}</p>
                    <p className={`text-xs truncate ${theme === Theme.DARK ? 'text-[#A1887F]' : 'text-[#5D4037]'}`}>{currentAccount.email}</p>
                  </div>
                </div>
              </div>
              
              <p className={`px-2 text-xs font-bold uppercase mb-1 ${theme === Theme.DARK ? 'text-[#A1887F]' : 'text-[#8D6E63]'}`}>Switch Account</p>
              {userSettings.connectedAccounts.map(acc => (
                <button 
                  key={acc.id}
                  onClick={() => switchAccount(acc)}
                  className={`w-full flex items-center gap-3 p-2 rounded-lg mb-1 transition-colors
                    ${acc.id === currentAccount.id 
                      ? (theme === Theme.DARK ? 'bg-[#3E2723]' : 'bg-[#FFF8E1]')
                      : (theme === Theme.DARK ? 'hover:bg-[#3E2723]' : 'hover:bg-gray-100')
                    }
                  `}
                >
                  <div className={`w-2 h-2 rounded-full ${acc.id === currentAccount.id ? 'bg-green-500' : 'bg-transparent'}`}></div>
                  <span className={`text-sm truncate ${theme === Theme.DARK ? 'text-[#D7CCC8]' : 'text-[#3E2723]'}`}>{acc.email}</span>
                </button>
              ))}
              
              <button 
                onClick={() => { setView('profile'); setShowAccountMenu(false); }}
                className={`w-full text-center mt-2 py-2 text-xs font-bold rounded hover:bg-opacity-10 hover:bg-black ${theme === Theme.DARK ? 'text-[#FFD180]' : 'text-[#B28900]'}`}
              >
                Manage Accounts
              </button>
            </div>
          )}
          
          {/* Mobile Menu Button */}
          <button className={`md:hidden ml-2 text-xl ${headerText}`} onClick={() => setView(view === 'dashboard' ? 'profile' : 'dashboard')}>
             <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="max-w-6xl mx-auto p-4 md:p-8">
        {view === 'dashboard' && (
          <Dashboard 
            emails={emails} 
            theme={theme} 
            onRefresh={fetchAndAnalyzeEmails} 
            isLoading={isLoading} 
            onEmailClick={handleEmailClick}
            isPro={userSettings.isPro}
          />
        )}

        {view === 'prioritization' && (
          <PrioritizationSetup 
            settings={userSettings} 
            onUpdate={updateSettings} 
            onBack={() => setView('dashboard')}
            theme={theme}
          />
        )}

        {view === 'profile' && (
          <ProfileSettings 
            settings={userSettings} 
            onUpdate={updateSettings}
            theme={theme} 
            toggleTheme={toggleTheme}
            currentAccount={currentAccount}
          />
        )}
      </main>

      {/* --- Settings Modal --- */}
      {showSettings && (
        <SettingsPanel 
          settings={userSettings} 
          onUpdate={updateSettings} 
          onClose={() => setShowSettings(false)} 
          theme={theme} 
        />
      )}

      {/* --- Notification Toast --- */}
      {notification && (
        <div 
          onClick={() => handleEmailClick(notification)}
          className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-2xl max-w-sm animate-fade-in-up cursor-pointer border-l-4
            ${theme === Theme.DARK ? 'bg-[#4E342E] text-[#D7CCC8] border-[#FFD180]' : 'bg-white text-[#3E2723] border-[#FFBF00]'}
          `}
        >
          <div className="flex justify-between items-start mb-2">
             <div className="flex items-center gap-2">
                <i className="fa-solid fa-bell text-[#FFBF00]"></i>
                <span className="font-bold text-sm">New Email</span>
             </div>
             <button onClick={(e) => { e.stopPropagation(); setNotification(null); }} className="hover:opacity-70"><i className="fa-solid fa-times"></i></button>
          </div>
          <h4 className="font-bold mb-1 truncate">{notification.senderName}</h4>
          <p className="text-sm truncate opacity-80 mb-2">{notification.subject}</p>
          
          {/* Pro Feature: Importance Flag */}
          {userSettings.isPro && notification.analysis?.isImportant && (
             <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-red-500 flex items-center gap-1">
               <i className="fa-solid fa-circle-exclamation"></i> Important
             </div>
          )}

          {notification.analysis && (
             <div className={`p-2 rounded text-xs ${theme === Theme.DARK ? 'bg-[#3E2723]' : 'bg-gray-50'}`}>
                <p className="mb-1"><span className="font-bold">The Gist:</span> {notification.analysis.summary}</p>
                <p><span className="font-bold">Reply Intel:</span> {notification.analysis.replyTidbit}</p>
             </div>
          )}
        </div>
      )}

    </div>
  );
};

export default App;
