# Dashboard Loading Issue - Debugging Guide

## Issue
Dashboard page at `http://localhost:3001/dashboard` is not loading (blank page or error).

## Diagnostic Steps Completed

### 1. ✅ Server Status
- Dev server is running on port 3001
- Process ID: 5356
- No compilation errors detected in build

### 2. ✅ File Structure Verification
All required files exist:
- ✅ `src/app/(app)/layout.tsx` - App layout with sidebar/header
- ✅ `src/app/(app)/dashboard/page.tsx` - Dashboard page
- ✅ `src/app/layout.tsx` - Root layout
- ✅ All component files exist

### 3. ✅ Code Review
- All files have proper "use client" directives
- Imports are correct
- TypeScript types are properly defined
- Route group name is correct: `(app)`

## Potential Issues & Fixes

### Issue 1: Sidebar Hydration
**Problem**: Sidebar returning `null` could cause hydration mismatch

**Fix Applied**: Removed early return, handle pathname gracefully

### Issue 2: Pathname Handling
**Problem**: `usePathname()` might be undefined initially

**Fix Applied**: Added null checks in active route logic

## Next Steps to Debug

### 1. Check Browser Console
Open Chrome DevTools (Cmd+Option+I or F12) and check:
- **Console tab**: Look for JavaScript errors
- **Network tab**: Check if `/dashboard` request completes
- **Elements tab**: Check if HTML is being rendered

### 2. Check Terminal Output
Look at the terminal where `npm run dev` is running:
- Are there any error messages?
- Do you see compilation errors?
- Any warnings about hydration?

### 3. Test Other Routes
Verify if the issue is specific to `/dashboard`:
- `http://localhost:3001/` (homepage) - Should work
- `http://localhost:3001/login` - Should work
- `http://localhost:3001/candidates` - Test if other (app) routes work

### 4. Common Fixes

#### Fix A: Clear Next.js Cache
```bash
cd /Users/nick/claytime
rm -rf .next
npm run dev
```

#### Fix B: Check Port Conflict
Verify port 3001 is available:
```bash
lsof -ti:3001
```

#### Fix C: Restart Dev Server
```bash
# Stop current server (Ctrl+C)
# Then restart:
cd /Users/nick/claytime
npm run dev
```

## Expected Console Errors to Look For

1. **Hydration mismatch**: "Hydration failed because..."
2. **Module not found**: "Cannot find module..."
3. **Component error**: "Error: Cannot read property..."
4. **Pathname issues**: "usePathname() must be used within..."

## Current Code Status

✅ All files are properly structured
✅ All imports are correct
✅ Client components marked correctly
✅ Layout properly wraps dashboard

## What to Report

If still having issues, provide:
1. **Browser console errors** (exact error messages)
2. **Terminal output** (any errors from `npm run dev`)
3. **Network tab status** (does `/dashboard` return 200?)
4. **Which routes work** (homepage, login, etc.)

## Quick Test Commands

```bash
# Test if server responds
curl http://localhost:3001/dashboard

# Check build
cd /Users/nick/claytime
npm run build

# Check for TypeScript errors
npx tsc --noEmit
```

