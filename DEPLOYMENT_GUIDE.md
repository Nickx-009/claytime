# ClayTime Deployment Guide

Complete step-by-step guide for committing to Git and deploying to Vercel.

---

## TASK 1: Git Setup & Commit

### Step 1: Check Git Status

```bash
cd /Users/nick/claytime
git status
```

**What this does**: Shows which files are modified, staged, or untracked.

**Expected output**: You should see all the files we created (components, pages, etc.)

---

### Step 2: Add All Files

```bash
git add .
```

**What this does**: Stages all modified and new files for commit.

**Alternative** (if you want to be selective):
```bash
git add src/
git add components.json
git add package.json
git add .env.example
# etc.
```

---

### Step 3: Commit with Message

```bash
git commit -m "Complete ClayTime MVP UI - marketing site, auth pages, and full app interface"
```

**What this does**: Creates a commit with all staged files and a descriptive message.

**Expected output**: 
```
[main (or master) <commit-hash>] Complete ClayTime MVP UI...
 X files changed, Y insertions(+)
```

---

### Step 4: First-Time Git Setup (If Needed)

If this is your **first commit** or you need to set up the repository:

#### Option A: Create New GitHub Repository

1. **Go to GitHub**: https://github.com/new
2. **Repository name**: `claytime`
3. **Visibility**: Private or Public (your choice)
4. **DO NOT** initialize with README, .gitignore, or license (we already have files)
5. Click "Create repository"

#### Option B: Initialize Git (If Not Already Done)

```bash
cd /Users/nick/claytime

# Initialize git (if not already done)
git init

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/claytime.git

# Or if using SSH:
git remote add origin git@github.com:YOUR_USERNAME/claytime.git
```

#### Push to GitHub

```bash
# Set main branch (if using master, replace with master)
git branch -M main

# Push to GitHub
git push -u origin main
```

**What this does**: 
- Renames branch to `main` (if needed)
- Pushes your commits to GitHub
- Sets up tracking so future pushes are easier

**If prompted for credentials**:
- Use a Personal Access Token (not password)
- Generate one at: https://github.com/settings/tokens
- Or use GitHub CLI: `gh auth login`

---

## TASK 2: Vercel Deployment

### Method: Vercel CLI (Recommended - Fastest)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

**What this does**: Installs Vercel CLI globally so you can use `vercel` command anywhere.

**Note**: You might need `sudo` on Mac/Linux:
```bash
sudo npm install -g vercel
```

---

### Step 2: Login to Vercel

```bash
vercel login
```

**What this does**: Opens browser to authenticate with Vercel account.

**Options**:
- **Email**: Enter your email, check inbox for magic link
- **GitHub**: Click "Continue with GitHub" (recommended)
- **GitLab/Bitbucket**: Other options available

**Expected output**: 
```
Vercel CLI 32.x.x
? Log in to Vercel (Use arrow keys)
> Continue with GitHub
  Continue with Email
  Continue with GitLab
  Continue with Bitbucket
```

---

### Step 3: Deploy to Vercel

```bash
cd /Users/nick/claytime
vercel
```

**What this does**: Starts the deployment process.

---

### Step 4: Answer Deployment Prompts

You'll see these prompts (answer as shown):

```
? Set up and deploy "~/claytime"? [Y/n] 
→ **Answer: Y** (or just press Enter)

? Which scope do you want to deploy to?
→ **Select your account** (usually just one option)

? Link to existing project? [y/N]
→ **Answer: N** (this is a new project)

? What's your project's name? [claytime]
→ **Answer: claytime** (or press Enter for default)

? In which directory is your code located? [./]
→ **Answer: ./** (or press Enter for current directory)

? Want to override the settings? [y/N]
→ **Answer: N** (use defaults)
```

**What happens next**:
- Vercel detects Next.js automatically
- Installs dependencies
- Builds your project
- Deploys to a preview URL

**Expected output**:
```
🔍  Inspect: https://vercel.com/your-username/claytime/...
✅  Production: https://claytime-xxx.vercel.app [copied to clipboard]
```

---

### Step 5: Deploy to Production

After the initial deployment (which creates a preview), deploy to production:

```bash
vercel --prod
```

**What this does**: 
- Deploys to your production domain
- Usually: `https://claytime.vercel.app` or your custom domain

**Note**: First deployment might already be production if it's a new project.

---

### Step 6: View Deployment

#### Check Deployment Status

```bash
vercel ls
```

**What this does**: Lists all your deployments with URLs and status.

#### Open Deployment in Browser

```bash
vercel open
```

**What this does**: Opens your latest deployment in the browser.

---

### Step 7: Add Custom Domain (Optional)

#### Via Vercel Dashboard (Recommended)

