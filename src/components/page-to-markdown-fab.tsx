import React, { useState } from 'react';
import { PageToMarkdownFABProps } from '../types';
import { capturePageContent } from '../lib/capture-page-content';
import { generateMarkdown } from '../lib/generate-markdown';
import { MarkdownModal } from './markdown-modal';

export const PageToMarkdownFAB: React.FC<PageToMarkdownFABProps> = ({
  apiEndpoint,
  position = 'bottom-right',
  buttonColor = '#FF6B35',
  iconColor = '#FFFFFF',
  borderColor = '#FF6B35',
  enabled = true,
  captureDelay = 500,
  excludeSelectors = [],
  onSuccess,
  onError,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [markdown, setMarkdown] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!enabled) {
    return null;
  }

  const handleClick = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Wait for any client-side rendering to complete
      await new Promise((resolve) => setTimeout(resolve, captureDelay));

      // Capture page content
      const content = capturePageContent(excludeSelectors);

      // Send to backend
      const response = await generateMarkdown(content, apiEndpoint);

      setMarkdown(response.markdown);
      setIsModalOpen(true);
      onSuccess?.(response.markdown);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error.message);
      onError?.(error);
      console.error('Failed to generate markdown:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setMarkdown(null);
    setError(null);
  };

  // Position styles
  const positionStyles: Record<string, React.CSSProperties> = {
    'bottom-right': { bottom: '24px', right: '24px' },
    'bottom-left': { bottom: '24px', left: '24px' },
    'top-right': { top: '24px', right: '24px' },
    'top-left': { top: '24px', left: '24px' },
  };

  const fabStyle: React.CSSProperties = {
    position: 'fixed',
    ...positionStyles[position],
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: buttonColor,
    border: `2px solid ${borderColor}`,
    color: iconColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: isLoading ? 'wait' : 'pointer',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    transition: 'all 0.3s ease',
    zIndex: 9999,
    fontSize: '24px',
    outline: 'none',
  };

  const fabHoverStyle: React.CSSProperties = {
    transform: 'scale(1.1)',
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
  };

  const spinKeyframes = `
    @keyframes page-to-md-spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;

  return (
    <>
      <style>{spinKeyframes}</style>
      <button
        onClick={handleClick}
        disabled={isLoading}
        style={fabStyle}
        onMouseEnter={(e) => {
          if (!isLoading) {
            Object.assign(e.currentTarget.style, fabHoverStyle);
          }
        }}
        onMouseLeave={(e) => {
          Object.assign(e.currentTarget.style, {
            transform: 'scale(1)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          });
        }}
        title="Convert page to Markdown"
        aria-label="Convert page to Markdown"
      >
        <span
          style={{
            display: 'inline-block',
            animation: isLoading ? 'page-to-md-spin 1s linear infinite' : 'none',
          }}
        >
          📝
        </span>
      </button>

      {isModalOpen && markdown && (
        <MarkdownModal
          markdown={markdown}
          onClose={handleCloseModal}
          buttonColor={buttonColor}
        />
      )}

      {error && (
        <div
          style={{
            position: 'fixed',
            bottom: '90px',
            right: '24px',
            backgroundColor: '#ff4444',
            color: 'white',
            padding: '12px 16px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 9998,
            maxWidth: '300px',
          }}
        >
          <strong>Error:</strong> {error}
        </div>
      )}
    </>
  );
};

