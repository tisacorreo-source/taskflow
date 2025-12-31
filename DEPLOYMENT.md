# TaskFlow - Deployment Guide

This guide will walk you through deploying TaskFlow to production using Supabase and Vercel.

## Prerequisites

Before you begin, make sure you have:
- ✅ A GitHub account
- ✅ A Supabase account ([supabase.com](https://supabase.com))
- ✅ A Vercel account ([vercel.com](https://vercel.com))
- ✅ Your code pushed to GitHub (already done if you followed the setup)

## Step 1: Create Supabase Project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Click **"New Project"**
3. Fill in the details:
   - **Name**: `taskflow` (or your preferred name)
   - **Database Password**: Generate a strong password (save it somewhere safe)
   - **Region**: Choose the closest region to your users
   - **Plan**: Free tier is sufficient for getting started
4. Click **"Create new project"**
5. Wait for the project to initialize (30-60 seconds)

## Step 2: Set Up Database Schema

1. In your Supabase dashboard, click on **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Open the file `supabase-schema.sql` from your project
4. Copy and paste the entire contents into the SQL Editor
5. Click **"Run"** (or press Ctrl/Cmd + Enter)
6. You should see success messages for all tables, policies, and functions created

### Verify Database Setup

1. Click on **"Table Editor"** in the left sidebar
2. You should see 3 tables:
   - `profiles`
   - `categories`
   - `tasks`
3. Click on each table and verify the structure matches the schema

## Step 3: Get Supabase Credentials

1. In your Supabase dashboard, click on **"Project Settings"** (gear icon)
2. Click on **"API"** in the left menu
3. You'll need two values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: A long string starting with `eyJ...`

**Keep these values handy** - you'll need them for Vercel deployment.

## Step 4: Deploy to Vercel

### Method 1: Using Vercel Dashboard (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your GitHub account and find **"taskflow"**
4. Click **"Import"**
5. Configure your project:
   - **Framework Preset**: Next.js (should be auto-detected)
   - **Root Directory**: `./` (leave as default)
6. Click **"Environment Variables"**
7. Add the following variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL = https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJ...your-anon-key...
   ```
8. Click **"Deploy"**
9. Wait for deployment to complete (2-3 minutes)

### Method 2: Using Vercel CLI

If you have the Vercel CLI installed:

```bash
cd taskflow
vercel login
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - What's your project's name? taskflow
# - In which directory is your code located? ./

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
# Paste your Supabase URL

vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
# Paste your Supabase anon key

# Deploy to production
vercel --prod
```

## Step 5: Verify Deployment

1. Once deployment completes, Vercel will give you a production URL (e.g., `https://taskflow-xxxxx.vercel.app`)
2. Open the URL in your browser
3. Click **"Comenzar gratis"** or **"Signup"**
4. Create a test account
5. Verify that:
   - ✅ Signup works
   - ✅ You're redirected to the dashboard
   - ✅ Three default categories appear (Personal, Empresa, Hobby)
   - ✅ You can create a new task
   - ✅ You can complete a task
   - ✅ Stats update correctly
   - ✅ You can logout and login again

## Step 6: Test Row Level Security

1. Create a second test account (use a different email)
2. Create some tasks with the second account
3. Logout and login with the first account
4. Verify you CANNOT see the tasks from the second account
5. ✅ RLS is working correctly if you only see your own tasks

## Troubleshooting

### Build Fails

**Error**: `Cannot apply unknown utility class`
- **Solution**: Check that globals.css doesn't use `@apply` with Tailwind v4

**Error**: TypeScript compilation error
- **Solution**: Run `npm run build` locally first to catch errors

### Runtime Errors

**Error**: `supabaseUrl is required`
- **Solution**: Verify environment variables are set in Vercel
- Go to **Project Settings** > **Environment Variables**
- Make sure both `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set

**Error**: RLS policy prevents access
- **Solution**: Verify you ran the entire `supabase-schema.sql` script
- Check that policies exist: Supabase Dashboard > Authentication > Policies

### Database Connection Issues

**Error**: Unable to connect to database
- **Solution**: Check that your Supabase project is active
- Verify the Project URL in environment variables is correct

## Custom Domain (Optional)

1. In Vercel, go to **Project Settings** > **Domains**
2. Click **"Add"**
3. Enter your custom domain (e.g., `taskflow.yourdomain.com`)
4. Follow Vercel's instructions to configure DNS
5. Wait for SSL certificate to be issued (automatic)

## Performance Optimization

### Enable Caching

Vercel automatically caches static assets. For API routes, you can add caching headers:

```typescript
export const dynamic = 'force-static' // For static pages
export const revalidate = 60 // Revalidate every 60 seconds
```

### Monitor Performance

1. Go to Vercel Dashboard > **Analytics**
2. Monitor:
   - Page load times
   - Web Vitals (LCP, FID, CLS)
   - Traffic patterns

### Database Optimization

1. In Supabase, go to **Database** > **Extensions**
2. Enable **pg_stat_statements** for query performance monitoring
3. Monitor slow queries and add indexes if needed

## Security Checklist

Before going live, verify:

- ✅ Environment variables are not committed to Git
- ✅ RLS is enabled on all tables
- ✅ All policies are correctly configured
- ✅ HTTPS is enforced (Vercel does this automatically)
- ✅ Signup email confirmation is enabled (optional, in Supabase Auth settings)
- ✅ Rate limiting is enabled (Vercel Pro feature)

## Next Steps

### Enable Email Confirmations (Recommended)

1. In Supabase Dashboard, go to **Authentication** > **Settings**
2. Enable **"Confirm email"**
3. Configure email templates
4. Update signup flow to show "Check your email" message

### Set Up Monitoring

1. **Vercel Analytics**: Already included in deployment
2. **Sentry** (optional): For error tracking
3. **LogRocket** (optional): For session replay

### Add More Features

- Email notifications for due dates
- Recurring tasks
- Task collaboration
- File attachments
- Dark mode

## Support

If you encounter issues:
1. Check the [GitHub repository](https://github.com/tisacorreo-source/taskflow)
2. Review Vercel logs: Dashboard > **Deployments** > Click deployment > **Logs**
3. Check Supabase logs: Dashboard > **Logs**

---

**Deployment complete!** 🎉

Your TaskFlow application is now live and ready to use.
