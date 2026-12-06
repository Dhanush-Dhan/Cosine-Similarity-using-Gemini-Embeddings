import { useState } from 'react';

function TextInput({ onAddTexts, isLoading }) {
  const [inputs, setInputs] = useState(['']);

  const handleAddInput = () => {
    setInputs([...inputs, '']);
  };

  const handleInputChange = (index, value) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  const handleRemoveInput = (index) => {
    if (inputs.length > 1) {
      setInputs(inputs.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = () => {
    const validTexts = inputs.filter(text => text.trim().length > 0);
    if (validTexts.length > 0) {
      onAddTexts(validTexts);
      setInputs(['']);
    }
  };

  const handleKeyPress = (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="card">
      <h2>Add Text Strings</h2>
      <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '20px' }}>
        Enter multiple texts to calculate their embeddings and similarities
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
        {inputs.map((input, index) => (
          <div key={index} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '500', color: '#6b7280' }}>
                Text {index + 1}
              </label>
              <textarea
                value={input}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={`Enter text ${index + 1}...`}
                disabled={isLoading}
                style={{
                  width: '100%',
                  marginTop: '5px',
                  opacity: isLoading ? 0.6 : 1,
                  cursor: isLoading ? 'not-allowed' : 'text'
                }}
              />
            </div>
            {inputs.length > 1 && (
              <button
                className="btn-danger btn-small"
                onClick={() => handleRemoveInput(index)}
                disabled={isLoading}
                style={{ marginTop: '28px' }}
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="button-group">
        <button
          className="btn-secondary"
          onClick={handleAddInput}
          disabled={isLoading}
          style={{ flex: 1 }}
        >
          + Add Another Text
        </button>
        <button
          className="btn-primary"
          onClick={handleSubmit}
          disabled={isLoading || inputs.every(t => t.trim().length === 0)}
          style={{ flex: 1 }}
        >
          {isLoading ? (
            <>
              <span className="loading" style={{ marginRight: '8px' }}></span>
              Processing...
            </>
          ) : (
            'Generate Embeddings'
          )}
        </button>
      </div>

      <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '15px' }}>
        Tip: Press Ctrl+Enter to submit
      </p>
    </div>
  );
}

export default TextInput;
