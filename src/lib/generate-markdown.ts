import { CapturedContent, GenerateMarkdownResponse } from '../types';

/**
 * Sends captured page content to the backend API to generate markdown
 */
export const generateMarkdown = async (
  content: CapturedContent,
  apiEndpoint: string
): Promise<GenerateMarkdownResponse> => {
  const response = await fetch(apiEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(content),
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

