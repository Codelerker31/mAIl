
import React from 'react';
import { EnrichedEmail, Theme } from '../types';

interface Props {
  email: EnrichedEmail;
  theme: Theme; // 'light' | 'dark' from enum
  onClick: (email: EnrichedEmail) => void;
}

const EmailCard: React.FC<Props> = ({ email, theme, onClick }) => {
  // Styles based on theme - FIXED: Dark text for light mode
  const cardBg = theme === Theme.DARK ? 'bg-[#4E342E]' : 'bg-white';
  const textColor = theme === Theme.DARK ? 'text-[#D7CCC8]' : 'text-[#3E2723]';
  const subTextColor = theme === Theme.DARK ? 'text-[#A1887F]' : 'text-[#5D4037]';
  const highlightColor = theme === Theme.DARK ? 'text-[#FFD180]' : 'text-amber-700';
  const borderColor = theme === Theme.DARK ? 'border-[#6F4E37]' : 'border-amber-100';

  const isImportant = email.analysis?.isImportant;

  return (
    <div 
      onClick={() => onClick(email)}
      className={`group relative p-5 mb-4 rounded-xl border transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-1
        ${cardBg} ${borderColor} ${isImportant ? (theme === Theme.DARK ? 'border-l-4 border-l-[#FFD180]' : 'border-l-4 border-l-[#FFBF00]') : ''}
      `}
    >
      {/* Importance Badge / Fun Message */}
      {isImportant && email.analysis?.funMessage && (
        <div className={`mb-2 text-xs font-bold px-2 py-1 rounded-full inline-block animate-pulse ${theme === Theme.DARK ? 'bg-[#3E2723] text-[#FFD180]' : 'bg-yellow-100 text-yellow-900'}`}>
          <i className="fa-solid fa-sparkles mr-1"></i> {email.analysis.funMessage}
        </div>
      )}

      <div className="flex justify-between items-start mb-1">
        <h3 className={`font-bold text-lg ${textColor} truncate pr-4`}>{email.senderName}</h3>
        <span className={`text-xs whitespace-nowrap ${subTextColor}`}>
          {email.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
      
      <div className={`text-sm font-medium mb-2 ${highlightColor}`}>
        {email.subject}
      </div>

      {email.analysis ? (
        <div className="space-y-2">
          <p className={`text-sm ${textColor} leading-snug`}>
            <span className="font-bold opacity-80 uppercase text-[10px] tracking-wider block mb-1">The Gist</span>
            {email.analysis.summary}
          </p>
          <div className={`mt-3 pt-2 border-t ${theme === Theme.DARK ? 'border-[#6F4E37]' : 'border-gray-100'}`}>
            <p className={`text-xs italic ${subTextColor} flex items-start gap-2`}>
              <i className="fa-solid fa-reply mt-1"></i>
              <span>
                <span className="font-bold uppercase text-[10px] not-italic tracking-wider">Reply Intel:</span> {email.analysis.replyTidbit}
              </span>
            </p>
          </div>
        </div>
      ) : (
        <div className="animate-pulse space-y-2">
          <div className={`h-4 w-3/4 rounded ${theme === Theme.DARK ? 'bg-[#3E2723]' : 'bg-gray-200'}`}></div>
          <div className={`h-4 w-1/2 rounded ${theme === Theme.DARK ? 'bg-[#3E2723]' : 'bg-gray-200'}`}></div>
        </div>
      )}
    </div>
  );
};

export default EmailCard;
