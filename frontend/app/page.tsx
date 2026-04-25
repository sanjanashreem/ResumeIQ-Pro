"use client";
import { useState } from 'react';

export default function ResumeIQ() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first!");
    
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://127.0.0.1:8000/analyze', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error uploading:", error);
      alert("Backend not running! Make sure python3 main.py is active.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ backgroundColor: '#080b10', color: '#e2e8f0', minHeight: '100vh', padding: '40px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '42px', color: '#63b3ed' }}>RESUMEIQ <span style={{ color: '#4fd1c5' }}>PRO</span></h1>
        <p style={{ color: '#94a3b8', marginBottom: '30px' }}>Upload your resume to trigger the AI Intelligence Analysis.</p>

        {/* UPLOAD BOX */}
        <div style={{ border: '2px dashed #1a2438', padding: '40px', borderRadius: '16px', textAlign: 'center', backgroundColor: '#0e1420' }}>
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} style={{ marginBottom: '20px' }} />
          <br />
          <button 
            onClick={handleUpload}
            disabled={loading}
            style={{ backgroundColor: '#63b3ed', color: '#080b10', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
          >
            {loading ? "AI is Analyzing..." : "Run AI Analysis →"}
          </button>
        </div>

        {/* RESULTS SECTION */}
        {result && (
          <div style={{ marginTop: '40px' }}>
            {/* SCORE BOXES */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ padding: '20px', backgroundColor: '#141c2e', borderRadius: '12px', border: '1px solid #1a2438' }}>
                <p style={{ color: '#64748b', fontSize: '12px' }}>ATS SCORE</p>
                <h2 style={{ fontSize: '48px', color: '#63b3ed' }}>{result.ats_score}/100</h2>
              </div>
              <div style={{ padding: '20px', backgroundColor: '#141c2e', borderRadius: '12px', border: '1px solid #1a2438' }}>
                <p style={{ color: '#64748b', fontSize: '12px' }}>HIRE PROBABILITY</p>
                <h2 style={{ fontSize: '48px', color: '#68d391' }}>{result.hire_probability}%</h2>
              </div>
            </div>

            {/* STRENGTHS AND GAPS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
              <div style={{ padding: '20px', backgroundColor: '#0e1420', borderRadius: '12px', border: '1px solid #1a2438' }}>
                <h4 style={{ color: '#68d391', marginBottom: '10px' }}>✅ Strengths</h4>
                <ul style={{ fontSize: '14px', color: '#94a3b8', paddingLeft: '20px' }}>
                  {result.strengths.map((s: string, i: number) => <li key={i} style={{ marginBottom: '8px' }}>{s}</li>)}
                </ul>
              </div>
              <div style={{ padding: '20px', backgroundColor: '#0e1420', borderRadius: '12px', border: '1px solid #1a2438' }}>
                <h4 style={{ color: '#fc8181', marginBottom: '10px' }}>⚠️ Gaps</h4>
                <ul style={{ fontSize: '14px', color: '#94a3b8', paddingLeft: '20px' }}>
                  {result.gaps.map((g: string, i: number) => <li key={i} style={{ marginBottom: '8px' }}>{g}</li>)}
                </ul>
              </div>
            </div>
            
            {/* AI VERDICT */}
            <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#0e1420', borderRadius: '12px' }}>
              <h3 style={{ color: '#4fd1c5' }}>AI Verdict</h3>
              <p style={{ lineHeight: '1.6', color: '#94a3b8' }}>{result.verdict}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}