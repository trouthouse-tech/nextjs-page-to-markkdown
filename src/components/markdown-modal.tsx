import React from 'react';
import ReactMarkdown from 'react-markdown';
import { downloadMarkdown } from '../lib/download-markdown';

interface MarkdownModalProps {
  markdown: string;
  onClose: () => void;
  buttonColor: string;
}

export const MarkdownModal: React.FC<MarkdownModalProps> = ({
  markdown,
  onClose,
  buttonColor,
}) => {
  const handleDownload = () => {
    const title = document.title.replace(/[^a-z0-9]/gi, '-').toLowerCase();
    downloadMarkdown(markdown, `${title}.md`);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10000,
    padding: '20px',
    animation: 'page-to-md-fade-in 0.2s ease-out',
  };

  const modalStyle: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    maxWidth: '900px',
    width: '100%',
    maxHeight: '90vh',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    animation: 'page-to-md-scale-in 0.3s ease-out',
  };

  const headerStyle: React.CSSProperties = {
    padding: '24px',
    borderBottom: '1px solid #e5e7eb',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const contentStyle: React.CSSProperties = {
    padding: '24px',
    overflow: 'auto',
    flex: 1,
    fontSize: '15px',
    lineHeight: '1.7',
  };

  const footerStyle: React.CSSProperties = {
    padding: '24px',
    borderTop: '1px solid #e5e7eb',
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
  };

  const buttonBaseStyle: React.CSSProperties = {
    padding: '10px 20px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  };

  const downloadButtonStyle: React.CSSProperties = {
    ...buttonBaseStyle,
    backgroundColor: buttonColor,
    color: 'white',
  };

  const closeButtonStyle: React.CSSProperties = {
    ...buttonBaseStyle,
    backgroundColor: '#f3f4f6',
    color: '#374151',
  };

  const animations = `
    @keyframes page-to-md-fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes page-to-md-scale-in {
      from { 
        opacity: 0;
        transform: scale(0.9);
      }
      to { 
        opacity: 1;
        transform: scale(1);
      }
    }
  `;

  const markdownStyles = `
    .markdown-content h1 { font-size: 2em; font-weight: bold; margin: 0.67em 0; }
    .markdown-content h2 { font-size: 1.5em; font-weight: bold; margin: 0.75em 0; }
    .markdown-content h3 { font-size: 1.17em; font-weight: bold; margin: 0.83em 0; }
    .markdown-content h4 { font-size: 1em; font-weight: bold; margin: 1em 0; }
    .markdown-content h5 { font-size: 0.83em; font-weight: bold; margin: 1.17em 0; }
    .markdown-content h6 { font-size: 0.67em; font-weight: bold; margin: 1.33em 0; }
    .markdown-content p { margin: 1em 0; }
    .markdown-content ul, .markdown-content ol { margin: 1em 0; padding-left: 2em; }
    .markdown-content li { margin: 0.5em 0; }
    .markdown-content code { 
      background-color: #f3f4f6; 
      padding: 2px 6px; 
      border-radius: 3px; 
      font-family: 'Monaco', 'Courier New', monospace;
      font-size: 0.9em;
    }
    .markdown-content pre { 
      background-color: #f3f4f6; 
      padding: 16px; 
      border-radius: 6px; 
      overflow-x: auto;
      margin: 1em 0;
    }
    .markdown-content pre code {
      background-color: transparent;
      padding: 0;
    }
    .markdown-content blockquote {
      border-left: 4px solid #e5e7eb;
      padding-left: 16px;
      margin: 1em 0;
      color: #6b7280;
    }
    .markdown-content a {
      color: ${buttonColor};
      text-decoration: underline;
    }
    .markdown-content table {
      border-collapse: collapse;
      width: 100%;
      margin: 1em 0;
    }
    .markdown-content th, .markdown-content td {
      border: 1px solid #e5e7eb;
      padding: 8px 12px;
      text-align: left;
    }
    .markdown-content th {
      background-color: #f9fafb;
      font-weight: 600;
    }
  `;

  return (
    <>
      <style>{animations}</style>
      <style>{markdownStyles}</style>
      <div style={overlayStyle} onClick={handleBackdropClick}>
        <div style={modalStyle}>
          <div style={headerStyle}>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '600' }}>
              Generated Markdown
            </h2>
          </div>

          <div style={contentStyle}>
            <div className="markdown-content">
              <ReactMarkdown>{markdown}</ReactMarkdown>
            </div>
          </div>

          <div style={footerStyle}>
            <button
              onClick={onClose}
              style={closeButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#e5e7eb';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }}
            >
              Close
            </button>
            <button
              onClick={handleDownload}
              style={downloadButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.9';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
              }}
            >
              Download .md
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

