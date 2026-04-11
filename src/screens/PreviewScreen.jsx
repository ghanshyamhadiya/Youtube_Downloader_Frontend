import React, { useState, useMemo } from 'react';
import { Play, Loader2, ArrowDownToLine, Music, Video, User, Clock, Eye, Download } from 'lucide-react';
import { getBestFormats, getQualityName, fmtDuration } from '../utils';

const FormatCard = ({ f, selected, onClick, isVideo }) => {
  return (
    <div className={`format-card ${selected ? 'selected' : ''}`} onClick={onClick} style={{ padding: '16px' }}>
      <div style={{ marginBottom: 12 }}>
        {isVideo ? <Video size={24} color={selected ? "var(--color-primary)" : "var(--color-muted)"} /> : <Music size={24} color={selected ? "var(--color-primary)" : "var(--color-muted)"} />}
      </div>
      <div className="format-title" style={{ fontSize: 16 }}>{isVideo ? getQualityName(f.height) : 'MP3 Audio'}</div>
      <div className="format-sub">
        {isVideo ? (f.vcodec?.toUpperCase() || 'H.264') : '320kbps'}<br/>
        <span style={{ fontWeight: 600, color: 'var(--color-text)', marginTop: 4, display: 'inline-block' }}>{f.filesize || '~'}</span>
      </div>
    </div>
  );
};

const PreviewScreen = ({ videoInfo, url, onStartDownload }) => {
  const { videoHigh, videoStd } = useMemo(() => getBestFormats(videoInfo?.formats || []), [videoInfo]);
  const allVideo = [...videoHigh, ...videoStd];
  const [selectedFormat, setSelectedFormat] = useState(allVideo[0]?.format_id || 'audio');
  const [starting, setStarting] = useState(false);
  const [tab, setTab] = useState('video');

  const handleStart = async () => {
    setStarting(true);
    try {
      const formatId = tab === 'video' ? selectedFormat : null;
      const selectedFmt = tab === 'video' ? allVideo.find(f => f.format_id === selectedFormat) : null;
      await onStartDownload(formatId, tab === 'audio', videoInfo, url, selectedFmt?.height);
    } finally {
      setStarting(false);
    }
  };

  return (
    <div className="animate-fade-in preview-wrapper">
      <div className="split-layout">
        
        {/* Left Side: Video & Details */}
        <div className="split-col-left">
          <div className="video-preview-card" style={{ marginBottom: 24 }}>
            {videoInfo?.thumbnail && <img src={videoInfo.thumbnail} alt="Thumbnail" />}
            <div className="modern-play-btn"><Play size={32} color="#FFF" style={{ marginLeft: 4 }} /></div>
          </div>
          
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 16, lineHeight: 1.3, color: 'var(--color-text)' }}>
              {videoInfo?.title}
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(245, 165, 36, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={18} color="var(--color-primary)" />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-subtle)', letterSpacing: '0.05em' }}>Channel</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text)' }}>{videoInfo?.author || 'Unknown'}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(245, 165, 36, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Clock size={18} color="var(--color-primary)" />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-subtle)', letterSpacing: '0.05em' }}>Duration</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text)' }}>{fmtDuration(videoInfo?.duration)}</div>
                  </div>
                </div>
                
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(245, 165, 36, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Eye size={18} color="var(--color-primary)" />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-subtle)', letterSpacing: '0.05em' }}>Views</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text)' }}>{videoInfo?.view_count?.toLocaleString() || '0'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Quality Selection */}
        <div className="split-col-right">
          
          <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Download size={20} color="var(--color-primary)" /> Format Selection
          </h3>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, background: 'rgba(0,0,0,0.2)', padding: 4, borderRadius: 12 }}>
            <button 
              onClick={() => { setTab('video'); setSelectedFormat(allVideo[0]?.format_id); }}
              style={{ flex: 1, padding: '10px 0', background: tab === 'video' ? 'var(--color-primary)' : 'transparent', border: 'none', borderRadius: 8, color: tab === 'video' ? '#000' : 'var(--color-muted)', fontSize: 14, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}>
              Video Formats
            </button>
            <button 
              onClick={() => { setTab('audio'); setSelectedFormat('audio'); }}
              style={{ flex: 1, padding: '10px 0', background: tab === 'audio' ? 'var(--color-primary)' : 'transparent', border: 'none', borderRadius: 8, color: tab === 'audio' ? '#000' : 'var(--color-muted)', fontSize: 14, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}>
              Audio Only
            </button>
          </div>

          {/* Formats Grid */}
          <div className="format-grid animate-scale-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 12, flex: 1, alignContent: 'start' }}>
            {tab === 'video' && allVideo.map(f => (
              <FormatCard 
                key={f.format_id} 
                f={f} 
                isVideo={true}
                selected={selectedFormat === f.format_id} 
                onClick={() => setSelectedFormat(f.format_id)} 
              />
            ))}
            {tab === 'audio' && (
              <FormatCard 
                f={{ filesize: '~12 MB' }} 
                isVideo={false}
                selected={selectedFormat === 'audio'} 
                onClick={() => setSelectedFormat('audio')} 
              />
            )}
          </div>

          {/* Action Bar */}
          <div style={{ marginTop: 32, paddingTop: 20, borderTop: '1px solid var(--color-border)' }}>
            <button
              className="sa-btn-primary"
              onClick={handleStart}
              disabled={starting || !selectedFormat}
              style={{ width: '100%', padding: '16px', fontSize: 16 }}
            >
              {starting ? <><Loader2 size={18} className="animate-spin-slow" /> Initiating...</> : <><ArrowDownToLine size={20} /> Download Now</>}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default PreviewScreen;
