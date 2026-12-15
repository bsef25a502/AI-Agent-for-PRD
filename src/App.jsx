import { useState } from 'react';
import { inspectPrd } from './api.js';
//import { downloadExcel } from './exportExcel.js';
import './App.css';

const cls = (v) => 'r-' + String(v ?? '').trim().toLowerCase().replace(/\s+/g, '-');
const list = (a) => (Array.isArray(a) ? a : a ? [a] : []);

const CRITERIA = [
  ['completeness', 'Completeness'],
  ['clarity', 'Clarity'],
  ['unambiguity', 'Unambiguity'],
  ['consistency', 'Consistency'],
  ['testability', 'Testability'],
  ['feasibility', 'Feasibility'],
  ['atomicity', 'Atomicity'],
  ['traceability', 'Traceability'],
  ['correctness', 'Correctness'],
  ['verifiability', 'Verifiability'],
];

function scoreClass(score) {
  const n = Number(score);
  if (Number.isNaN(n)) return '';
  return n >= 7 ? 'r-good' : n >= 5 ? 'r-moderate' : 'r-poor';
}

function Badge({ value }) {
  return <span className={`badge ${cls(value)}`}>{value}</span>;
}

function ScoreRing({ score }) {
  const n = Number(score);
  const pct = Number.isNaN(n) ? 0 : Math.max(0, Math.min(10, n)) / 10;
  const r = 54;
  const c = 2 * Math.PI * r;
  return (
    <div className={`ring ${scoreClass(score)}`}>
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <circle className="ring-track" cx="64" cy="64" r={r} />
        <circle
          className="ring-fill"
          cx="64"
          cy="64"
          r={r}
          strokeDasharray={`${c * pct} ${c}`}
          transform="rotate(-90 64 64)"
        />
      </svg>
      <div className="ring-text">
        <strong>{score}</strong>
        <span>out of 10</span>
      </div>
    </div>
  );
}

