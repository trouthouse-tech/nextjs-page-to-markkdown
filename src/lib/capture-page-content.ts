import { CapturedContent } from '../types';

/**
 * Captures the current page content, preserving HTML structure and styles
 * while removing scripts and specified elements
 */
export const capturePageContent = (
  excludeSelectors: string[] = []
): CapturedContent => {
  // Clone the entire document to avoid modifying the real page
  const clone = document.body.cloneNode(true) as HTMLElement;

  // Default elements to always exclude
  const defaultExcludes = [
    'script',
    'noscript',
    'iframe',
    'nav',
    'footer',
    '[role="navigation"]',
    '[role="contentinfo"]',
  ];

  // Combine default excludes with user-provided selectors
  const allExcludes = [...defaultExcludes, ...excludeSelectors];

  // Remove all excluded elements
  allExcludes.forEach((selector) => {
    try {
      clone.querySelectorAll(selector).forEach((el) => el.remove());
    } catch (error) {
      console.warn(`Invalid selector: ${selector}`, error);
    }
  });

  // Replace images with descriptive text
  clone.querySelectorAll('img').forEach((img) => {
    const alt = img.getAttribute('alt') || 'No description';
    const src = img.getAttribute('src') || '';
    const textNode = document.createTextNode(
      `[Image: ${alt}${src ? ` (${src})` : ''}]`
    );
    img.replaceWith(textNode);
  });

  // Get the cleaned HTML with preserved structure and styles
  const html = clone.innerHTML;
  const title = document.title;
  const url = window.location.href;

  return {
    title,
    url,
    html,
  };
};

