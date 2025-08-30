# 🚀 Supabase Integration Setup Guide

## 📋 Prerequisites

- Node.js installed
- BitPOS project setup complete
- Supabase account (free tier available)

## 🌟 Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" 
3. Sign in with GitHub/Google or create account
4. Click "New Project"
5. Choose your organization
6. Fill in:
   - **Name**: `bitpos` (or your preferred name)
   - **Database Password**: Strong password (save it!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free tier is sufficient for development

## ⚙️ Step 2: Get API Keys

1. After project creation, go to **Settings** → **API**
2. Find these values:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## 🔐 Step 3: Environment Variables

1. Copy the template file:
   ```bash
   cp .env.local.template .env.local
   ```

2. Edit `.env.local` and replace with your actual values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key-here
   ```

## 🗄️ Step 4: Database Schema Setup

Run this SQL in Supabase SQL Editor:

```sql
-- Enable Row Level Security
ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  phone TEXT,
  role TEXT CHECK (role IN ('admin', 'kasir', 'owner')) DEFAULT 'kasir',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own profile
CREATE POLICY "Users can read own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

-- Policy: Users can update their own profile
CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Function to handle profile creation
CREATE OR REPLACE FUNCTION handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, phone, role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'phone',
    COALESCE(NEW.raw_user_meta_data->>'role', 'kasir')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

## 📧 Step 5: Email Configuration

1. Go to **Authentication** → **Settings**
2. Under **SMTP Settings**, you can:
   - Use Supabase's built-in email (limited)
   - Configure your own SMTP (recommended for production)

For development, the default Supabase emails work fine.

## 🚦 Step 6: Test Authentication

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Go to `http://localhost:3001`

3. Try signing up with a real email address

4. Check your email for confirmation link

5. After confirmation, try logging in

## 🔍 Step 7: Verify Setup

### Check User Creation
1. Go to Supabase Dashboard → **Authentication** → **Users**
2. You should see your test user
3. Go to **Table Editor** → **profiles**  
4. Verify profile was created with metadata

### Test Login Flow
1. Login with your credentials
2. Should redirect to `/dashboard` (will show 404 for now)
3. Check browser console for any errors

## 🛠️ Troubleshooting

### Common Issues:

**1. "Invalid API key" error**
- Double-check your `.env.local` file
- Ensure no extra spaces in environment variables
- Restart your dev server after changing env vars

**2. Email confirmation not received**
- Check spam folder
- Verify email in Supabase Dashboard → Authentication → Settings
- For testing, you can manually confirm users in the dashboard

**3. "auth.users violates row-level security policy" error**
- Make sure you ran the database schema setup SQL
- Check that RLS policies are created correctly

**4. Signup works but profile not created**
- Verify the trigger function was created
- Check Supabase logs for any errors

## 📊 Next Steps

After successful setup:

1. ✅ Authentication works
2. ✅ User profiles created automatically  
3. ✅ Email confirmation flow
4. ⏳ Build dashboard (next phase)
5. ⏳ Add role-based access control
6. ⏳ Implement POS features

## 🔗 Useful Links

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Auth with Next.js](https://supabase.com/docs/guides/auth/server-side/nextjs)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)

---

**Need help?** Check the Supabase logs in your dashboard for detailed error messages.
