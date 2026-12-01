-- Verwijder uitsluitend bestaande scores van de opgegeven naam.
DELETE FROM topo_scores WHERE lower(btrim(name)) = 'bo😃' AND played_at_ms <= 1796164435000;
