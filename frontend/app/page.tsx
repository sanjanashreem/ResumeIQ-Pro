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
      const response = await fetch('http://127.0.0.1:8000/analyze', { method: 'POST', body: formData });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Backend error! Ensure python3 main.py is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ backgroundColor: '#080b10', color: '#e2e8f0', minHeight: '100vh', padding: '40px', fontFamily: '"Inter", sans-serif' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Header */}
        <header style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '48px', color: '#63b3ed', fontWeight: '800', letterSpacing: '-1px' }}>
            RESUMEIQ <span style={{ color: '#4fd1c5' }}>PRO</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '18px' }}>AI-Powered Professional Career Intelligence.</p>
        </header>

        {/* Upload Container */}
        <section style={{ border: '1px solid #1a2438', padding: '50px', borderRadius: '28px', textAlign: 'center', backgroundColor: '#0e1420', boxShadow: '0 20px 50px rgba(0,0,0,0.6)' }}>
          <div style={{ marginBottom: '25px' }}>
            <input 
              type="file" 
              onChange={(e) => setFile(e.target.files?.[0] || null)} 
              style={{ color: '#94a3b8', cursor: 'pointer' }} 
            />
          </div>
          <button 
            onClick={handleUpload}
            disabled={loading}
            className="analyze-btn"
            style={{ 
              backgroundColor: loading ? '#1a2438' : '#63b3ed', 
              color: '#080b10', 
              padding: '16px 40px', 
              borderRadius: '14px', 
              border: 'none', 
              fontWeight: '700', 
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer', 
              transition: 'all 0.3s ease',
              boxShadow: loading ? 'none' : '0 4px 14px 0 rgba(99, 179, 237, 0.39)'
            }}
          >
            {loading ? "AI is Thinking..." : "Analyze Professional Profile →"}
          </button>
        </section>

        {result && (
          <div style={{ marginTop: '50px', animation: 'fadeUp 0.8s ease-out' }}>
            
            {/* Score Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
               <ScoreCard title="ATS SCANNER" value={result.ats_score} color="#63b3ed" />
               <ScoreCard title="HIRE PROBABILITY" value={result.hire_probability} color="#68d391" />
            </div>

            {/* Analysis Breakdown */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginTop: '30px' }}>
                <ListCard title="✅ Key Strengths" items={result.strengths} color="#68d391" />
                <ListCard title="⚠️ Critical Gaps" items={result.gaps} color="#fc8181" />
            </div>

            {/* Recommendations & Verdict */}
            <div style={{ marginTop: '30px', animation: 'fadeUp 1s ease-out' }}>
              <div style={{ padding: '30px', backgroundColor: '#141c2e', borderRadius: '20px', borderLeft: '5px solid #4fd1c5', marginBottom: '20px' }}>
                  <h4 style={{ color: '#4fd1c5', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>🚀 Project Roadmap</h4>
                  <p style={{ color: '#e2e8f0', fontSize: '16px', lineHeight: '1.6' }}>
                    Based on your score, prioritizing <strong>LicenseHub</strong> and the <strong>Student Feedback System</strong> is recommended. Integrating <strong>Docker</strong> will bridge your top technical gap.
                  </p>
              </div>

              <div style={{ padding: '30px', backgroundColor: '#0e1420', borderRadius: '20px', border: '1px solid #1a2438' }}>
                  <h4 style={{ color: '#63b3ed', marginBottom: '12px' }}>🤖 AI Strategic Verdict</h4>
                  <p style={{ lineHeight: '1.8', color: '#94a3b8', fontStyle: 'italic', fontSize: '15px' }}>"{result.verdict}"</p>
              </div>
            </div>

          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .analyze-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.1);
        }
      `}</style>
    </main>
  );
}

/* Reusable Component for Score Cards */
function ScoreCard({ title, value, color }: any) {
  return (
    <div style={{ padding: '30px', backgroundColor: '#141c2e', borderRadius: '24px', border: `1px solid ${color}33`, boxShadow: `0 10px 30px ${color}11` }}>
      <p style={{ color: '#64748b', fontSize: '12px', fontWeight: '600', letterSpacing: '1.5px' }}>{title}</p>
      <h2 style={{ fontSize: '64px', color: color, margin: '10px 0', fontWeight: '800' }}>{value}%</h2>
      <div style={{ width: '100%', height: '8px', backgroundColor: '#080b10', borderRadius: '10px' }}>
          <div style={{ width: `${value}%`, height: '100%', backgroundColor: color, borderRadius: '10px', transition: 'width 1.5s ease-in-out' }}></div>
      </div>
    </div>
  );
}

/* Reusable Component for Lists */
function ListCard({ title, items, color }: any) {
  return (
    <div style={{ padding: '30px', backgroundColor: '#0e1420', borderRadius: '20px', border: '1px solid #1a2438' }}>
        <h4 style={{ color: color, marginBottom: '20px', fontWeight: '700' }}>{title}</h4>
        {items.map((item: string, i: number) => (
          <p key={i} style={{ color: '#94a3b8', fontSize: '15px', marginBottom: '12px', display: 'flex', gap: '10px' }}>
            <span style={{ color: color }}>•</span> {item}
          </p>
        ))}
    </div>
  );
}