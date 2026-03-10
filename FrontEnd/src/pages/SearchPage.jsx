import { useState } from "react";
import CaseList from "../components/CaseList";
import MapView from "../components/MapView";
import SearchForm from "../components/SearchForm";

export default function SearchPage(){

  const [result,setResult] = useState(null);

  return (
    <div className="p-8">

      <SearchForm setResult={setResult} />

      {result && (
        <div className="mt-6">

          <h2 className="text-xl font-bold">
            Survey: {result.survey_number}
          </h2>

          <p>Area: {result.area}</p>

          <CaseList cases={result.cases} />

          <MapView boundary={result.boundary} />

        </div>
      )}

    </div>
  );
}