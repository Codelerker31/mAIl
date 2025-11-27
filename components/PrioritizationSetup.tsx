
import React, { useState } from 'react';
import { UserSettings, Theme, EnrichedEmail } from '../types';
import { MOCK_EMAILS } from '../constants';

interface Props {
  settings: UserSettings;
  onUpdate: (newSettings: UserSettings) => void;
  onBack: () => void;
  theme: Theme;
}

const PrioritizationSetup: React.FC<Props> = ({ settings, onUpdate, onBack, theme }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  // Helper styles
  const textPrimary = theme === Theme.DARK ? 'text-[#D7CCC8]' : 'text-gray-900';
  const textSecondary = theme === Theme.DARK ? 'text-[#A1887F]' : 'text-gray-500';
  const cardBg = theme === Theme.DARK ? 'bg-[#4E342E]' : 'bg-[#FFF8E1]'; 
  const panelBg = theme === Theme.DARK ? 'bg-[#3E2723]' : 'bg-white';
  const borderColor = theme === Theme.DARK ? 'border-[#6F4E37]' : 'border-[#FFE082]';
  const sliderAccent = theme === Theme.DARK ? 'accent-[#FFD180]' : 'accent-[#FFBF00]';

  const updateRule = (key: keyof typeof localSettings.priorityRules, value: any) => {
    const updated = {
      ...localSettings,
      priorityRules: {
        ...localSettings.priorityRules,
        [key]: value
      }
    };
    setLocalSettings(updated);
  };

  const save = () => onUpdate(localSettings);

  // Live Calculation for Preview
  const calculateScore = (email: any) => {
    const rules = localSettings.priorityRules;
    let score = 0;
    // Mock logic mimicking the AI
    if (email.senderName.includes('TechCorp') || email.senderName.includes('Chen')) score += rules.senderWeight;
    if (email.subject.includes('Urgent') || email.subject.includes('Action')) score += rules.urgencyWeight;
    if (email.hasAttachment) score += rules.attachmentWeight;
    if (rules.preferredDomainType === 'Corporate' && !email.senderEmail.includes('gmail')) score += rules.contextWeight;
    
    // Normalize roughly to 10
    return Math.min(10, Math.round(score / 3.5));
  };

  return (
    <div className="animate-fade-in pb-12 relative">
      <button onClick={onBack} className={`mb-6 flex items-center text-sm font-bold ${textSecondary} hover:opacity-80`}>
        <i className="fa-solid fa-arrow-left mr-2"></i> Back to Dashboard
      </button>

      <div className="mb-8">
        <h2 className={`text-3xl font-bold font-branding ${textPrimary}`}>Email Prioritization Setup</h2>
        <p className={`${textSecondary} mt-2 max-w-2xl`}>
          Customize how AI prioritizes your emails based on sender importance, content context, and your interaction patterns. Changes apply immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
        
        {/* Pro Lock Overlay */}
        {!settings.isPro && (
          <div className="absolute inset-0 z-20 backdrop-blur-sm bg-white/30 rounded-2xl flex items-center justify-center">
            <div className={`p-8 rounded-2xl shadow-2xl max-w-md text-center border-2 border-[#FFBF00] ${theme === Theme.DARK ? 'bg-[#3E2723]' : 'bg-white'}`}>
               <i className="fa-solid fa-crown text-4xl text-[#FFBF00] mb-4"></i>
               <h3 className={`text-2xl font-bold mb-2 ${textPrimary}`}>Pro Feature Locked</h3>
               <p className={`mb-6 ${textSecondary}`}>Upgrade to mAIl Pro to customize your AI's Knowledge Parameters and Priority Weights.</p>
               <button onClick={() => alert("Redirecting to subscription...")} className="px-6 py-3 bg-[#FFBF00] text-[#3E2723] font-bold rounded-xl hover:scale-105 transition-transform">
                 Upgrade Now
               </button>
            </div>
          </div>
        )}

        {/* Controls Column */}
        <div className={`p-6 rounded-2xl border ${borderColor} ${cardBg} h-fit ${!settings.isPro ? 'opacity-50 pointer-events-none' : ''}`}>
          <h3 className={`text-lg font-bold mb-6 flex items-center gap-2 ${theme === Theme.DARK ? 'text-[#FFD180]' : 'text-[#B28900]'}`}>
            <i className="fa-solid fa-sliders"></i> Importance Parameters
          </h3>

          <div className="grid grid-cols-1 gap-6">
            {/* Slider Component */}
            {[
              { label: 'Sender Importance', key: 'senderWeight', desc: 'Weight given to known contacts' },
              { label: 'Context Weighting', key: 'contextWeight', desc: 'Importance of subject relevance' },
              { label: 'Urgency Keywords', key: 'urgencyWeight', desc: 'Boost for time-sensitive words' },
              { label: 'Attachment Priority', key: 'attachmentWeight', desc: 'Weight for files attached' },
            ].map((item) => (
              <div key={item.key} className={`p-4 rounded-xl border ${theme === Theme.DARK ? 'bg-[#4E342E] border-[#6F4E37]' : 'bg-gray-50 border-gray-100'}`}>
                <div className="flex justify-between mb-2">
                  <label className={`font-bold ${textPrimary}`}>{item.label}</label>
                  <span className={`font-mono font-bold ${theme === Theme.DARK ? 'text-[#FFD180]' : 'text-[#FFBF00]'}`}>
                    {localSettings.priorityRules[item.key as keyof typeof localSettings.priorityRules]}
                  </span>
                </div>
                <p className="text-xs opacity-60 mb-3">{item.desc}</p>
                <input 
                  type="range" 
                  min="1" max="10" 
                  disabled={!settings.isPro}
                  value={localSettings.priorityRules[item.key as keyof typeof localSettings.priorityRules] as number}
                  onChange={(e) => updateRule(item.key as any, parseInt(e.target.value))}
                  className={`w-full h-2 rounded-lg appearance-none cursor-pointer bg-gray-200 ${sliderAccent}`}
                />
                <div className="flex justify-between text-[10px] uppercase font-bold opacity-40 mt-1">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
            ))}
            
            {/* Domain Selector */}
            <div className="mt-2">
              <label className={`block text-sm font-bold mb-2 ${textPrimary}`}>Domain Type Preference</label>
              <select 
                disabled={!settings.isPro}
                value={localSettings.priorityRules.preferredDomainType}
                onChange={(e) => updateRule('preferredDomainType', e.target.value)}
                className={`w-full p-3 rounded-xl border outline-none ${theme === Theme.DARK ? 'bg-[#3E2723] border-[#6F4E37] text-white' : 'bg-white border-gray-200 text-gray-800'}`}
              >
                <option value="Corporate">Corporate Emails Only</option>
                <option value="Personal">Personal (Gmail, Yahoo)</option>
                <option value="All">Balanced Mix</option>
              </select>
            </div>
          </div>
        </div>

        {/* Live Preview Column */}
        <div className={!settings.isPro ? 'opacity-50 blur-sm' : ''}>
          <div className="flex justify-between items-center mb-4">
             <h3 className={`font-bold ${textPrimary}`}><i className="fa-regular fa-eye"></i> Live Preview</h3>
             <span className="text-xs opacity-60">Sample Data</span>
          </div>

          <div className="space-y-4">
            {MOCK_EMAILS.slice(0, 3).map((email) => {
              const score = calculateScore(email);
              const isHigh = score >= 7;
              
              return (
                <div key={email.id} className={`p-5 rounded-xl border transition-all duration-300 ${panelBg} ${borderColor} ${isHigh ? 'shadow-md scale-[1.02]' : 'opacity-80'}`}>
                   <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${theme === Theme.DARK ? 'bg-[#FFD180] text-[#3E2723]' : 'bg-[#FFBF00] text-white'}`}>
                          {email.senderName.charAt(0)}
                        </div>
                        <div>
                          <p className={`text-sm font-bold ${textPrimary}`}>{email.senderName}</p>
                          <p className="text-[10px] opacity-60">{email.senderEmail}</p>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-bold border ${isHigh ? (theme === Theme.DARK ? 'border-[#FFD180] text-[#FFD180]' : 'border-[#FFBF00] text-[#B28900]') : 'border-gray-300 text-gray-400'}`}>
                        {isHigh ? 'High Priority' : 'Low Priority'}
                      </div>
                   </div>
                   
                   <p className={`font-medium text-sm mb-1 ${textPrimary}`}>{email.subject}</p>
                   <p className={`text-xs opacity-70 line-clamp-2 ${textPrimary}`}>{email.body}</p>

                   <div className="mt-3 pt-3 border-t border-dashed border-gray-200 flex justify-between items-center">
                      <span className="text-xs opacity-50"><i className="fa-regular fa-clock"></i> 2 hours ago</span>
                      <span className={`font-bold font-mono ${isHigh ? (theme === Theme.DARK ? 'text-[#FFD180]' : 'text-amber-600') : 'text-gray-400'}`}>
                        Score: {score}/10
                      </span>
                   </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-6 flex justify-end">
            <button 
              onClick={save}
              className={`px-8 py-3 rounded-xl font-bold shadow-lg transition-transform active:scale-95 ${theme === Theme.DARK ? 'bg-[#FFD180] text-[#3E2723] hover:bg-white' : 'bg-[#FFBF00] text-black hover:bg-[#FFC107]'}`}
            >
              <i className="fa-solid fa-check mr-2"></i> Save Configuration
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PrioritizationSetup;
