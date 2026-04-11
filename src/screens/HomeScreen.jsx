import React, { useState } from 'react';
import { Zap, Shield, HardDrive, Eye, Loader2, XCircle } from 'lucide-react';
import { API_URL } from '../utils';

const HomeScreen = ({ onVideoInfo }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    const trimmed = url.trim();
    if (!trimmed) { setError('Please enter a YouTube URL to continue.'); return; }
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${API_URL}/video-info`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || `Server error ${res.status}`);
      }
      const data = await res.json();
      onVideoInfo(data, trimmed);
    } catch (e) {
      setError(e.message || 'Failed to fetch video information.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', minHeight: 0 }}>
      <div style={{ width: '100%', maxWidth: 700, textAlign: 'center' }}>
        
        {/* Title area closely matching the image */}
        <h1 className="font-display" style={{ 
          fontSize: 'clamp(48px, 9vw, 96px)', 
          letterSpacing: '-0.02em', 
          lineHeight: 1.05, 
          marginBottom: 24,
          textTransform: 'none'
        }}>
          <div style={{ color: '#FFFFFF', transform: 'scaleX(1.3)', display: 'inline-block', transformOrigin: 'right' }}>Curate &</div><br/>
          <div style={{ color: 'var(--color-primary)', transform: 'scaleX(1.3)', display: 'inline-block', transformOrigin: 'center' }}>Archive</div>
        </h1>

        <p style={{ 
          fontSize: 'clamp(14px, 2.5vw, 17px)', 
          color: 'var(--color-muted)', 
          marginBottom: 48, 
          lineHeight: 1.6, 
          maxWidth: 520, 
          margin: '0 auto 48px auto' 
        }}>
          Define your source asset. StreamArch extracts, processes, and archives your media with architectural precision.
        </p>

        {/* Input & Button Container */}
        <div style={{ display: 'flex', gap: 12, maxWidth: 560, margin: '0 auto', flexDirection: window.innerWidth < 600 ? 'column' : 'row' }}>
          <input
            className="sa-input"
            type="url"
            value={url}
            onChange={e => { setUrl(e.target.value); setError(''); }}
            placeholder="Paste YouTube URL here..."
            onKeyDown={e => e.key === 'Enter' && handleAnalyze()}
            style={{ flex: 1 }}
          />
          <button
            className="sa-btn-primary"
            onClick={handleAnalyze}
            disabled={loading}
            style={{ whiteSpace: 'nowrap' }}
          >
            {loading ? <Loader2 size={18} className="animate-spin-slow" /> : <Eye size={18} />}
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>

        {error && (
          <div className="animate-fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 }}>
            <XCircle size={15} style={{ color: '#EF4444' }} />
            <span style={{ fontSize: 13, color: '#EF4444' }}>{error}</span>
          </div>
        )}

        {/* Pills at bottom */}
        <div className="pill-group delay-200 animate-fade-in">
          <div className="pill"><Zap size={14} /> High-Speed Acquisition</div>
          <div className="pill"><Shield size={14} /> Lossless Quality</div>
          <div className="pill"><HardDrive size={14} /> Multi-Format Output</div>
        </div>

      </div>
    </div>
  );
};

export default HomeScreen;