export default function App() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  async function run(e) {
    e.preventDefault();
    if (!file) return;

    setStatus('loading');
    setError('');
    setResult(null);

    try {
      const response = await inspectPrd(file);

      console.log('Webhook Response:', response);

      const payload = Array.isArray(response)
        ? response[0]?.output
        : response?.output ?? response;

      if (!payload || typeof payload !== 'object') {
        throw new Error('Invalid response received from n8n.');
      }

      setResult(payload);
      setStatus('done');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong.');
      setStatus('error');
    }
  }

  const s = result?.summary ?? {};

  return (
    <div className="shell">
      <aside className="rail">
        <header className="brand">
          <div className="mark" aria-hidden="true">
            <i /><i /><i />
          </div>
          <h1>Redline</h1>
          <p>Upload a PRD and get a requirement quality report.</p>
        </header>

        <form className="upload" onSubmit={run}>
          <label className="drop">
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt,.md"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
            <span className="drop-title">{file ? file.name : 'Choose a document'}</span>
            <span className="drop-hint">PDF, Word, text or Markdown</span>
          </label>
          <button type="submit" disabled={!file || status === 'loading'}>
            {status === 'loading' ? 'Analyzing…' : 'Inspect document'}
          </button>
        </form>

        {result && (
          <nav className="jump" aria-label="Report sections">
            <a href="#overview">Overview</a>
            <a href="#requirements">Requirement inspection</a>
            <a href="#defects">Defect log</a>
            <a href="#document-issues">Document-level issues</a>
          </nav>
        )}
      </aside>

      <main className="main">
        {status === 'idle' && !result && (
          <div className="empty">
            <h2>No report yet</h2>
            <p>Choose a PRD on the left and select Inspect document. Each requirement is rated on ten quality criteria.</p>
          </div>
        )}

        {status === 'loading' && (
          <div className="panel note">
            <div className="spinner" />
            Analyzing your document. This can take a minute or two.
          </div>
        )}

        {status === 'error' && <div className="panel error">{error}</div>}

        {result && (
          <>
            <section className="panel" id="overview">
              <div className="row-between">
                <h2>{result.document_name || 'Overall PRD rating'}</h2>
              </div>

              <div className="hero">
                <ScoreRing score={s.prd_quality_score} />
                <div className="facts">
                  <div className={`fact ${cls(s.quality_category)}`}>
                    <span className="label">Category</span>
                    <strong>{s.quality_category}</strong>
                  </div>
                  <div className={`fact ${cls(s.development_readiness)}`}>
                    <span className="label">Readiness</span>
                    <strong>{s.development_readiness}</strong>
                  </div>
                  <div className={`fact ${cls(s.overall_judgment)}`}>
                    <span className="label">Judgment</span>
                    <strong>{s.overall_judgment}</strong>
                  </div>
                  <div className="fact">
                    <span className="label">Requirements</span>
                    <strong>{result.total_requirements}</strong>
                  </div>
                  <div className="fact">
                    <span className="label">Defects</span>
                    <strong>{result.total_defects}</strong>
                  </div>
                </div>
              </div>

              <div className="three">
                <div className="col strengths">
                  <h3>Key strengths</h3>
                  <ul>{list(s.key_strengths).map((x, i) => <li key={i}>{x}</li>)}</ul>
                </div>
                <div className="col weaknesses">
                  <h3>Major weaknesses</h3>
                  <ul>{list(s.major_weaknesses).map((x, i) => <li key={i}>{x}</li>)}</ul>
                </div>
                <div className="col steps">
                  <h3>Next steps</h3>
                  <ul>{list(s.recommended_next_steps).map((x, i) => <li key={i}>{x}</li>)}</ul>
                </div>
              </div>
            </section>

            <section className="panel" id="requirements">
              <h2>Requirement inspection</h2>
              <div className="scroll">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      {CRITERIA.map(([, label]) => <th key={label}>{label}</th>)}
                      <th>Defect notes</th>
                      <th>Suggested improvement</th>
                      <th>Corrected requirement</th>
                      <th>Open questions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(result.requirement_inspection ?? []).map((r, i) => (
                      <tr key={i}>
                        <td className="id">{r.requirement_id}</td>
                        {CRITERIA.map(([key]) => (
                          <td key={key} className="rate"><Badge value={r[key]} /></td>
                        ))}
                        <td className="long">{r.defect_notes}</td>
                        <td className="long">{r.suggested_improvement}</td>
                        <td className="long fix">{r.corrected_requirement}</td>
                        <td className="long">{r.open_questions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="panel" id="defects">
              <h2>Defect log</h2>
              <div className="scroll">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th><th>Requirement</th><th>Criterion</th><th>Type</th>
                      <th>Severity</th><th>Evidence</th><th>Explanation</th><th>Suggested fix</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(result.defect_log ?? []).map((x, i) => (
                      <tr key={i}>
                        <td className="id">{x.defect_id}</td>
                        <td>{x.requirement_id}</td>
                        <td>{x.criterion}</td>
                        <td>{x.defect_type}</td>
                        <td className="rate"><Badge value={x.severity} /></td>
                        <td className="long evidence">{x.evidence}</td>
                        <td className="long">{x.explanation}</td>
                        <td className="long fix">{x.suggested_fix}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="panel" id="document-issues">
              <h2>Document-level issues</h2>
              <div className="scroll">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th><th>Issue</th><th>Category</th><th>Severity</th>
                      <th>Explanation</th><th>Suggested fix</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(result.document_level_issues ?? []).map((x, i) => (
                      <tr key={i}>
                        <td className="id">{x.issue_id}</td>
                        <td className="long">{x.issue}</td>
                        <td>{x.category}</td>
                        <td className="rate"><Badge value={x.severity} /></td>
                        <td className="long">{x.explanation}</td>
                        <td className="long fix">{x.suggested_fix}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
