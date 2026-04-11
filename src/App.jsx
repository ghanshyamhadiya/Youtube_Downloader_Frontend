import React, { useState, useEffect, useRef, useCallback } from 'react';
import { API_URL, getResLabel } from './utils';
import HomeScreen from './screens/HomeScreen';
import PreviewScreen from './screens/PreviewScreen';
import DownloadsScreen from './screens/DownloadsScreen';
import CompleteScreen from './screens/CompleteScreen';

export default function App() {
  const [screen,      setScreen]      = useState('home');
  const [darkMode,    setDarkMode]    = useState(false);
  const [url,         setUrl]         = useState('');
  const [videoInfo,   setVideoInfo]   = useState(null);
  const [downloads,   setDownloads]   = useState([]);
  const [completed,   setCompleted]   = useState(null);
  const intervalRefs = useRef({});

  // Apply dark mode to <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const handleVideoInfo = useCallback((data, sourceUrl) => {
    setVideoInfo(data);
    setUrl(sourceUrl);
    setScreen('preview');
  }, []);

  const handleStartDownload = useCallback(async (formatId, isAudio, info, sourceUrl, height) => {
    try {
      const res = await fetch(`${API_URL}/start-download`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: sourceUrl,
          format_id: formatId,
          is_audio: isAudio,
          height: height || null,
        }),
      });

      if (!res.ok) throw new Error('Failed to start download');

      const { session_id: sessionId } = await res.json();

      const record = {
        sessionId,
        title: info?.title || 'Video',
        thumbnail: info?.thumbnail || '',
        progress: 0,
        status: 'Starting…',
        downloaded: '0 B',
        total: 'Unknown',
        speed: 'N/A',
        eta: 'N/A',
      };

      setDownloads(prev => [...prev, record]);
      setScreen('downloads');

      const interval = setInterval(async () => {
        try {
          const progRes = await fetch(`${API_URL}/progress/${sessionId}`);
          if (!progRes.ok) return;
          const data = await progRes.json();

          setDownloads(prev => prev.map(d =>
            d.sessionId === sessionId ? { ...d, ...data, progress: data.progress || 0 } : d
          ));

          if ((data.progress || 0) >= 100 && data.status === 'Complete') {
            clearInterval(interval);

            // Download the file natively using browser's downloader
            const downloadUrl = `${API_URL}/file/${sessionId}`;
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.setAttribute('download', '');
            document.body.appendChild(link);
            link.click();
            link.remove();

            // Guess the filename for UI presentation
            let filename = `${(info?.title || 'video').replace(/[^a-zA-Z0-9 ]/g, '_').trim()}.${isAudio ? 'mp3' : 'mp4'}`;

            // Show complete screen
            const topFmt = info?.formats?.[0];
            setCompleted({
              title: info?.title || '',
              thumbnail: info?.thumbnail || '',
              resolution: topFmt ? getResLabel(topFmt.height) : '1080p',
              filesize: topFmt?.filesize || data.total || '—',
              filename,
              avgSpeed: data.speed || 'N/A',
            });

            setScreen('complete');
          }
        } catch (e) {
          console.error(e);
        }
      }, 800);
      
      intervalRefs.current[sessionId] = interval;

    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  }, []);

  /* ── Cancel Download ─────────────────────────────────────── */
  const handleCancel = useCallback((sessionId) => {
    if (intervalRefs.current[sessionId]) {
      clearInterval(intervalRefs.current[sessionId]);
      delete intervalRefs.current[sessionId];
    }
    setDownloads(prev => prev.filter(d => d.sessionId !== sessionId));
  }, []);

  /* ── Clear Finished ──────────────────────────────────────── */
  const handleClearFinished = useCallback(() => {
    setDownloads(prev => prev.filter(d => d.status !== 'Complete' && d.status !== 'Error'));
  }, []);

  /* ── New Download ────────────────────────────────────────── */
  const handleNewDownload = useCallback(() => {
    setVideoInfo(null);
    setUrl('');
    setCompleted(null);
    setScreen('home');
  }, []);

  /* Cleanup on unmount */
  useEffect(() => {
    return () => {
      Object.values(intervalRefs.current).forEach(clearInterval);
    };
  }, []);

  /* ── Render ──────────────────────────────────────────────── */
  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--color-bg)', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, maxWidth: '100%', width: '100%', overflow: 'hidden', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        {screen === 'home' && (
          <HomeScreen key="home" onVideoInfo={handleVideoInfo} />
        )}
        {screen === 'preview' && videoInfo && (
          <PreviewScreen key="preview" videoInfo={videoInfo} url={url} onStartDownload={handleStartDownload} />
        )}
        {screen === 'preview' && !videoInfo && (
          <HomeScreen key="home-fallback" onVideoInfo={handleVideoInfo} />
        )}
        {screen === 'downloads' && (
          <DownloadsScreen
            key="downloads"
            downloads={downloads}
            onCancel={handleCancel}
            onClearFinished={handleClearFinished}
            onNewDownload={handleNewDownload}
          />
        )}
        {screen === 'complete' && completed && (
          <CompleteScreen key="complete" completedInfo={completed} onNewDownload={handleNewDownload} />
        )}
      </div>
    </div>
  );
}