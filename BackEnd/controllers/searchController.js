const caseService = require("../services/caseService");
const response = require("../utils/response");

exports.searchLandCases = async (req,res) => {

  try{

    const {village,survey} = req.query;

    if(!village || !survey){
      return res.status(400).json({message:"Village and survey required"});
    }

    const cases = await caseService.searchCases(village,survey);

    response.success(res,cases);

  }catch(err){
    response.error(res,err.message);
  }

};