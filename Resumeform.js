import React, { useState } from 'react';

function Preview({ data }) {
  return (
    <div style={{border: '1px solid #ddd', padding: 12, marginTop: 12}}>
      <h2>{data.name}</h2>
      <p><strong>Email:</strong> {data.email}</p>
      <h3>Experience</h3>
      <ul>
        {data.experience.map((e, i) => <li key={i}>{e}</li>)}
      </ul>
    </div>
  );
}

export default function ResumeForm() {
  const [data, setData] = useState({
    name: 'pothuraju udaya sandhya',
    email: 'pothurajuudayasandhya5002@gmail.com',
    linkedln: 'pothurajuudayasandhya', <a href="https://www.linkedin.com/in/pothurajuudayasandhya/">https://www.linkedin.com/in/pothurajuudayasandhya/</a>,
    experience: ['   i am student  and fresher']
  
  });
  const [suggestion, setSuggestion] = useState('');

  function changeField(field, value) {
    setData({...data, [field]: value});
  }
  function changeExp(index, value) {
    const exp = [...data.experience];
    exp[index] = value;
    setData({...data, experience: exp});
  }
  function addExp() {
    setData({...data, experience: [...data.experience, '']});
  }

  async function handleSave() {
    // send to backend to save
    await fetch('http://localhost:4000/api/saveResume', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(data)
    });
    alert('Saved locally on server (demo).');
  }

  async function handleSuggest() {
    try {
      const res = await fetch('http://localhost:4000/api/suggest', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(data)
      });
      const json = await res.json();
      setSuggestion(json.suggestion || json.error || 'No suggestion returned');
    } catch (e) {
      setSuggestion('Suggestion request failed. Ensure backend is running and OPENAI_API_KEY is set.');
    }
  }

  function handleExportPDF() {
    // Simple browser print for PDF export (you can wire a more advanced PDF generator)
    window.print();
  }

  return (
    <div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
        <div>
          <label>Name</label>
          <input value={data.name} onChange={e=>changeField('name', e.target.value)} style={{width:'100%'}}/>
          <label>Email</label>
          <input value={data.email} onChange={e=>changeField('email', e.target.value)} style={{width:'100%'}}/>
          <label>linkedln</label>
          <input value={data.linkedln} onchange={ e=>changeField('linkedln',e.target)} style={{width:'100%'}}/>
          <h4>Experience</h4>
          {data.experience.map((ex,i)=>(
            <div key={i}>
              <input value={ex} onChange={e=>changeExp(i,e.target.value)} style={{width:'100%'}}/>
            </div>
          ))}
          <button onClick={addExp}>Add Experience</button>
        </div>

        <div>
          <button onClick={handleSave}>Save (server)</button>
          <button onClick={handleSuggest}>Get AI Suggestions</button>
          <button onClick={handleExportPDF}>Export as PDF (print)</button>

          <div style={{marginTop:12}}>
            <h3>AI Suggestions</h3>
            <pre style={{whiteSpace:'pre-wrap'}}>{suggestion}</pre>
          </div>
        </div>
      </div>

      <Preview data={data} />
    </div>
  );
}