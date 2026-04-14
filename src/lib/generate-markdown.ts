import TurndownService from 'turndown';
import { CapturedContent } from '../types';

/**
 * Converts HTML content to Markdown using Turndown
 */
export const generateMarkdown = (content: CapturedContent): string => {
  const turndownService = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-',
    emDelimiter: '*',
    strongDelimiter: '**',
  });

  // Add custom rules for better conversion
  turndownService.addRule('preserveLinks', {
    filter: 'a',
    replacement: (content, node) => {
      const href = (node as HTMLAnchorElement).href;
      const title = (node as HTMLAnchorElement).title;
      if (title) {
        return `[${content}](${href} "${title}")`;
      }
      return `[${content}](${href})`;
    },
  });

  // Convert HTML to Markdown
  let markdown = turndownService.turndown(content.html);

  // Add page metadata as a header
  const header = `# ${content.title}\n\n**Source:** [${content.url}](${content.url})\n\n---\n\n`;
  
  return header + markdown;
};

