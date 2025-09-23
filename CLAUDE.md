# Layered Release Project Structure

## Project Overview
Next.js 15.5.3 application bootstrapped with `create-next-app` using TypeScript and React 19.

## Development Commands
```bash
# Development server with Turbopack
pnpm run dev

# Build for production with Turbopack
pnpm run build

# Start production server
pnpm start
```

## File Structure

### Application Code (`/app` directory)
- `app/layout.tsx` - Root layout component
- `app/page.tsx` - Home page component
- `app/page.module.css` - Page-specific styles
- `app/globals.css` - Global styles

## Key Dependencies
- **React**: 19.1.0
- **Next.js**: 15.5.3
- **TypeScript**: ^5

## Current Features
- Default Next.js homepage with navigation links
- TypeScript support
- CSS modules for styling
- Turbopack for fast development builds

## Notes
- Uses App Router (Next.js 13+ routing)
- No additional UI libraries or state management yet
- Clean starter template ready for customization