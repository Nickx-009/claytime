# ClayTime Project Structure

Complete folder structure and terminal commands to create all directories and placeholder files.

## Complete Folder Structure

```
claytime/
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── features/
│   │   │   │   └── page.tsx
│   │   │   └── pricing/
│   │   │       └── page.tsx
│   │   ├── (app)/
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── candidates/
│   │   │   │   └── page.tsx
│   │   │   ├── roles/
│   │   │   │   └── page.tsx
│   │   │   └── scheduling/
│   │   │       └── page.tsx
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── signup/
│   │   │       └── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   │   └── (shadcn/ui components go here)
│   │   ├── marketing/
│   │   │   ├── navbar.tsx
│   │   │   └── footer.tsx
│   │   └── app/
│   │       ├── sidebar.tsx
│   │       └── header.tsx
│   ├── lib/
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── public/
├── .env.example
├── components.json
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## Terminal Commands to Create Structure

Run these commands from your project root (`/Users/nick/claytime`):

```bash
# Navigate to project root
cd /Users/nick/claytime

# Create route group directories
mkdir -p src/app/\(marketing\)
mkdir -p src/app/\(marketing\)/features
mkdir -p src/app/\(marketing\)/pricing
mkdir -p src/app/\(app\)
mkdir -p src/app/\(app\)/dashboard
mkdir -p src/app/\(app\)/candidates
mkdir -p src/app/\(app\)/roles
mkdir -p src/app/\(app\)/scheduling
mkdir -p src/app/\(auth\)
mkdir -p src/app/\(auth\)/login
mkdir -p src/app/\(auth\)/signup

# Create component directories
mkdir -p src/components/ui
mkdir -p src/components/marketing
mkdir -p src/components/app

# Create utility and type directories
mkdir -p src/lib
mkdir -p src/types

# Create placeholder files for route groups
touch src/app/\(marketing\)/layout.tsx
touch src/app/\(marketing\)/page.tsx
touch src/app/\(marketing\)/features/page.tsx
touch src/app/\(marketing\)/pricing/page.tsx

touch src/app/\(app\)/layout.tsx
touch src/app/\(app\)/dashboard/page.tsx
touch src/app/\(app\)/candidates/page.tsx
touch src/app/\(app\)/roles/page.tsx
touch src/app/\(app\)/scheduling/page.tsx

touch src/app/\(auth\)/layout.tsx
touch src/app/\(auth\)/login/page.tsx
touch src/app/\(auth\)/signup/page.tsx

# Create component placeholder files
touch src/components/marketing/navbar.tsx
touch src/components/marketing/footer.tsx
touch src/components/app/sidebar.tsx
touch src/components/app/header.tsx

# Create utility and type files
touch src/lib/utils.ts
touch src/types/index.ts

# Verify structure was created
echo "✅ Structure created! Verify with:"
echo "tree src -L 4 -I 'node_modules'"
```

## Alternative: Single Command Block

If you want to run everything at once, copy and paste this entire block:

```bash
cd /Users/nick/claytime && \
mkdir -p src/app/\(marketing\)/{features,pricing} && \
mkdir -p src/app/\(app\)/{dashboard,candidates,roles,scheduling} && \
mkdir -p src/app/\(auth\)/{login,signup} && \
mkdir -p src/components/{ui,marketing,app} && \
mkdir -p src/lib src/types && \
touch src/app/\(marketing\)/{layout.tsx,page.tsx,features/page.tsx,pricing/page.tsx} && \
touch src/app/\(app\)/{layout.tsx,dashboard/page.tsx,candidates/page.tsx,roles/page.tsx,scheduling/page.tsx} && \
touch src/app/\(auth\)/{layout.tsx,login/page.tsx,signup/page.tsx} && \
touch src/components/marketing/{navbar.tsx,footer.tsx} && \
touch src/components/app/{sidebar.tsx,header.tsx} && \
touch src/lib/utils.ts && \
touch src/types/index.ts && \
echo "✅ All directories and placeholder files created!"
```

## Verification Command

After running the commands, verify the structure:

```bash
# View directory tree (if tree command is available)
tree src -L 4 -I 'node_modules|.next'

# Or use find command
find src -type f -name "*.tsx" -o -name "*.ts" | sort

# Or list directories
find src -type d | sort
```

## Notes

1. **Route Groups**: Directories with parentheses like `(marketing)`, `(app)`, and `(auth)` are Next.js route groups - they don't appear in the URL but help organize routes.

2. **shadcn/ui Components**: Components in `src/components/ui/` are managed by shadcn/ui CLI. Don't manually create these - use `npx shadcn@latest add [component-name]` instead.

3. **File Naming**: Next.js App Router uses:
   - `layout.tsx` for shared layouts
   - `page.tsx` for route pages
   - `globals.css` for global styles

## Current Status

✅ This structure already exists in your project with full implementations, not placeholders!

