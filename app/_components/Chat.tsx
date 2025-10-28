'use client';

import { useState } from 'react';

interface ChatProps {
  onSendPrompt: (prompt: string) => void;
}

export default function Chat({ onSendPrompt }: ChatProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: 'user', content: input }]);
    onSendPrompt(input);
    
    setMessages(prev => [...prev, { role: 'assistant', content: 'Generating file system...' }]);
    setInput('');
  };

  return (
    <div className="flex flex-col w-full h-full bg-zinc-950 border-r border-zinc-800">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-zinc-500 mt-20">
            <h2 className="text-2xl font-bold mb-2">AI WebContainer Generator</h2>
            <p>Enter a prompt to generate a project structure</p>
          </div>
        )}
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-800 text-zinc-100'
              }`}
            >
              <div className="whitespace-pre-wrap">{message.content}</div>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-zinc-800">
        <div className="flex gap-2">
          <input
            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={input}
            placeholder="Describe your project (e.g., 'Create a React todo app with Vite')"
            onChange={e => setInput(e.currentTarget.value)}
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Generate
          </button>
        </div>
      </form>
    </div>
  );
}