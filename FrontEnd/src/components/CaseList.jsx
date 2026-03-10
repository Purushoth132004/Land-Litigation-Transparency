export default function CaseList({ cases }) {

  if(!cases || cases.length === 0)
    return <p className="mt-4">No litigation found</p>;

  return (
    <div className="mt-4">

      <h2 className="font-bold text-lg mb-2">
        Court Cases
      </h2>

      {cases.map((c,i)=>(
        <div key={i} className="border p-3 mb-2 rounded">

          <p><b>Case:</b> {c.case_number}</p>
          <p><b>Court:</b> {c.court}</p>
          <p><b>Status:</b> {c.status}</p>

        </div>
      ))}

    </div>
  );
}