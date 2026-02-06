import { createClient } from "@supabase/supabase-js";

// Client-side Supabase (uses anon key, respects RLS)
export function getSupabaseBrowser() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

// Server-side Supabase (uses service role, bypasses RLS)
export function getSupabaseServer() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

/*
  ============================================
  SUPABASE SETUP INSTRUCTIONS
  ============================================

  Run this SQL in your Supabase SQL Editor to create the required tables:

  -- Users table (extends Supabase auth)
  CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT,
    free_trips_used INTEGER DEFAULT 0,
    plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'single', 'monthly')),
    stripe_customer_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- Trips table
  CREATE TABLE public.trips (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id),
    title TEXT NOT NULL,
    region TEXT NOT NULL,
    narrative TEXT,
    places JSONB NOT NULL DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  -- Row Level Security
  ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
  ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;

  CREATE POLICY "Users can read own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

  CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

  CREATE POLICY "Users can read own trips"
    ON public.trips FOR SELECT
    USING (auth.uid() = user_id);

  CREATE POLICY "Users can insert own trips"
    ON public.trips FOR INSERT
    WITH CHECK (auth.uid() = user_id);

  -- Auto-create profile on signup
  CREATE OR REPLACE FUNCTION public.handle_new_user()
  RETURNS TRIGGER AS $$
  BEGIN
    INSERT INTO public.profiles (id, email)
    VALUES (NEW.id, NEW.email);
    RETURN NEW;
  END;
  $$ LANGUAGE plpgsql SECURITY DEFINER;

  CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

  -- Indexes
  CREATE INDEX idx_trips_user_id ON public.trips(user_id);
  CREATE INDEX idx_trips_created_at ON public.trips(created_at DESC);
*/
