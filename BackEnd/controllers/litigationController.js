const db = require("../config/db");

exports.getLandLitigation = async (req, res) => {
  try {

    const { village, survey } = req.query;

    if (!village || !survey) {
      return res.status(400).json({
        success: false,
        message: "Village and survey number required"
      });
    }

    const query = `
      SELECT 
        v.village_name,
        l.id AS land_id,
        l.survey_number,
        l.area,
        ST_AsGeoJSON(l.boundary) AS boundary,
        c.case_number,
        c.court,
        c.case_type,
        c.status,
        c.parties,
        c.filed_date
      FROM land_parcels l
      JOIN villages v ON v.id = l.village_id
      LEFT JOIN case_land_mapping m ON l.id = m.land_parcel_id
      LEFT JOIN court_cases c ON c.id = m.case_id
      WHERE v.village_name = ?
      AND l.survey_number = ?
    `;

    const [rows] = await db.execute(query, [village, survey]);

    if (rows.length === 0) {
      return res.json({
        success: true,
        message: "No land parcel found",
        data: null
      });
    }


    let boundary = rows[0].boundary;

if (boundary && typeof boundary === "string") {
  boundary = JSON.parse(boundary);
}

    const land = {
      village: rows[0].village_name,
      survey_number: rows[0].survey_number,
      area: rows[0].area,
      boundary: boundary,
      cases: []
    };

    rows.forEach(row => {
      if (row.case_number) {
        land.cases.push({
          case_number: row.case_number,
          court: row.court,
          case_type: row.case_type,
          status: row.status,
          parties: row.parties,
          filed_date: row.filed_date
        });
      }
    });

    res.json({
      success: true,
      data: land
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};