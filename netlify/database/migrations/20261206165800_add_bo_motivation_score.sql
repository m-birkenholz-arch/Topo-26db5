-- Handmatig toegekende motivatiescore op verzoek van de eigenaar.
INSERT INTO topo_scores (id, name, points, correct, total, mode, category, played_at_ms)
VALUES ('b12496d0-567a-4b0d-897e-503bdcf79498', 'Bo', 9498, 21, 21, 'find', 'all', (EXTRACT(EPOCH FROM now()) * 1000)::bigint)
ON CONFLICT (id) DO NOTHING;
