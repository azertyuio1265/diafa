# Supabase Setup Guide - Diyafa Platform

## Overview

Diyafa is now fully integrated with **Supabase PostgreSQL** for seamless database management. This guide walks you through setting up and deploying Supabase.

---

## Step 1: Create Supabase Project

### 1.1 Go to Supabase Console
- Visit: https://supabase.com
- Click "Sign In" or "Start Your Project"
- Create a new account or sign in with GitHub

### 1.2 Create New Project
- Click "New Project"
- Enter project details:
  - **Name**: `diyafa` (or your preferred name)
  - **Database Password**: Create a strong password
  - **Region**: Choose closest to your location
  - **Pricing Plan**: Select "Free" or "Pro"
- Click "Create new project"

### 1.3 Wait for Initialization
- Project initialization takes 1-2 minutes
- You'll see a setup wizard when ready

---

## Step 2: Get Connection Credentials

### 2.1 Find Your Credentials
1. Go to **Settings** → **Database** → **Connection Info**
2. You'll see:
   ```
   Host: [project-id].supabase.co
   Database: postgres
   User: postgres
   Password: [your-password]
   Port: 5432
   ```

### 2.2 Find API Keys
1. Go to **Settings** → **API**
2. Copy these keys:
   - **Project URL**: `https://[project-id].supabase.co`
   - **anon (public) key**: Used in frontend
   - **service_role (secret) key**: Used in backend

---

## Step 3: Create Database Tables

### 3.1 Using Supabase SQL Editor
1. Go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Paste and run this SQL:

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nom TEXT NOT NULL,
  prenom TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  telephone TEXT,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'client' CHECK (role IN ('client', 'owner', 'admin')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'blocked')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Establishments Table
CREATE TABLE establishments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  city TEXT NOT NULL,
  address TEXT,
  type TEXT NOT NULL CHECK (type IN ('hotel', 'motel', 'guesthouse', 'resort')),
  owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
  rating DECIMAL(3,2),
  price_per_night DECIMAL(10,2),
  image_url TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rooms Table
CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  establishment_id UUID NOT NULL REFERENCES establishments(id) ON DELETE CASCADE,
  number TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('single', 'double', 'suite', 'deluxe')),
  capacity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reservations Table
CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  room_id UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INTEGER NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Indexes
CREATE INDEX users_email_idx ON users(email);
CREATE INDEX establishments_owner_id_idx ON establishments(owner_id);
CREATE INDEX establishments_city_idx ON establishments(city);
CREATE INDEX rooms_establishment_id_idx ON rooms(establishment_id);
CREATE INDEX reservations_user_id_idx ON reservations(user_id);
CREATE INDEX reservations_room_id_idx ON reservations(room_id);
```

4. Click **Run** to execute

---

## Step 4: Configure Environment Variables

### 4.1 Update .env.local
```bash
cd frontend
cp .env.example .env.local
```

### 4.2 Add Supabase Keys
Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://[your-project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_KEY=eyJhbGc...
JWT_SECRET=your-random-secret-key
NODE_ENV=development
```

**Get the keys from:**
- Project URL: **Settings** → **General** → **Project URL**
- Anon Key: **Settings** → **API** → **Project API Keys** → `anon` (public)
- Service Key: **Settings** → **API** → **Project API Keys** → `service_role` (secret)

---

## Step 5: Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit: http://localhost:3000

---

## Step 6: Deploy to Vercel

### 6.1 Connect GitHub Repository
1. Go to https://vercel.com/dashboard
2. Click **Add New** → **Project**
3. Select **Import Git Repository**
4. Choose `diafa` repository

### 6.2 Configure Project
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `.next`

