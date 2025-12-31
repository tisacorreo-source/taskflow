# TaskFlow - Task Management SaaS

A modern, feature-rich task management application built with Next.js 16 and Supabase. TaskFlow helps you organize your work with categories, priorities, and real-time statistics.

![TaskFlow](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green?logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwind-css)

## Features

### Core Functionality
- **Task Management**: Create, edit, complete, and delete tasks with ease
- **Custom Categories**: Organize tasks into personalized categories with custom colors (16 color options)
- **Priority System**: Assign priorities (Alta, Media, Baja) to tasks for better organization
- **Due Dates**: Set due dates with visual indicators for overdue tasks
- **Filters**: Filter tasks by status, category, and priority
- **Dashboard Stats**: Real-time statistics (Active, Completed Today, Overdue, This Week)

### Technical Features
- **Authentication**: Secure email/password authentication via Supabase Auth
- **Row Level Security (RLS)**: Each user can only access their own data
- **Responsive Design**: Mobile-first approach with glass-effect UI
- **Real-time Updates**: Instant data synchronization
- **TypeScript**: Full type safety across the application
- **Form Validation**: Zod schemas for client and server-side validation

## Tech Stack

### Frontend
- **Next.js 16**: App Router with Server Components
- **TypeScript**: Strict mode for maximum type safety
- **Tailwind CSS**: Utility-first CSS with custom animations
- **React Hook Form**: Performant forms with Zod validation
- **Lucide React**: Modern icon library

### Backend
- **Supabase**: PostgreSQL database with built-in auth
- **Next.js API Routes**: Server-side endpoints with validation
- **Row Level Security**: Database-level security policies

### Architecture
- **Feature-First**: Modular architecture by feature
- **Server Components**: Optimized performance with SSR
- **Client Components**: Interactive UI where needed
- **Service Layer**: Centralized data access logic

## Project Structure

```
taskflow/
├── app/
│   ├── (auth)/              # Authentication pages (login, signup)
│   ├── (dashboard)/         # Protected dashboard pages
│   ├── api/                 # API routes (tasks, categories, stats)
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   └── globals.css          # Global styles
├── features/
│   ├── tasks/               # Task feature (components, services, hooks)
│   ├── categories/          # Category feature
│   └── dashboard/           # Dashboard stats feature
├── shared/
│   ├── components/ui/       # Reusable UI components
│   ├── lib/supabase/        # Supabase client/server helpers
│   ├── lib/validators.ts    # Zod schemas
│   └── types/               # TypeScript types
├── middleware.ts            # Auth middleware
└── supabase-schema.sql      # Database schema with RLS policies
```

## Getting Started

### Prerequisites
- Node.js 18+ or 24+ (recommended)
- npm or yarn
- A Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/tisacorreo-source/taskflow.git
   cd taskflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to **SQL Editor** and run the contents of `supabase-schema.sql`
   - This will create:
     - 3 tables: `profiles`, `categories`, `tasks`
     - 12 RLS policies for secure data access
     - 4 triggers for auto-generated data
     - Functions for default categories and profile creation

4. **Configure environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

   You can find these values in your Supabase project settings under **API**.

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

6. **Build for production**
   ```bash
   npm run build
   npm run start
   ```

## Database Schema

### Tables

#### `profiles`
- Stores user profile information
- Auto-created on signup
- RLS: Users can only view/update their own profile

#### `categories`
- User-defined task categories
- Each user gets 3 default categories: Personal, Empresa, Hobby
- Supports custom colors and ordering
- RLS: Full CRUD restricted to owner

#### `tasks`
- Task information with title, description, priority, due date
- Links to categories
- Tracks completion status and timestamps
- RLS: Full CRUD restricted to owner

### Automatic Features
- **Auto Profile Creation**: Profile created automatically on signup
- **Default Categories**: 3 categories auto-created for new users
- **Auto Timestamps**: `created_at`, `updated_at`, `completed_at` managed by triggers
- **Order Management**: Tasks and categories maintain custom order

## Deployment

### Deploy to Vercel

1. **Push to GitHub** (already done if you followed the setup)

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Deploy

3. **Verify deployment**
   - Test signup flow
   - Check that default categories are created
   - Verify RLS is working (users can't see each other's data)

## Security

- **Row Level Security (RLS)**: All database tables have RLS enabled
- **Server-side Validation**: Zod schemas on all API routes
- **Client-side Validation**: Forms validated before submission
- **Auth Middleware**: Protected routes redirect unauthenticated users
- **HTTPS Only**: All API communication encrypted
- **No Exposed Secrets**: Service role key not used in client

## Contributing

This project follows strict code quality standards:
- **Max 500 lines per file**: Keep files focused and maintainable
- **Max 50 lines per function**: Functions should do one thing well
- **TypeScript strict mode**: No `any` types allowed
- **Feature-first architecture**: Group by feature, not by layer
- **Comprehensive error handling**: All states (loading, error, empty) handled

## License

MIT License - feel free to use this project for learning or as a template for your own applications.

## Acknowledgments

🤖 **Generated with [Claude Code](https://claude.com/claude-code)**

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>

---

**Built with** ❤️ **using Next.js 16, Supabase, and TypeScript**
