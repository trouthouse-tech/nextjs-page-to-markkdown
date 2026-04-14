# nextjs-page-to-markdown

Convert Next.js pages to Markdown with a floating action button (FAB). Click the button, get beautifully formatted Markdown perfect for documentation, archival, or feeding to AI agents.

## Features

- 🎯 **One-Click Conversion** - Floating action button converts any page to Markdown
- ⚡ **Instant & Client-Side** - No API calls, no backend required, works offline
- 📝 **Clean Output** - Removes scripts, nav, footer, but keeps semantic structure
- 🎨 **Customizable** - Configure colors, position, and behavior
- 🪶 **Lightweight** - Minimal bundle size, uses efficient HTML-to-Markdown conversion
- 🔒 **Privacy-First** - All processing happens in the browser, no data sent to servers

## Installation

```bash
npm install nextjs-page-to-markdown
```

## Quick Start

### Add the FAB to your Next.js app

```tsx
// app/layout.tsx or pages/_app.tsx
import { PageToMarkdownFAB } from 'nextjs-page-to-markdown';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <PageToMarkdownFAB />
      </body>
    </html>
  );
}
```

That's it! No backend setup required. The conversion happens instantly in the browser.

## API Reference

### `<PageToMarkdownFAB />`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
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
  position="top-right"
  buttonColor="#6366F1"
  iconColor="#FFFFFF"
  borderColor="#4F46E5"
/>
```

### Exclude Specific Elements

```tsx
<PageToMarkdownFAB
  excludeSelectors={['.sidebar', '.ad-banner', '#comments']}
/>
```

### With Callbacks

```tsx
<PageToMarkdownFAB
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
2. **Clean** - Removes scripts, navigation, footers, but preserves structure
3. **Convert** - Uses [Turndown](https://github.com/mixmark-io/turndown) to convert HTML to Markdown (client-side, instant)
4. **Display** - Shows the Markdown in a modal with preview
5. **Download** - Click to download as `.md` file

## Content Capture Details

### What's Included
- ✅ Main content HTML structure
- ✅ Semantic HTML tags
- ✅ Links and text content
- ✅ Image descriptions (as `[Image: alt text]`)
- ✅ Headings, lists, tables, code blocks

### What's Excluded
- ❌ `<script>` tags
- ❌ `<nav>` elements
- ❌ `<footer>` elements
- ❌ `<iframe>` elements
- ❌ Actual image data (only alt text)

## Privacy & Security

- ✅ **100% Client-Side** - All processing happens in the browser
- ✅ **No API Calls** - No data is sent to any server
- ✅ **No Backend Required** - Works completely offline
- ✅ **Privacy-First** - Your content never leaves your device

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
