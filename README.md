# nextjs-page-to-markdown

Convert Next.js pages to AI-ready Markdown with a floating action button (FAB). Click the button, get beautifully formatted Markdown perfect for feeding to AI agents, documentation, or archival.

## Features

- 🎯 **One-Click Conversion** - Floating action button converts any page to Markdown
- 🤖 **AI-Optimized** - Preserves HTML structure and styles for better AI understanding
- 📝 **Clean Output** - Removes scripts, nav, footer, but keeps semantic structure
- 🎨 **Customizable** - Configure colors, position, and behavior
- ⚡ **Lightweight** - Minimal bundle size, no heavy dependencies
- 🔒 **Privacy-First** - You control the backend and OpenAI key

## Installation

```bash
npm install nextjs-page-to-markdown
```

## Quick Start

### 1. Add the FAB to your Next.js app

```tsx
// app/layout.tsx or pages/_app.tsx
import { PageToMarkdownFAB } from 'nextjs-page-to-markdown';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <PageToMarkdownFAB apiEndpoint="/api/generate-markdown" />
      </body>
    </html>
  );
}
```

### 2. Create your backend endpoint

You need to implement a backend API that receives the page content and uses OpenAI to generate Markdown.

**Backend examples coming soon:**
- Express.js server
- Firebase Cloud Function

The backend should:
1. Receive POST request with `{ title, url, html }`
2. Send to OpenAI API with appropriate prompt
3. Return `{ markdown, metadata? }`

## API Reference

### `<PageToMarkdownFAB />`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `apiEndpoint` | `string` | **Required** | Your backend API endpoint |
| `position` | `'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left'` | `'bottom-right'` | FAB position |
| `buttonColor` | `string` | `'#FF6B35'` | FAB background color |
| `iconColor` | `string` | `'#FFFFFF'` | Icon color |
| `borderColor` | `string` | `'#FF6B35'` | Border color |
| `enabled` | `boolean` | `true` | Enable/disable the FAB |
| `captureDelay` | `number` | `500` | Delay (ms) before capturing content |
| `excludeSelectors` | `string[]` | `[]` | Additional CSS selectors to exclude |
| `onSuccess` | `(markdown: string) => void` | - | Callback on success |
| `onError` | `(error: Error) => void` | - | Callback on error |

## Examples

### Customized Appearance

```tsx
<PageToMarkdownFAB
  apiEndpoint="/api/generate-markdown"
  position="top-right"
  buttonColor="#6366F1"
  iconColor="#FFFFFF"
  borderColor="#4F46E5"
/>
```

### Exclude Specific Elements

```tsx
<PageToMarkdownFAB
  apiEndpoint="/api/generate-markdown"
  excludeSelectors={['.sidebar', '.ad-banner', '#comments']}
/>
```

### With Callbacks

```tsx
<PageToMarkdownFAB
  apiEndpoint="/api/generate-markdown"
  onSuccess={(markdown) => {
    console.log('Generated markdown:', markdown);
    // Track analytics, show notification, etc.
  }}
  onError={(error) => {
    console.error('Failed:', error);
    // Show error toast, track error, etc.
  }}
/>
```

## How It Works

1. **Capture** - When clicked, the FAB captures the current page's HTML content
2. **Clean** - Removes scripts, navigation, footers, but preserves structure and styles
3. **Send** - POSTs the cleaned HTML to your backend API
4. **Generate** - Your backend uses OpenAI to convert HTML to Markdown
5. **Display** - Shows the Markdown in a modal with preview
6. **Download** - Click to download as `.md` file

## Content Capture Details

### What's Included
- ✅ Main content HTML structure
- ✅ CSS classes and inline styles (for AI context)
- ✅ Semantic HTML tags
- ✅ Links and text content
- ✅ Image descriptions (as `[Image: alt text]`)

### What's Excluded
- ❌ `<script>` tags
- ❌ `<nav>` elements
- ❌ `<footer>` elements
- ❌ `<iframe>` elements
- ❌ Actual image data (only alt text)

## Backend Implementation

Your backend endpoint should:

```typescript
// Expected request body
interface Request {
  title: string;    // Page title
  url: string;      // Page URL
  html: string;     // Cleaned HTML content
}

// Expected response
interface Response {
  markdown: string;
  metadata?: {
    model?: string;
    tokensUsed?: number;
  };
}
```

**Example OpenAI Prompt:**
```
Convert this webpage content into clean, well-formatted Markdown suitable for AI agents and documentation.

Page URL: [url]
Page Title: [title]

Content:
[html]

Requirements:
- Preserve heading hierarchy
- Keep links and structure
- Format lists, code blocks, tables properly
- Make it clean and readable
- Return ONLY the markdown
```

## Privacy & Security

- ⚠️ **Never expose OpenAI API keys in the frontend**
- ✅ Always use a backend API to call OpenAI
- ℹ️ Page content is sent to your backend, then to OpenAI
- ℹ️ Users should be aware content is processed by OpenAI's API

## Development

```bash
# Install dependencies
npm install

# Build the package
npm run build

# Watch mode for development
npm run dev
```

## License

MIT

## Contributing

Contributions welcome! Please open an issue or PR.

---

**Note:** This package requires you to implement your own backend API endpoint with OpenAI integration. Backend examples coming soon.