1. Go to: https://vercel.com/dashboard
2. Click on your `claytime` project
3. Go to **Settings** → **Domains**
4. Click **Add Domain**
5. Enter your domain (e.g., `claytime.com`)
6. Follow DNS configuration instructions

#### Via CLI

```bash
vercel domains add yourdomain.com
```

**What this does**: Adds a custom domain to your project.

**DNS Setup**: Vercel will provide DNS records to add to your domain registrar.

---

## Post-Deployment Checklist

### ✅ Testing Your Live Site

1. **Visit the URL**
   - Production URL: `https://claytime-xxx.vercel.app`
   - Or your custom domain if configured

2. **Test Homepage**
   - ✅ Loads correctly
   - ✅ Hero section visible
   - ✅ Waitlist form displays
   - ✅ Features section visible

3. **Test Navigation**
   - ✅ Click "Features" → Should load features page
   - ✅ Click "Pricing" → Should load pricing page
   - ✅ Click "Log in" → Should load login page
   - ✅ Click "Get Started" → Should load signup page

4. **Test App Pages** (if accessible)
   - ✅ Visit `/dashboard` → Should show dashboard
   - ✅ Visit `/roles` → Should show roles page
   - ✅ Visit `/candidates` → Should show candidates page
   - ✅ Visit `/scheduling` → Should show scheduling page

5. **Test Mobile View**
   - ✅ Open browser DevTools (F12)
   - ✅ Toggle device toolbar (Cmd+Shift+M)
   - ✅ Test responsive layout
   - ✅ Test mobile menu (if applicable)

6. **Check Console**
   - ✅ Open DevTools Console (F12)
   - ✅ Should see no errors
   - ✅ Should see no hydration warnings
   - ✅ Check Network tab for failed requests

---

## Environment Variables Setup

### Important: Set Environment Variables in Vercel

Your `.env.example` has placeholders. Set real values in Vercel:

1. **Go to Vercel Dashboard**
   - https://vercel.com/dashboard
   - Click on `claytime` project
   - Go to **Settings** → **Environment Variables**

2. **Add Variables**:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_actual_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_actual_service_role_key
   ```

3. **Redeploy**:
   ```bash
   vercel --prod
   ```

**What this does**: Makes environment variables available to your app in production.

---

## Common Commands Reference

### Git Commands
```bash
# Check status
git status

# Add files
git add .

# Commit
git commit -m "Your message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main
```

### Vercel Commands
```bash
# Deploy (preview)
vercel

# Deploy to production
vercel --prod

# List deployments
vercel ls

# View logs
vercel logs

# Open project in browser
vercel open

# Remove deployment
vercel remove

# Link to existing project
vercel link
```

---

## Troubleshooting

### Issue: Git push fails with authentication error

**Solution**: Use Personal Access Token
1. Go to: https://github.com/settings/tokens
2. Generate new token (classic)
3. Use token as password when pushing

### Issue: Vercel build fails

**Solution**: Check build logs
```bash
vercel logs
```

Common issues:
- Missing environment variables
- Build errors in code
- Dependency issues

### Issue: Site shows 404 errors

**Solution**: 
- Check that all routes are properly set up
- Verify Next.js App Router structure
- Check Vercel project settings

### Issue: Environment variables not working

**Solution**:
- Make sure variables are set in Vercel dashboard
- Redeploy after adding variables: `vercel --prod`
- Check variable names match exactly (case-sensitive)

---

## Next Steps After Deployment

1. ✅ **Set up Supabase**
   - Create Supabase project
   - Add environment variables to Vercel
   - Redeploy

2. ✅ **Configure Custom Domain**
   - Add domain in Vercel dashboard
   - Update DNS records
   - Wait for propagation

3. ✅ **Set up Analytics** (Optional)
   - Add Vercel Analytics
   - Or integrate Google Analytics

4. ✅ **Monitor Performance**
   - Check Vercel dashboard for metrics
   - Monitor error rates
   - Check build times

---

## Quick Start Commands (Copy-Paste)

```bash
# Navigate to project
cd /Users/nick/claytime

# Git setup
git status
git add .
git commit -m "Complete ClayTime MVP UI - marketing site, auth pages, and full app interface"

# If first time, add remote and push:
# git remote add origin https://github.com/YOUR_USERNAME/claytime.git
# git push -u origin main

# Vercel deployment
npm install -g vercel
vercel login
vercel
vercel --prod
```

---

## Status

✅ **Ready to Deploy**: All code is complete and tested
✅ **Build Status**: Compiles successfully
✅ **Git Ready**: Repository initialized
✅ **Vercel Ready**: Can deploy immediately

**Next**: Run the commands above to commit and deploy!

