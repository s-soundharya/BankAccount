"use client";
export default function Tab2({
  nomineeName,
  nominees,
  setNomineeName,
  setNominees,
  setTab,
  setError,
}: any)
{
  const addNominee = () => 
    {
    if (!nomineeName.trim()) 
    {
      setError("Nominee name cannot be empty");
      return;
    }

    setNominees([...nominees, { name: nomineeName }]);
    setNomineeName("");
    setError("");
  };
  
  const Edit = (index: number, value: string) => 
  {
    const updatedNominees = [...nominees];
    updatedNominees[index].name = value;
    setNominees(updatedNominees);
  };
  const Delete = (index: number) => 
  {
    const updatedNominees = nominees.filter (
      (_: any, i: number) => i !== index
      );
    setNominees(updatedNominees);
  };
 
  const validate = () => 
    {
    if (nominees.length === 0) 
    {
      setError("At least one nominee is required");
      return false;
    }
    setError("");
    return true;
  };
  return (
    <div>
      <h2 className="title">Add Nominee</h2>
      <input className="input" value={nomineeName} onChange={(e) => setNomineeName(e.target.value)}
      placeholder="Nominee Name" />

      <button className="button add" onClick={addNominee}>
        Add Nominee
      </button>

      <div className="nominee-list">
        {
            nominees.map((nom: any, index: number) => (
            <div key={index} className="nominee-item">
          
            <input className="nominee-input" value={nom.name} onChange={(e) => Edit(index, e.target.value)}/>

            <button className="delete-btn" onClick={() => Delete(index)}>Delete</button>
          </div>
        ))}
   
      </div>

      <div className="nav-buttons">
        <button className="button previous" onClick={() => setTab(1)}>
          Previous
        </button>
        <button
          className="button next"
          onClick={() => 
          {
            if (validate()) setTab(3);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
