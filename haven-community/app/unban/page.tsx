'use client';
import { useState } from 'react';

export default function UnbanPage() {
  const [data, setData] = useState({ username: '', message: '' });

  const submit = async () => {
    await fetch('/api/webhook', {
      method: 'POST',
      body: JSON.stringify({ type: 'UNBAN', ...data })
    });
    alert('Richiesta inviata allo staff!');
  };

  return (
    <div className="max-w-lg mx-auto mt-20 p-8 bg-[#111] border border-[#222]">
      <h1 className="text-2xl font-bold mb-6">Richiesta Unban</h1>
      <input 
        className="w-full bg-[#0a0a0a] p-3 mb-4 border border-[#333]" 
        placeholder="Il tuo username"
        onChange={e => setData({...data, username: e.target.value})}
      />
      <textarea 
        className="w-full bg-[#0a0a0a] p-3 mb-4 border border-[#333]" 
        placeholder="Motivazione..."
        onChange={e => setData({...data, message: e.target.value})}
      />
      <button onClick={submit} className="w-full bg-[#00d4ff] text-black font-bold py-3 hover:opacity-80">
        INVIA RICHIESTA
      </button>
    </div>
  );
}