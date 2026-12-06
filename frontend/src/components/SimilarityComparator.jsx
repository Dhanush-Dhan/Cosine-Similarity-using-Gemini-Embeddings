import { useState } from 'react';

function SimilarityComparator({ texts, onCompare, pairSimilarity, isLoading }) {
  const [selected1, setSelected1] = useState('');
  const [selected2, setSelected2] = useState('');

  const handleCompare = () => {
    onCompare(selected1, selected2);
  };

  return (
    <div className="card">
      <h2>Compare Pair</h2>

      <div className="select-controls">
        <h3>Select Two Texts to Compare</h3>
        <div className="select-row">
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: '500', display: 'block', marginBottom: '5px' }}>
              Text 1
            </label>
            <select
              value={selected1}
              onChange={(e) => setSelected1(e.target.value)}
              disabled={isLoading}
            >
              <option value="">Select first text...</option>
              {texts.map((text) => (
                <option key={text.id} value={text.id}>
                  {text.text.substring(0, 50)}
                  {text.text.length > 50 ? '...' : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: '500', display: 'block', marginBottom: '5px' }}>
              Text 2
            </label>
            <select
              value={selected2}
              onChange={(e) => setSelected2(e.target.value)}
              disabled={isLoading}
            >
              <option value="">Select second text...</option>
              {texts.map((text) => (
                <option key={text.id} value={text.id}>
                  {text.text.substring(0, 50)}
                  {text.text.length > 50 ? '...' : ''}
                </option>
              ))}
            </select>
          </div>

          <button
            className="btn-primary"
            onClick={handleCompare}
            disabled={!selected1 || !selected2 || selected1 === selected2 || isLoading}
          >
            Compare
          </button>
        </div>
      </div>

      {pairSimilarity && (
        <div style={{
          background: '#f0f9ff',
          border: '2px solid #0ea5e9',
          borderRadius: '10px',
          padding: '20px',
          marginTop: '20px'
        }}>
          <h3 style={{ color: '#0369a1', marginBottom: '15px' }}>Comparison Result</h3>

          <div style={{ marginBottom: '15px' }}>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '5px' }}>Text 1:</p>
            <p style={{
              background: 'white',
              padding: '10px',
              borderRadius: '6px',
              color: '#1f2937',
              borderLeft: '3px solid #6366f1',
              wordBreak: 'break-word'
            }}>
              {pairSimilarity.text1}
            </p>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '5px' }}>Text 2:</p>
            <p style={{
              background: 'white',
              padding: '10px',
              borderRadius: '6px',
              color: '#1f2937',
              borderLeft: '3px solid #8b5cf6',
              wordBreak: 'break-word'
            }}>
              {pairSimilarity.text2}
            </p>
          </div>

          <div style={{
            background: 'white',
            padding: '15px',
            borderRadius: '8px',
            textAlign: 'center',
            border: '2px solid #0ea5e9'
          }}>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '8px' }}>Cosine Similarity Score</p>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#0ea5e9' }}>
              {pairSimilarity.similarity.toFixed(4)}
            </div>
            <div style={{ marginTop: '10px', background: '#ecf0f1', borderRadius: '6px', height: '8px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  background: `linear-gradient(90deg, #6366f1, #8b5cf6)`,
                  width: `${pairSimilarity.similarity * 100}%`,
                  transition: 'width 0.3s ease'
                }}
              />
            </div>
            <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '8px' }}>
              {pairSimilarity.similarity > 0.9 && '✨ Highly Similar'}
              {pairSimilarity.similarity > 0.7 && pairSimilarity.similarity <= 0.9 && '👍 Very Similar'}
              {pairSimilarity.similarity > 0.5 && pairSimilarity.similarity <= 0.7 && '📊 Moderately Similar'}
              {pairSimilarity.similarity > 0.3 && pairSimilarity.similarity <= 0.5 && '🤔 Somewhat Similar'}
              {pairSimilarity.similarity <= 0.3 && '❌ Dissimilar'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default SimilarityComparator;
