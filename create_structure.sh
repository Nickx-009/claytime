#!/bin/bash

# ClayTime Project Structure Creation Script
# Run from project root: bash create_structure.sh

set -e

echo "🚀 Creating ClayTime project structure..."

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

echo "✅ Structure created successfully!"
echo ""
echo "📁 Created directories:"
find src -type d | sort | sed 's|^|  |'
echo ""
echo "📄 Created placeholder files:"
find src -type f \( -name "*.tsx" -o -name "*.ts" \) | sort | sed 's|^|  |'
