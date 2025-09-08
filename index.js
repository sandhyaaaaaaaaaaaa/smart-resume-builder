import React from 'react';
import ReactDOM from 'react-dom/client';
import ResumeForm from './ResumeForm';

function App() {
  return (
    <div className="p-6">
      <h1 style={{fontFamily: 'Arial'}}>Smart Resume Builder (Starter)</h1>
      <ResumeForm />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);