-- ============================================================
-- Cards App – Sjoelen statistics
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

CREATE TABLE IF NOT EXISTS sjoelen_games (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  rounds     INT         NOT NULL,              -- turns per player
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE sjoelen_games ENABLE ROW LEVEL SECURITY;
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename='sjoelen_games' AND policyname='Allow all'
  ) THEN
    CREATE POLICY "Allow all" ON sjoelen_games FOR ALL USING (true) WITH CHECK (true);
  END IF;
END $$;
GRANT SELECT, INSERT, UPDATE, DELETE ON sjoelen_games TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON sjoelen_games TO authenticated;

CREATE TABLE IF NOT EXISTS sjoelen_players (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  sjoelen_game_id UUID        NOT NULL REFERENCES sjoelen_games(id) ON DELETE CASCADE,
  player_id       TEXT        NOT NULL,
  player_name     TEXT        NOT NULL,
  is_winner       BOOLEAN     NOT NULL DEFAULT FALSE,  -- tied top scores are all winners
  total_score     INT         NOT NULL DEFAULT 0,
  rounds_played   INT         NOT NULL DEFAULT 0,
  best_round      INT         NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE sjoelen_players ENABLE ROW LEVEL SECURITY;
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename='sjoelen_players' AND policyname='Allow all'
  ) THEN
    CREATE POLICY "Allow all" ON sjoelen_players FOR ALL USING (true) WITH CHECK (true);
  END IF;
END $$;
GRANT SELECT, INSERT, UPDATE, DELETE ON sjoelen_players TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON sjoelen_players TO authenticated;

CREATE INDEX IF NOT EXISTS sjoelen_players_player_id_idx ON sjoelen_players(player_id);

-- Stats are aggregated client-side:
--   games = count(*), wins = count(*) where is_winner,
--   avg. score = sum(total_score) / sum(rounds_played), best = max(best_round)
