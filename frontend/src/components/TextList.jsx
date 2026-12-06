function TextList({ texts, onDelete, isLoading }) {
  if (texts.length === 0) {
    return (
      <div className="card">
        <h2>Stored Texts</h2>
        <div className="empty-state">
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📝</div>
          <p>No texts added yet</p>
          <p style={{ fontSize: '0.9rem', marginTop: '5px' }}>Add texts from the left panel to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Stored Texts ({texts.length})</h2>
      <div className="text-list">
        {texts.map((item, index) => (
          <div key={item.id} className="text-item">
            <div className="text-item-content">
              <div className="text-item-text">{item.text}</div>
            </div>
            <button
              className="btn-danger btn-small"
              onClick={() => onDelete(index)}
              disabled={isLoading}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TextList;
