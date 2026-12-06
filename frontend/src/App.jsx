import { useState, useEffect } from 'react';
import axios from 'axios';
import TextInput from './components/TextInput';
import TextList from './components/TextList';
import SimilarityResults from './components/SimilarityResults';
import SimilarityComparator from './components/SimilarityComparator';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

function App() {
  const [texts, setTexts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [similarities, setSimilarities] = useState([]);
  const [selectedPair, setSelectedPair] = useState(null);
  const [pairSimilarity, setPairSimilarity] = useState(null);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 4000);
  };

  const handleAddTexts = async (newTexts) => {
    if (newTexts.length === 0) {
      showMessage('error', 'Please enter at least one text');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/add-text`, {
        texts: newTexts
      });

      const addedTexts = response.data.results.map((result, index) => ({
        id: `${Date.now()}-${index}`,
        text: newTexts[index]
      }));

      setTexts([...texts, ...addedTexts]);
      showMessage('success', `Added ${response.data.count} text(s) successfully`);
      await loadAllSimilarities();
    } catch (error) {
      showMessage('error', error.response?.data?.error || 'Error adding texts');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAllSimilarities = async () => {
    try {
      const response = await axios.post(`${API_BASE_URL}/all-similarities`);
      setSimilarities(response.data.similarities);
    } catch (error) {
      if (error.response?.status !== 400) {
        console.error('Error loading similarities:', error);
      }
    }
  };

  const handleDeleteText = async (index) => {
    const textToDelete = texts[index];
    setLoading(true);
    try {
      await axios.delete(`${API_BASE_URL}/delete/${textToDelete.id}`);
      const updatedTexts = texts.filter((_, i) => i !== index);
      setTexts(updatedTexts);
      showMessage('success', 'Text deleted successfully');

      if (updatedTexts.length >= 2) {
        await loadAllSimilarities();
      } else {
        setSimilarities([]);
      }
    } catch (error) {
      showMessage('error', 'Error deleting text');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearDatabase = async () => {
    if (window.confirm('Are you sure you want to clear all texts? This action cannot be undone.')) {
      setLoading(true);
      try {
        await axios.delete(`${API_BASE_URL}/clear-database`);
        setTexts([]);
        setSimilarities([]);
        setPairSimilarity(null);
        showMessage('success', 'Database cleared successfully');
      } catch (error) {
        showMessage('error', 'Error clearing database');
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleComparePair = async (id1, id2) => {
    if (!id1 || !id2 || id1 === id2) {
      showMessage('error', 'Please select two different texts');
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/similarity`, {
        textId1: id1,
        textId2: id2
      });
      setPairSimilarity(response.data);
    } catch (error) {
      showMessage('error', 'Error calculating similarity');
      console.error('Error:', error);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>🔍 Cosine Similarity Calculator</h1>
        <p>Calculate semantic similarity between texts using Gemini Embeddings</p>
      </header>

      {message.text && (
        <div className={message.type === 'error' ? 'error-message' : 'success-message'}>
          {message.text}
        </div>
      )}

      <div className="main-layout">
        <div>
          <TextInput onAddTexts={handleAddTexts} isLoading={loading} />
        </div>

        <div>
          <TextList texts={texts} onDelete={handleDeleteText} isLoading={loading} />
        </div>
      </div>

      {texts.length > 0 && (
        <div className="main-layout">
          <div>
            <SimilarityComparator
              texts={texts}
              onCompare={handleComparePair}
              pairSimilarity={pairSimilarity}
              isLoading={loading}
            />
          </div>

          <div>
            <div className="card">
              <h2>Statistics</h2>
              <div className="stat-row">
                <div className="stat">
                  <div className="stat-value">{texts.length}</div>
                  <div className="stat-label">Total Texts</div>
                </div>
                <div className="stat">
                  <div className="stat-value">{similarities.length}</div>
                  <div className="stat-label">Text Pairs</div>
                </div>
              </div>
              <button
                className="btn-primary"
                onClick={handleClearDatabase}
                disabled={loading || texts.length === 0}
                style={{ width: '100%' }}
              >
                Clear All Data
              </button>
            </div>
          </div>
        </div>
      )}

      {similarities.length > 0 && (
        <SimilarityResults similarities={similarities} />
      )}
    </div>
  );
}

export default App;
