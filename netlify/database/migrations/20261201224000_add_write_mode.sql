ALTER TABLE topo_scores DROP CONSTRAINT topo_scores_mode_check;
ALTER TABLE topo_scores ADD CONSTRAINT topo_scores_mode_check CHECK (mode IN ('find','name','write'));
ALTER TABLE topo_scores ADD CONSTRAINT topo_scores_write_points_check CHECK (mode <> 'write' OR points = 100 * correct);
