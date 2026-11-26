-- Lost & Found Board: Apple-Inspired Database Schema
-- Run this in your Supabase SQL Editor

-- 1. Create Items Table
CREATE TABLE IF NOT EXISTS public.items (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL CHECK (type IN ('lost', 'found')),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    brand TEXT,
    model TEXT,
    color TEXT,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    coordinates JSONB DEFAULT '{"x": 50, "y": 50}',
    distance TEXT DEFAULT 'Nearby',
    date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    has_airtag BOOLEAN DEFAULT false,
    has_serial BOOLEAN DEFAULT false,
    serial_masked TEXT,
    reward TEXT,
    images TEXT[] DEFAULT '{}',
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'matched', 'reunited')),
    verification_question TEXT NOT NULL,
    contact_name TEXT,
    contact_email TEXT,
    contact_phone TEXT,
    timeline JSONB DEFAULT '[]',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Create Claims Table
CREATE TABLE IF NOT EXISTS public.claims (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    item_id TEXT REFERENCES public.items(id) ON DELETE CASCADE,
    claimant_name TEXT NOT NULL,
    claimant_contact TEXT NOT NULL,
    verification_answer TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.claims ENABLE ROW LEVEL SECURITY;

-- 4. Public Policies (Read, Create, Update status)
CREATE POLICY "Public items are viewable by everyone" 
ON public.items FOR SELECT USING (true);

CREATE POLICY "Anyone can report an item" 
ON public.items FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update item status" 
ON public.items FOR UPDATE USING (true);

CREATE POLICY "Anyone can submit a claim" 
ON public.claims FOR INSERT WITH CHECK (true);

CREATE POLICY "Claims are viewable by everyone" 
ON public.claims FOR SELECT USING (true);

-- 5. Indexes for fast geospatial & category searches
CREATE INDEX IF NOT EXISTS idx_items_type ON public.items(type);
CREATE INDEX IF NOT EXISTS idx_items_category ON public.items(category);
CREATE INDEX IF NOT EXISTS idx_items_status ON public.items(status);
CREATE INDEX IF NOT EXISTS idx_items_created_at ON public.items(created_at DESC);
