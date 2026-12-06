function SimilarityResults({ similarities }) {
  if (similarities.length === 0) {
    return null;
  }

  const getScoreColor = (score) => {
    if (score > 0.9) return '#10b981';
    if (score > 0.7) return '#3b82f6';
    if (score > 0.5) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreLabel = (score) => {
    if (score > 0.9) return 'Highly Similar';
    if (score > 0.7) return 'Very Similar';
    if (score > 0.5) return 'Moderately Similar';
    if (score > 0.3) return 'Somewhat Similar';
    return 'Dissimilar';
  };

  return (
    <div className="similarity-results full-width">
      <h2>All Pairwise Similarities (Sorted by Score)</h2>
      <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '20px' }}>
        Total pairs: <strong>{similarities.length}</strong>
      </p>

      <div className="similarity-pairs">
        {similarities.map((pair, index) => (
          <div key={index} className="similarity-pair">
            <div className="pair-info">
              <div className="pair-texts">
                <div className="pair-text">
                  <strong style={{ display: 'block', marginBottom: '5px', fontSize: '0.75rem', color: '#9ca3af' }}>
                    Text 1
                  </strong>
                  {pair.text1}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', fontSize: '1.2rem', color: '#d1d5db' }}>
                  ↔️
                </div>
                <div className="pair-text">
                  <strong style={{ display: 'block', marginBottom: '5px', fontSize: '0.75rem', color: '#9ca3af' }}>
                    Text 2
                  </strong>
                  {pair.text2}
                </div>
              </div>
            </div>

            <div className="similarity-score">
              <div className="score-bar">
                <div
                  className="score-fill"
                  style={{
                    width: `${pair.similarity * 100}%`,
                    backgroundColor: getScoreColor(pair.similarity)
                  }}
                />
              </div>
              <div className="score-value" style={{ color: getScoreColor(pair.similarity) }}>
                {pair.similarity.toFixed(4)}
              </div>
              <div style={{
                fontSize: '0.75rem',
                color: '#6b7280',
                fontWeight: '500',
                minWidth: '100px',
                textAlign: 'right'
              }}>
                {getScoreLabel(pair.similarity)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '30px',
        padding: '20px',
        background: '#f9fafb',
        borderRadius: '10px',
        border: '1px solid #e5e7eb'
      }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '15px', color: '#1f2937' }}>Similarity Score Legend</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px'
        }}>
          <div>
            <div style={{
              height: '20px',
              background: '#10b981',
              borderRadius: '4px',
              marginBottom: '5px'
            }} />
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>0.9 - 1.0:</span>
            <span style={{ fontSize: '0.85rem', color: '#6b7280', marginLeft: '5px' }}>Highly Similar</span>
          </div>
          <div>
            <div style={{
              height: '20px',
              background: '#3b82f6',
              borderRadius: '4px',
              marginBottom: '5px'
            }} />
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>0.7 - 0.9:</span>
            <span style={{ fontSize: '0.85rem', color: '#6b7280', marginLeft: '5px' }}>Very Similar</span>
          </div>
          <div>
            <div style={{
              height: '20px',
              background: '#f59e0b',
              borderRadius: '4px',
              marginBottom: '5px'
            }} />
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>0.5 - 0.7:</span>
            <span style={{ fontSize: '0.85rem', color: '#6b7280', marginLeft: '5px' }}>Moderately Similar</span>
          </div>
          <div>
            <div style={{
              height: '20px',
              background: '#ef4444',
              borderRadius: '4px',
              marginBottom: '5px'
            }} />
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>0.0 - 0.5:</span>
            <span style={{ fontSize: '0.85rem', color: '#6b7280', marginLeft: '5px' }}>Dissimilar</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SimilarityResults;
