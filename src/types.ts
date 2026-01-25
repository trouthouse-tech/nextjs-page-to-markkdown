export interface PageToMarkdownFABProps {
  /** API endpoint to send page content to (REQUIRED) */
  apiEndpoint: string;

  /** Position of the FAB button */
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';

  /** Background color of the FAB button */
  buttonColor?: string;

  /** Icon color */
  iconColor?: string;

  /** Border color of the FAB button */
  borderColor?: string;

  /** Enable or disable the FAB */
  enabled?: boolean;

  /** Delay in milliseconds before capturing content (allows for client-side rendering) */
  captureDelay?: number;

  /** CSS selectors to exclude from content capture */
  excludeSelectors?: string[];

  /** Callback when markdown is successfully generated */
  onSuccess?: (markdown: string) => void;

  /** Callback when an error occurs */
  onError?: (error: Error) => void;
}

export interface CapturedContent {
  title: string;
  url: string;
  html: string;
}

export interface GenerateMarkdownResponse {
  markdown: string;
  metadata?: {
    model?: string;
    tokensUsed?: number;
  };
}

