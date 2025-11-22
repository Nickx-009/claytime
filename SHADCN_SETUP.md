# shadcn/ui Setup Guide for ClayTime

Complete guide to setting up and configuring shadcn/ui with ClayTime brand colors.

## 📋 Table of Contents

1. [Initialization](#1-initialization)
2. [Component Installation](#2-component-installation)
3. [Brand Color Configuration](#3-brand-color-configuration)
4. [Verification](#4-verification)

---

## 1. Initialization

### Command

```bash
cd /Users/nick/claytime
npx shadcn@latest init
```

### Configuration Prompts

When you run `npx shadcn@latest init`, you'll see these prompts:

1. **Style**: Choose `new-york` (recommended for modern look)
   ```
   Which style would you like to use? › Default
     ❯ New York
     Default
   ```
   **Answer**: `New York`

2. **Base Color**: Choose `neutral`
   ```
   Which color would you like to use as base color? › Slate
     ❯ Neutral
     Slate
     Zinc
   ```
   **Answer**: `Neutral`

3. **CSS Variables**: Choose `Yes` (recommended)
   ```
   Would you like to use CSS variables for colors? › Yes / No
   ```
   **Answer**: `Yes`

4. **Import alias**: Use the default `@/*` or specify your alias
   ```
   Where is your global CSS file? › src/app/globals.css
   ```
   **Answer**: `src/app/globals.css` (already set)

5. **Config file**: Already detected
   ```
   Would you like to use 'src' directory? › Yes / No
   ```
   **Answer**: `Yes` (already configured)

### What Happens During Init

- ✅ Creates `components.json` configuration file
- ✅ Updates `globals.css` with CSS variables
- ✅ Creates `src/lib/utils.ts` with `cn()` utility function
- ✅ Installs required dependencies (`clsx`, `tailwind-merge`, `class-variance-authority`)

---

## 2. Component Installation

After initialization, install all essential components:

### Single Command (All at Once)

```bash
cd /Users/nick/claytime
npx shadcn@latest add button card input form label table dialog dropdown-menu avatar badge separator --yes
```

### Individual Commands (If You Prefer Step-by-Step)

```bash
# Core components
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add form
npx shadcn@latest add label

# Data display
npx shadcn@latest add table
npx shadcn@latest add badge

# Overlays & Navigation
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu

# Layout & Media
npx shadcn@latest add avatar
npx shadcn@latest add separator
```

### What Each Command Does

- **`--yes` flag**: Automatically accepts prompts (use for batch installation)
- Each command:
  - Copies component code to `src/components/ui/`
  - Installs required dependencies (Radix UI primitives)
  - Updates necessary imports

---

## 3. Brand Color Configuration

ClayTime brand colors are already configured in `src/app/globals.css`:

### Color Palette

| Color | Hex | OKLCH | Usage |
|-------|-----|-------|-------|
| **Primary** | `#3B82F6` | `oklch(0.6 0.18 250)` | Buttons, links, accents |
| **Secondary** | `#8B5CF6` | `oklch(0.65 0.17 285)` | Secondary actions, highlights |
| **Background** | White/Light Gray | `oklch(0.99 0 0)` | Page backgrounds |
| **Foreground** | Dark Gray | `oklch(0.2 0.01 0)` | Text content |

### Current Configuration

The colors are set via CSS variables in `globals.css`:

```css
:root {
  /* Primary: Professional Blue #3B82F6 */
  --primary: oklch(0.6 0.18 250);
  --primary-foreground: oklch(0.99 0 0);

  /* Secondary: Purple Accent #8B5CF6 */
  --secondary: oklch(0.65 0.17 285);
  --secondary-foreground: oklch(0.99 0 0);
}
```

### Customizing Colors

To change colors, edit `src/app/globals.css`:

1. **Light mode colors**: Update values in `:root`
2. **Dark mode colors**: Update values in `.dark`

You can use:
- **OKLCH format** (recommended): Better color manipulation
- **Hex colors**: Convert to OKLCH using online tools
- **RGB colors**: Convert to OKLCH

### Color Conversion Tools

- [OKLCH Color Picker](https://oklch.com/)
- [Color converter](https://www.w3schools.com/colors/colors_converter.asp)

---

## 4. Verification

### Test Page

A comprehensive test page is available at:

**URL**: `http://localhost:3001/test-shadcn`

### What the Test Page Shows

✅ **Buttons**: All variants (default, secondary, destructive, outline, ghost, link)  
✅ **Form Elements**: Input, Label, and disabled states  
✅ **Badges**: All badge variants  
✅ **Table**: Full data table with styling  
✅ **Dialog**: Modal dialog component  
✅ **Dropdown Menu**: Context menu with actions  
✅ **Avatar**: User profile picture component  
✅ **Color Palette**: Visual preview of brand colors  

### Manual Verification Steps

1. **Start dev server**:
   ```bash
   cd /Users/nick/claytime
   npm run dev
   ```

2. **Visit test page**:
   ```
   http://localhost:3001/test-shadcn
   ```

3. **Check each component**:
   - Click buttons to verify hover states
   - Test form inputs
   - Open dialog modal
   - Use dropdown menu
   - Verify colors match brand palette

### Expected Results

- ✅ All components render correctly
- ✅ Colors match ClayTime brand (#3B82F6 blue, #8B5CF6 purple)
- ✅ Hover states work
- ✅ Dark mode support (if enabled)
- ✅ Mobile responsive

---

## 📦 Installed Components Summary

| Component | Location | Dependencies |
|-----------|----------|--------------|
| Button | `src/components/ui/button.tsx` | `@radix-ui/react-slot` |
| Card | `src/components/ui/card.tsx` | None |
| Input | `src/components/ui/input.tsx` | None |
| Form | `src/components/ui/form.tsx` | `react-hook-form`, `@hookform/resolvers` |
| Label | `src/components/ui/label.tsx` | `@radix-ui/react-label` |
| Table | `src/components/ui/table.tsx` | None |
| Dialog | `src/components/ui/dialog.tsx` | `@radix-ui/react-dialog` |
| Dropdown Menu | `src/components/ui/dropdown-menu.tsx` | `@radix-ui/react-dropdown-menu` |
| Avatar | `src/components/ui/avatar.tsx` | `@radix-ui/react-avatar` |
| Badge | `src/components/ui/badge.tsx` | None |
| Separator | `src/components/ui/separator.tsx` | `@radix-ui/react-separator` |

---

## 🔧 Troubleshooting

### Issue: Components not styling correctly

**Solution**: Check that `globals.css` is imported in `src/app/layout.tsx`:
```tsx
import "./globals.css";
```

### Issue: Colors not applying

**Solution**: Verify CSS variables are set in `globals.css` and Tailwind is configured.

### Issue: Import errors

**Solution**: Check `tsconfig.json` has path aliases:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Issue: Type errors

**Solution**: Ensure all dependencies are installed:
```bash
npm install
```

---

## 📚 Next Steps

1. ✅ Components installed
2. ✅ Brand colors configured
3. ✅ Test page created
4. **Next**: Start using components in your pages!

### Example Usage

```tsx
import { Button } from "@/components/ui/button";

export default function MyPage() {
  return (
    <Button className="bg-primary">
      Click me
    </Button>
  );
}
```

---

## ✅ Checklist

- [x] shadcn/ui initialized
- [x] All essential components installed
- [x] Brand colors configured (#3B82F6 blue, #8B5CF6 purple)
- [x] Test page created at `/test-shadcn`
- [x] Components verified and working

**Status**: ✅ Complete! shadcn/ui is fully configured for ClayTime.

