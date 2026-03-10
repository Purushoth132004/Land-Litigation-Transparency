const db = require("../config/db");

exports.searchCases = async (village, survey) => {

  const query = `
  SELECT c.case_number, c.court, c.status, c.case_type
  FROM court_cases c
  JOIN case_land_mapping m ON c.id = m.case_id
  JOIN land_parcels l ON l.id = m.land_parcel_id
  JOIN villages v ON v.id = l.village_id
  WHERE v.village_name = ?
  AND l.survey_number = ?
  `;

  const [rows] = await db.execute(query,[village,survey]);

  return rows;
};