### 6.3 Add Environment Variables
In Vercel Dashboard:
1. Go to **Settings** → **Environment Variables**
2. Add:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://[your-project-id].supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
   SUPABASE_SERVICE_KEY=eyJhbGc...
   JWT_SECRET=your-production-secret-key
   NODE_ENV=production
   ```

### 6.4 Deploy
- Click **Deploy**
- Wait for deployment to complete
- Your app is now live! 🚀

---

## Step 7: Enable Row Level Security (RLS)

### 7.1 Understand RLS
Row Level Security restricts data access based on user roles. Essential for multi-tenant apps.

### 7.2 Configure RLS
1. Go to **Authentication** → **Policies**
2. For each table (users, establishments, etc.):
   - Click **New Policy**
   - Set permissions for SELECT, INSERT, UPDATE, DELETE

**Example: Users can only see their own data**
```sql
CREATE POLICY "Users can view own data"
ON users FOR SELECT
USING (auth.uid() = id);
```

---

## Step 8: Verify Setup

### 8.1 Test Connection
The app automatically tests Supabase connection on startup. Check logs for:
```
[Supabase] Connected successfully
```

### 8.2 Test API Routes
```bash
# Register new user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Ahmed",
    "prenom": "Ali",
    "email": "ahmed@example.com",
    "motDePasse": "password123",
    "role": "client"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ahmed@example.com",
    "motDePasse": "password123"
  }'

# Get establishments
curl http://localhost:3000/api/establishments
```

---

## Database Schema Reference

### users
```
id: UUID (Primary Key)
nom: TEXT (First Name)
prenom: TEXT (Last Name)
email: TEXT (Unique)
telephone: TEXT
password: TEXT (Hashed)
role: TEXT (client, owner, admin)
status: TEXT (active, blocked)
created_at: TIMESTAMPTZ
updated_at: TIMESTAMPTZ
```

### establishments
```
id: UUID (Primary Key)
name: TEXT
description: TEXT
city: TEXT
address: TEXT
type: TEXT (hotel, motel, guesthouse, resort)
owner_id: UUID (FK to users)
rating: DECIMAL
price_per_night: DECIMAL
image_url: TEXT
status: TEXT
created_at: TIMESTAMPTZ
updated_at: TIMESTAMPTZ
```

### rooms
```
id: UUID (Primary Key)
establishment_id: UUID (FK to establishments)
number: TEXT
type: TEXT (single, double, suite, deluxe)
capacity: INTEGER
price: DECIMAL
available: BOOLEAN
created_at: TIMESTAMPTZ
updated_at: TIMESTAMPTZ
```

### reservations
```
id: UUID (Primary Key)
user_id: UUID (FK to users)
room_id: UUID (FK to rooms)
check_in: DATE
check_out: DATE
guests: INTEGER
total_price: DECIMAL
status: TEXT (pending, confirmed, cancelled, completed)
created_at: TIMESTAMPTZ
updated_at: TIMESTAMPTZ
```

---

## Troubleshooting

### Issue: "Cannot connect to Supabase"
**Solution**:
- Verify credentials in .env.local
- Check Supabase project is active
- Test connection in SQL Editor first

### Issue: "Authentication error"
**Solution**:
- Regenerate API keys in Supabase Settings
- Update .env.local with new keys
- Restart dev server

### Issue: "Rows return as empty"
**Solution**:
- Check Row Level Security policies
- Verify user has correct permissions
- Use `service_role` key for admin operations

### Issue: "Connection timeout on Vercel"
**Solution**:
- Ensure Supabase project region matches Vercel region
- Check firewall/IP allowlisting
- Verify environment variables are set in Vercel

---

## Best Practices

1. **Always use .env files** - Never commit secrets to Git
2. **Enable RLS** - Enforce security at database level
3. **Backup regularly** - Use Supabase automatic backups
4. **Monitor usage** - Check project metrics in dashboard
5. **Use service role carefully** - Only for admin operations
6. **Soft deletes** - Consider adding `deleted_at` column instead of hard deletes

---

## Useful Supabase Resources

- Official Docs: https://supabase.com/docs
- API Reference: https://supabase.com/docs/reference/javascript
- Authentication: https://supabase.com/docs/guides/auth
- Realtime: https://supabase.com/docs/guides/realtime
- Storage: https://supabase.com/docs/guides/storage

---

## Next Steps

1. Test all API routes locally
2. Configure Row Level Security
3. Set up monitoring/logging
4. Deploy to Vercel
5. Test in production
6. Enable additional features (emails, webhooks, etc.)

Your Diyafa platform is now ready with Supabase! 🎉
