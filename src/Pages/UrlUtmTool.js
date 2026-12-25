import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './UrlUtmTool.css';

const UrlUtmTool = () => {
  const navigate = useNavigate();
  const [longUrl, setLongUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState('');

  const normalizeUrl = (input) => {
    const trimmed = input.trim();
    if (!trimmed) return '';
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  };

  const handleCopy = (text, id) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2000);
  };

  const fetchTinyUrl = async (url, alias) => {
    const endpoint = alias
      ? `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}&alias=${encodeURIComponent(alias)}`
      : `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`;
    const res = await fetch(endpoint);
    if (!res.ok) throw new Error('TinyURL failed');
    const text = (await res.text()).trim();
    if (!text.startsWith('http')) throw new Error('TinyURL invalid response');
    return { id: 'tinyurl', url: text };
  };

  const fetchIsGd = async (url, alias) => {
    const params = new URLSearchParams({ format: 'json', url });
    if (alias) params.set('shorturl', alias);
    const res = await fetch(`https://is.gd/create.php?${params.toString()}`);
    if (!res.ok) throw new Error('is.gd failed');
    const data = await res.json();
    if (!data.shorturl) throw new Error(data.errormessage || 'is.gd error');
    return { id: 'theeasyedit', url: data.shorturl };
  };

  const fetchVGd = async (url, alias) => {
    const params = new URLSearchParams({ format: 'json', url });
    if (alias) params.set('shorturl', alias);
    const res = await fetch(`https://v.gd/create.php?${params.toString()}`);
    if (!res.ok) throw new Error('v.gd failed');
    const data = await res.json();
    if (!data.shorturl) throw new Error(data.errormessage || 'v.gd error');
    return { id: 'Short',url: data.shorturl };
  };

  const handleShorten = async (e) => {
    e?.preventDefault();
    setError('');
    setResults([]);

    const target = normalizeUrl(longUrl);
    if (!target) {
      setError('Please enter a valid URL.');
      return;
    }

    try {
      new URL(target);
    } catch {
      setError('Invalid URL format. Example: https://youtube.com/...');
      return;
    }

    const cleanAlias = customAlias.trim().replace(/\s+/g, '-');
    setLoading(true);

    try {
      const settled = await Promise.allSettled([
        fetchTinyUrl(target, cleanAlias),
        fetchIsGd(target, cleanAlias),
        fetchVGd(target, cleanAlias),
      ]);

      const validLinks = settled
        .filter((item) => item.status === 'fulfilled')
        .map((item) => item.value);

      if (validLinks.length === 0) {
        setError(
          cleanAlias
            ? 'This name is already taken or the request was blocked. Try another name.'
            : 'Unable to generate short links. Check the URL or try again.'
        );
      } else {
        setResults(validLinks);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setLongUrl('');
    setCustomAlias('');
    setResults([]);
    setError('');
    setCopiedId('');
  };

  return (
    <div className="utm-wrapper">
      <div className="utm-card">
        {/* Top Bar */}
        <div className="utm-topbar">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="utm-back-btn"
          >
            ← Back to Dashboard
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="utm-refresh-btn"
          >
            Refresh
          </button>
        </div>

        <h2 className="utm-title">URL Shortener</h2>
        <p className="utm-subtitle">
        Shorten your long link and get 2 options, with an optional custom name.
        </p>

        <form onSubmit={handleShorten}>
          <div className="utm-field">
            <label className="utm-label">Paste Long URL *</label>
            <input
              type="text"
              placeholder="https://www.youtube.com/watch?v=..."
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              className="utm-input"
            />
          </div>

          <div className="utm-field">
            <label className="utm-label">Custom Name (Optional)</label>
            <input
              type="text"
              placeholder="e.g. my-song ya ankit-link"
              value={customAlias}
              onChange={(e) => setCustomAlias(e.target.value)}
              className="utm-input"
            />
          </div>

          <div className="utm-btn-row">
            <button
              type="submit"
              disabled={loading || !longUrl.trim()}
              className="utm-primary-btn"
            >
              {loading ? 'Generating...' : 'Shorten URL'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="utm-reset-btn"
            >
              Reset
            </button>
          </div>
        </form>

        {error && <p className="utm-error-text">{error}</p>}

        {results.length > 0 && (
          <div className="utm-results-list">
            <span className="utm-output-label">
              Short URL Options ({results.length})
            </span>
            {results.map((item) => (
              <div key={item.id} className="utm-output-box short-result">
             
                <div className="utm-output-row">
                  <input
                    type="text"
                    readOnly
                    value={item.url}
                    className="utm-output-input"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(item.url, item.id)}
                    className="utm-copy-btn"
                  >
                    {copiedId === item.id ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UrlUtmTool;
