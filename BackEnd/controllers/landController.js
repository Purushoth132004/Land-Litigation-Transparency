const db = require("../config/db");

exports.addLandParcel = async (req, res) => {
  try {

    const { village_id, survey_number, area } = req.body;

    const query = `
      INSERT INTO land_parcels
      (village_id, survey_number, area)
      VALUES (?, ?, ?)
    `;

    const [result] = await db.execute(query, [
      village_id,
      survey_number,
      area
    ]);

    res.json({
      success: true,
      landParcelId: result.insertId
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getLandParcels = async (req, res) => {
  try {

    const { village } = req.query;

    const query = `
      SELECT l.id, l.survey_number, l.area, v.village_name
      FROM land_parcels l
      JOIN villages v ON v.id = l.village_id
      WHERE v.village_name = ?
    `;

    const [rows] = await db.execute(query, [village]);

    res.json(rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getLandById = async (req, res) => {
  try {

    const id = req.params.id;

    const query = `
      SELECT survey_number, area,
      ST_AsGeoJSON(boundary) AS boundary
      FROM land_parcels
      WHERE id = ?
    `;

    const [rows] = await db.execute(query, [id]);

    res.json(rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};