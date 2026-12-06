-- Handmatig toegekende motivatiescore op verzoek van de eigenaar.
INSERT INTO topo_scores (id, name, points, correct, total, mode, category, played_at_ms)
VALUES ('a12496d0-567a-4b0d-897e-503bdcf79566', 'Michael', 9566, 21, 21, 'find', 'all', (EXTRACT(EPOCH FROM now()) * 1000)::bigint)
ON CONFLICT (id) DO NOTHING;
