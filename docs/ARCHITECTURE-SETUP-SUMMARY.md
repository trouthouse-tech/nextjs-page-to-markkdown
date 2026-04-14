# Architecture Setup Summary

**Date:** 2026-01-01  
**Project:** capture-web

## What Was Created

### 1. Architecture Decision Records (ADRs)

Created comprehensive documentation in `docs/architecture/`:

- **README.md** - Index and quick reference guide for all ADRs
- **001-utility-organization.md** - Guidelines for organizing utilities by domain
- **002-component-composition.md** - Patterns for building small, composable components
- **003-constants-and-configuration.md** - Where constants and configuration should live

### 2. Utility Structure

Created domain-based utility organization in `src/utils/`:

#### `date-time/`
- `formatDuration.ts` - Formats seconds to MM:SS format
- `getRemainingTime.ts` - Calculates remaining time from duration
- `constants.ts` - Time-related constants (SECONDS_PER_MINUTE, etc.)
- `index.ts` - Barrel exports

#### `video/`
- `constants.ts` - Video recording constants (MAX_RECORDING_DURATION, bitrates, resolutions)
- `index.ts` - Barrel exports

#### `url/`
- `buildShareUrl.ts` - Builds shareable URLs from tokens
- `copyToClipboard.ts` - Clipboard utility
- `index.ts` - Barrel exports

### 3. .cursorrules

Created minimal `.cursorrules` file that:
- Points to architecture documentation
- Lists core principles
- Provides quick pattern references
- Identifies red flags to avoid

### 4. Reference Example

Updated `src/components/recorder/recorder-controls.tsx` to demonstrate:
- Importing utilities from `@/utils/date-time`
- Using constants from `@/utils/video/constants`
- Removed inline utility functions
- Added comments pointing to ADR documentation

## Key Principles Established

1. **Utilities are reusable** - Extract to `src/utils/{domain}/` when used 2+ times
2. **Components are small** - Target <200 lines, decompose larger ones
3. **Constants are named** - No magic numbers, use named constants
4. **Props are minimal** - Prefer hooks/store over prop drilling
5. **Each file has one job** - Single responsibility principle

## File Structure

```
capture-web/
├── .cursorrules                          # Minimal rules pointing to docs
├── docs/
│   └── architecture/
│       ├── README.md                     # Quick reference & index
│       ├── 001-utility-organization.md   # Utility patterns
│       ├── 002-component-composition.md  # Component patterns
│       └── 003-constants-and-configuration.md # Constants patterns
└── src/
    ├── utils/
    │   ├── date-time/
    │   │   ├── formatDuration.ts
    │   │   ├── getRemainingTime.ts
    │   │   ├── constants.ts
    │   │   └── index.ts
    │   ├── video/
    │   │   ├── constants.ts
    │   │   └── index.ts
    │   └── url/
    │       ├── buildShareUrl.ts
    │       ├── copyToClipboard.ts
    │       └── index.ts
    └── components/
        └── recorder/
            └── recorder-controls.tsx (updated as example)
```

## Benefits

✅ **Discoverable** - AI sessions can find patterns in docs/architecture/  
✅ **Enforceable** - Code structure makes reuse obvious via imports  
✅ **Scalable** - Easy to add new utilities in appropriate domains  
✅ **Portable** - Works with any AI tool, any developer  
✅ **Minimal overhead** - .cursorrules stays small and focused  
✅ **Testable** - Pure utilities are easy to unit test  
✅ **Maintainable** - Single source of truth for shared logic  

## Next Steps

Now that the foundation is established, you can:

1. **Apply to existing code** - Refactor other components to use the new utilities
2. **Extract more utilities** - Look for duplicate logic in other files
3. **Component decomposition** - Break down large components (>200 lines)
4. **Add ESLint rules** - Enforce import patterns automatically
5. **Create templates** - Add component templates to docs/
6. **Expand ADRs** - Add more patterns as they emerge

## Usage Examples

### Before
```typescript
// Duplicate logic in component
const formatDuration = (seconds: number) => { /* ... */ };
if (duration > 300) { /* magic number */ }
```

### After
```typescript
// Import from utilities
import { formatDuration } from '@/utils/date-time';
import { MAX_RECORDING_DURATION } from '@/utils/video/constants';

if (duration > MAX_RECORDING_DURATION) { /* clear meaning */ }
```

## Documentation Links

- Start here: `docs/architecture/README.md`
- Utilities: `docs/architecture/001-utility-organization.md`
- Components: `docs/architecture/002-component-composition.md`
- Constants: `docs/architecture/003-constants-and-configuration.md`

All files have been created with comprehensive documentation, examples, and clear guidelines.

