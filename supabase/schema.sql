-- ============================================================================
-- QuizMaster AI — Supabase Database Schema
-- Copy and paste this SQL into your Supabase Dashboard -> SQL Editor -> Run
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.quiz_results (
  id TEXT PRIMARY KEY,
  user_id UUID NULL,
  player_name TEXT NOT NULL,
  player_email TEXT NULL,
  category TEXT NOT NULL,
  category_title TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  time_taken INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.quiz_results ENABLE ROW LEVEL SECURITY;

-- Allow everyone to view the leaderboard
DROP POLICY IF EXISTS "Public read quiz_results" ON public.quiz_results;
CREATE POLICY "Public read quiz_results"
  ON public.quiz_results
  FOR SELECT
  USING (true);

-- Allow players (authenticated or quick social login) to save quiz scores
DROP POLICY IF EXISTS "Public insert quiz_results" ON public.quiz_results;
CREATE POLICY "Public insert quiz_results"
  ON public.quiz_results
  FOR INSERT
  WITH CHECK (true);

-- Allow clearing leaderboard scores
DROP POLICY IF EXISTS "Public delete quiz_results" ON public.quiz_results;
CREATE POLICY "Public delete quiz_results"
  ON public.quiz_results
  FOR DELETE
  USING (true);

