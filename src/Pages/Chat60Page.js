import React from 'react';
import { useNavigate } from 'react-router-dom';

const Chat60Page = () => {
  const navigate = useNavigate();

  return (
    <div style={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          padding: '10px 16px',
          background: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#2563eb',
            fontSize: '0.9rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          ← Back to Dashboard
        </button>
        <a
          href="https://chat-60.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: '0.82rem', color: '#64748b', textDecoration: 'none' }}
        >
          Open in new tab ↗
        </a>
      </div>

      <iframe
        src="https://chat-60.vercel.app/"
        title="QuickChat"
        style={{ flex: 1, width: '100%', border: 'none' }}
        allow="clipboard-read; clipboard-write"
      />
    </div>
  );
};

export default Chat60Page;
