import { useEffect, useState } from "react";
import { getVillages, searchLand } from "../services/api";

export default function SearchForm({ setResult }) {

  const [villages,setVillages] = useState([]);
  const [village,setVillage] = useState("");
  const [survey,setSurvey] = useState("");

  useEffect(()=>{
    getVillages().then(res=>{
      setVillages(res.data.data);
    });
  },[]);

  const handleSearch = async () => {
    const res = await searchLand(village,survey);
    setResult(res.data.data);
  };

  return (
    <div className="bg-white p-6 rounded shadow">

      <select
        className="border p-2 mr-2"
        onChange={(e)=>setVillage(e.target.value)}
      >
        <option>Select Village</option>
        {villages.map(v=>(
          <option key={v.id}>{v.village_name}</option>
        ))}
      </select>

      <input
        className="border p-2 mr-2"
        placeholder="Survey Number"
        onChange={(e)=>setSurvey(e.target.value)}
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={handleSearch}
      >
        Search
      </button>

    </div>
  );
}