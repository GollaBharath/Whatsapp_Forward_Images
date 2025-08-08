import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [images, setImages] = useState([]);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/images')
      .then(res => res.json())
      .then(data => setImages(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!prompt) return;
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || 'Failed to generate image');
      } else {
        setPrompt('');
        // Refresh images
        fetch('http://localhost:5000/api/images')
          .then(res => res.json())
          .then(data => setImages(data));
      }
    } catch (err) {
      setError('Network error');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h1>Gemini Image Generator</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Enter your prompt"
          style={{ width: '80%', padding: 8 }}
        />
        <button type="submit" style={{ padding: 8, marginLeft: 8 }} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Image'}
        </button>
      </form>
      {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}
      <div>
        {images.map(img => (
          <div key={img._id} style={{ marginBottom: 16 }}>
            <div><strong>Prompt:</strong> {img.prompt}</div>
            <img src={img.url} alt="Generated" style={{ maxWidth: '100%' }} />
            <div>{new Date(img.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
