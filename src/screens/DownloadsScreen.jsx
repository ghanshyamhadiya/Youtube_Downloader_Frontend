import React from 'react';
import { Loader2 } from 'lucide-react';

const DownloadsScreen = ({ downloads }) => {
  // Focus purely on the most recent download for a minimal single-task experience
  const main = downloads[downloads.length - 1]; 

  return (
    <div className="animate-fade-in preview-wrapper" style={{ alignItems: 'center' }}>
      <div style={{ maxWidth: 800, width: '100%', margin: '0 auto', textAlign: 'center' }}>
        
        <h2 className="font-display" style={{ fontSize: 36, fontWeight: 900, marginBottom: 12, color: 'var(--color-text)' }}>
          Processing Curation...
        </h2>
        <p style={{ color: 'var(--color-muted)', marginBottom: 48, fontSize: 15 }}>
          Please do not close this window. Your asset is being safely acquired and processed.
        </p>

        {main && (
          <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: 32 }}>
            <div style={{ width: '100%', aspectRatio: '21/9', background: '#000', borderRadius: 12, overflow: 'hidden', position: 'relative', marginBottom: 24 }}>
              {main.thumbnail && <img src={main.thumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Loader2 size={48} style={{ color: 'var(--color-primary)' }} className="animate-spin-slow" />
              </div>
            </div>

            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text)', marginBottom: 24, textAlign: 'left', lineHeight: 1.4 }}>
              {main.title || 'Untitled Asset'}
            </div>

            <div className="progress-track" style={{ height: 16, marginBottom: 20 }}>
              <div className="progress-fill" style={{ width: `${Math.min(main.progress, 100)}%` }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
              <div style={{ fontSize: 40, fontWeight: 800, color: 'var(--color-primary)', lineHeight: 1 }}>
                {Math.round(main.progress)}%
              </div>
              <div style={{ display: 'flex', gap: 32 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 11, color: 'var(--color-subtle)', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.05em' }}>Speed</span>
                  <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--color-text)' }}>{main.speed || 'N/A'}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 11, color: 'var(--color-subtle)', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.05em' }}>Time Left</span>
                  <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--color-text)' }}>{main.eta || 'N/A'}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 11, color: 'var(--color-subtle)', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.05em' }}>Downloaded</span>
                  <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--color-text)' }}>{main.downloaded}</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default DownloadsScreen;
