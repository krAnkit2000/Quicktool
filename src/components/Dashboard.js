import React from 'react';
import ToolCard from './ToolCard';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const tools = [
    { id: 'img-convert',      title: 'Img Convert',     active: true  },
    { id: 'img-compress',     title: 'Img Compress',    active: true  },
    { id: 'image-gen',        title: 'ImageGenerator',  active: true  },
    { id: 'img-bgremove',     title: 'Img BgRemove',    active: true  },
    { id: 'pdf-edit',         title: 'PDF Tools',       active: true  },
    { id: 'make-pdf',         title: 'Make-Pdf',        active: true  },
    { id: 'uuid',             title: 'UUID',            active: true  },
    { id: 'VideoConverter',   title: 'Youtube to audio', active: true },
    { id: 'qr-gen',           title: 'QR Generator',    active: true  },
    { id: 'ResumeBuilder',    title: 'Resume Builder',  active: true  },
    { id: 'url-utm',          title: 'URL Shortener',   active: true, badge: 'New Added' },
    { id: 'chat-60',          title: 'QuickChat',       active: true, badge: 'New Added'},
    { id: 'empty',            title: 'Empty',           active: false },
  ];

  const handleCardClick = (tool) => {
    if (!tool.active) return;
    if (tool.url) {
      window.open(tool.url, '_blank', 'noopener,noreferrer');
    } else {
      navigate(`/${tool.id}`);
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <div className="tools-grid">
        {tools.map((tool) => (
          <div
            key={tool.id}
            onClick={() => handleCardClick(tool)}
            style={{ textDecoration: 'none', cursor: 'pointer' }}
          >
            <ToolCard
              id={tool.id}
              title={tool.title}
              isActive={tool.active}
              badge={tool.badge}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
