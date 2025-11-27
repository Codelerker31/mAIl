
import React, { useState } from 'react';
import { EnrichedEmail, Theme } from '../types';
import EmailCard from './EmailCard';
import { MOCK_HISTORICAL_EMAILS } from '../constants';

interface Props {
  emails: EnrichedEmail[];
  theme: Theme;
  onRefresh: () => void;
  isLoading: boolean;
  onEmailClick: (email: EnrichedEmail) => void;
  isPro?: boolean;
}

const Dashboard: React.FC<Props> = ({ emails, theme, onRefresh, isLoading, onEmailClick, isPro = true }) => {
  const [activeTab, setActiveTab] = useState<'recent' | 'historical'>('recent');

  const importantEmails = emails.filter(e => e.analysis?.isImportant);
  const recentEmails = emails.filter(e => !e.analysis?.isImportant);

  // Using Coffee color for text in light mode for better visibility
  const headerText = theme === Theme.DARK ? 'text-[#D7CCC8]' : 'text-[#3E2723]';
  const subText = theme === Theme.DARK ? 'text-[#A1887F]' : 'text-[#5D4037]';
  const cardBg = theme === Theme.DARK ? 'bg-[#4E342E]' : 'bg-white';
  const buttonClass = theme === Theme.DARK 
    ? 'bg-[#4E342E] border-[#6F4E37] text-[#D7CCC8] hover:bg-[#5D4037]' 
    : 'bg-white border-gray-200 text-[#3E2723] hover:bg-gray-50';

  const TabButton = ({ id, label }: { id: 'recent' | 'historical', label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-4 py-2 rounded-t-lg font-bold border-b-2 transition-colors ${activeTab === id 
        ? (theme === Theme.DARK ? 'border-[#FFD180] text-[#FFD180]' : 'border-[#FFBF00] text-[#3E2723]') 
        : 'border-transparent opacity-60 hover:opacity-100 ' + subText}`}
    >
      {label}
    </button>
  );

  return (
    <div className="animate-fade-in pb-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h2 className={`text-3xl font-bold font-branding mb-2 ${headerText}`}>Email Dashboard</h2>
          <p className={`${subText}`}>AI-powered email management and prioritization</p>
        </div>
        <div className="flex items-center gap-3">
           <span className={`text-xs ${subText} hidden md:inline-block`}><i className="fa-regular fa-eye mr-1"></i> Last visit: 2h ago</span>
           <button 
             onClick={onRefresh}
             disabled={isLoading}
             className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all active:scale-95 ${buttonClass}`}
           >
             {isLoading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-rotate mr-2"></i>}
             Refresh
           </button>
        </div>
      </div>

      <div className="flex gap-4 border-b mb-6 border-opacity-20 border-gray-500">
        <TabButton id="recent" label="Recent Emails" />
        <TabButton id="historical" label="History" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Feed */}
        <div className={`lg:col-span-2 rounded-2xl p-6 shadow-sm border ${theme === Theme.DARK ? 'bg-[#3E2723] border-[#6F4E37]' : 'bg-[#FFF8E1] border-yellow-100'}`}>
          
          {activeTab === 'recent' ? (
            <>
              <div className="flex justify-between items-center mb-6">
                <h3 className={`text-xl font-bold font-branding ${headerText}`}>Recent Emails</h3>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${theme === Theme.DARK ? 'bg-[#4E342E] text-[#D7CCC8]' : 'bg-white text-[#5D4037]'}`}>
                  {recentEmails.length} emails
                </span>
              </div>
              
              <div className="space-y-4">
                {recentEmails.length === 0 && !isLoading && (
                  <div className={`text-center py-10 opacity-50 ${subText}`}>No recent emails.</div>
                )}
                {recentEmails.map(email => (
                  <EmailCard key={email.id} email={email} theme={theme} onClick={onEmailClick} />
                ))}
                {isLoading && (
                  <div className="space-y-4 opacity-50">
                    {[1,2,3].map(i => (
                      <div key={i} className={`h-32 rounded-xl animate-pulse ${theme === Theme.DARK ? 'bg-[#4E342E]' : 'bg-white'}`}></div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            // Historical Tab
            <div className="relative min-h-[400px]">
               {!isPro ? (
                 <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center p-8">
                    <div className="bg-[#FFBF00] w-16 h-16 rounded-full flex items-center justify-center mb-4 text-[#3E2723] text-2xl shadow-lg">
                      <i className="fa-solid fa-lock"></i>
                    </div>
                    <h3 className={`text-2xl font-bold mb-2 ${headerText}`}>Unlock Email History</h3>
                    <p className={`mb-6 max-w-sm ${subText}`}>View and analyze your past email history with the power of AI. Upgrade to Pro to access this feature.</p>
                    <button className="px-6 py-3 bg-[#3E2723] text-[#FFBF00] font-bold rounded-xl hover:scale-105 transition-transform">
                      Upgrade to Pro
                    </button>
                 </div>
               ) : (
                 <div className="space-y-4 animate-fade-in">
                    <h3 className={`text-xl font-bold font-branding mb-4 ${headerText}`}>Past 30 Days</h3>
                    {/* Mock historical data rendered as regular cards for now, missing AI analysis in mock but structure is there */}
                    {MOCK_HISTORICAL_EMAILS.map(email => (
                       <div key={email.id} className={`p-4 rounded-xl border opacity-75 hover:opacity-100 transition-opacity cursor-pointer ${theme === Theme.DARK ? 'bg-[#4E342E] border-[#6F4E37]' : 'bg-white border-gray-200'}`}>
                          <div className="flex justify-between">
                             <span className={`font-bold ${headerText}`}>{email.senderName}</span>
                             <span className={`text-xs ${subText}`}>{email.timestamp.toLocaleDateString()}</span>
                          </div>
                          <p className={`text-sm mt-1 ${subText}`}>{email.subject}</p>
                       </div>
                    ))}
                 </div>
               )}
            </div>
          )}
        </div>

        {/* Sidebar - Important */}
        <div className="space-y-6">
          <div className={`rounded-2xl p-6 shadow-md border ${theme === Theme.DARK ? 'bg-[#4E342E] border-[#FFD180]' : 'bg-white border-[#FFBF00]'}`}>
            <div className="flex justify-between items-center mb-6">
               <h3 className={`text-xl font-bold font-branding flex items-center gap-2 ${theme === Theme.DARK ? 'text-[#FFD180]' : 'text-[#B28900]'}`}>
                 <i className="fa-regular fa-star"></i> Important Emails
               </h3>
               <span className={`text-xs font-bold px-2 py-1 rounded-full ${theme === Theme.DARK ? 'bg-[#3E2723] text-[#FFD180]' : 'bg-yellow-100 text-[#B28900]'}`}>
                  {importantEmails.length}
               </span>
            </div>

            {/* AI Insight Header */}
            {importantEmails.length > 0 && (
              <div className={`mb-6 p-4 rounded-xl text-sm leading-relaxed ${theme === Theme.DARK ? 'bg-[#3E2723] text-[#FFD180]' : 'bg-orange-50 text-orange-900'}`}>
                <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                Based on your interaction patterns, I've prioritized {importantEmails.length} emails that require immediate attention.
              </div>
            )}

            <div className="space-y-4">
               {importantEmails.map(email => (
                  <EmailCard key={email.id} email={email} theme={theme} onClick={onEmailClick} />
               ))}
                {importantEmails.length === 0 && !isLoading && (
                  <div className={`text-center py-8 opacity-60 italic text-sm ${subText}`}>
                    No urgent items requiring attention.
                  </div>
                )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
