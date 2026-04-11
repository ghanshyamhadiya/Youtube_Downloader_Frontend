import React from 'react';
import { Play, BadgeCheck, CheckCircle, FolderOpen, Plus, Shield, Zap } from 'lucide-react';

const CompleteScreen = ({ completedInfo, onNewDownload }) => {
  const { title, thumbnail, resolution, filesize, filename, avgSpeed } = completedInfo || {};

  return (
    <div className="animate-fade-in preview-wrapper" style={{ alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: 1200 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>

          {/* Left: Thumbnail */}
          <div>
            <div
              style={{
                position: 'relative',
                background: '#0A0A0A',
                borderRadius: 16,
                overflow: 'hidden',
                aspectRatio: '16/9',
                marginBottom: 24,
              }}
            >
              {thumbnail && (
                <img src={thumbnail} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              )}
              <div
                style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(0,0,0,0.45)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    width: 56, height: 56,
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(8px)',
                    border: '1.5px solid rgba(255,255,255,0.3)',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <Play size={22} fill="rgba(255,255,255,0.9)" color="rgba(255,255,255,0.9)" style={{ marginLeft: 3 }} />
                </div>
              </div>
              <div
                style={{
                  position: 'absolute', bottom: 12, left: 12,
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '4px 10px',
                  background: 'rgba(37,56,126,0.85)',
                  backdropFilter: 'blur(6px)',
                  border: '1px solid rgba(96,165,250,0.4)',
                  borderRadius: 99,
                }}
              >
                <BadgeCheck size={12} style={{ color: '#93C5FD' }} />
                <span style={{ fontSize: 10, fontWeight: 700, color: '#BFDBFE', letterSpacing: '0.05em' }}>
                  VERIFIED ARCHIVE
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="stat-block" style={{ border: 'none', background: 'transparent' }}>
                <div className="stat-label">Resolution</div>
                <div className="stat-value" style={{ fontSize: 16 }}>{resolution || '—'}</div>
              </div>
              <div className="stat-block" style={{ border: 'none', background: 'transparent' }}>
                <div className="stat-label">File Size</div>
                <div className="stat-value" style={{ fontSize: 16 }}>{filesize || '—'}</div>
              </div>
            </div>
          </div>

          {/* Right: Success Info */}
          <div>
            <div
              className="animate-fade-in"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '5px 10px',
                background: 'transparent',
                borderRadius: 99,
                marginBottom: 14,
              }}
            >
              <CheckCircle size={13} style={{ color: '#EA580C' }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#EA580C', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Success Protocol
              </span>
            </div>

            <h1
              className="animate-slide-up delay-100"
              style={{
                fontSize: 48, fontWeight: 900, letterSpacing: '-1px',
                color: 'var(--color-primary)', marginBottom: 16, lineHeight: 1.1,
              }}
            >
              Download<br />Complete!
            </h1>

            <p
              className="animate-slide-up delay-200"
              style={{ fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.65, marginBottom: 32 }}
            >
              Your high-fidelity curation has been processed and secured.<br />
              The architectural integrity of the stream has been preserved<br />
              in the destination folder.
            </p>

            <div
              className="animate-slide-up delay-300"
              style={{
                padding: '16px 0',
                marginBottom: 24,
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <div className="stat-label" style={{ border: 'none', padding: 0, marginBottom: 4 }}>Filename</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text)', wordBreak: 'break-all' }}>
                {filename || 'video.mp4'}
              </div>
            </div>

            <div
              className="animate-slide-up delay-400"
              style={{ display: 'flex', gap: 12, marginBottom: 32 }}
            >
              <button
                id="start-new-btn"
                className="sa-btn-primary"
                style={{ flex: 1, padding: '16px', borderRadius: '12px' }}
                onClick={onNewDownload}
              >
                <Plus size={18} /> Start New Download
              </button>
            </div>

            <div
              className="animate-fade-in delay-500"
              style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Shield size={14} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: 11.5, color: 'var(--color-muted)', fontWeight: 600 }}>SHA-256 Verified</span>
              </div>
              {avgSpeed && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Zap size={14} style={{ color: 'var(--color-primary)' }} />
                  <span style={{ fontSize: 11.5, color: 'var(--color-muted)', fontWeight: 600 }}>AVG {avgSpeed}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompleteScreen;
