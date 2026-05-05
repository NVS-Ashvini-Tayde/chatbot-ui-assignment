import React from 'react';

const MessageBubble = ({ message, isBot }) => {
  return (
    <div className={`flex w-full mb-4 ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div
        className={`max-w-[80%] px-4 py-2 rounded-2xl shadow-sm text-sm ${
          isBot
            ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700'
            : 'bg-primary-600 text-white rounded-tr-none'
        }`}
      >
        <p className="leading-relaxed">{message.text}</p>
        <span
          className={`text-[10px] mt-1 block opacity-70 ${
            isBot ? 'text-slate-500 dark:text-slate-400' : 'text-primary-100'
          }`}
        >
          {message.timestamp}
        </span>
      </div>
    </div>
  );
};

export default MessageBubble;
