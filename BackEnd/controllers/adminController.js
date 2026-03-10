const db = require("../config/db");

exports.addCase = async (req,res) => {

  try{

    const {case_number,court,case_type,status,parties,filed_date} = req.body;

    const query = `
    INSERT INTO court_cases
    (case_number,court,case_type,status,parties,filed_date)
    VALUES (?,?,?,?,?,?)
    `;

    const [result] = await db.execute(query,
      [case_number,court,case_type,status,parties,filed_date]
    );

    res.json({
      success:true,
      caseId:result.insertId
    });

  }catch(err){
    res.status(500).json({error:err.message});
  }

};


exports.mapCaseToLand = async (req, res) => {
  try {

    const { case_id, land_parcel_id } = req.body;

    const query = `
      INSERT INTO case_land_mapping (case_id, land_parcel_id)
      VALUES (?, ?)
    `;

    await db.execute(query, [case_id, land_parcel_id]);

    res.json({
      success: true,
      message: "Case mapped to land parcel"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};