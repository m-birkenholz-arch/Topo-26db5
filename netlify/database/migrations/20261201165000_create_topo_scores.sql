CREATE TABLE IF NOT EXISTS topo_scores (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 24),
  points INTEGER NOT NULL CHECK (points >= 0),
  correct INTEGER NOT NULL,
  total INTEGER NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('find','name')),
  category TEXT NOT NULL CHECK (category IN ('all','city','province','island','water')),
  played_at_ms BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (total = CASE category WHEN 'all' THEN 21 WHEN 'city' THEN 11 WHEN 'province' THEN 3 WHEN 'island' THEN 4 WHEN 'water' THEN 3 END),
  CHECK (correct BETWEEN 0 AND total),
  CHECK (points BETWEEN correct * 100 AND correct * 500)
);
CREATE INDEX IF NOT EXISTS topo_scores_rank_idx ON topo_scores (mode, category, points DESC, correct DESC, played_at_ms ASC);
