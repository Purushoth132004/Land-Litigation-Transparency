const db = require("../config/db");

exports.getVillages = async (req, res) => {
  try {

    const query = `
      SELECT id, village_name, district, taluk
      FROM villages
      ORDER BY village_name
    `;

    const [rows] = await db.execute(query);

    res.json({
      success: true,
      data: rows
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};