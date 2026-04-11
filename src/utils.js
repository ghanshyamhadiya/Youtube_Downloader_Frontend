export const API_URL = import.meta.env.VITE_API_URL_NEW || 'http://localhost:5000/api';

export const fmtDuration = (v) => {
  if (!v) return 'N/A';
  if (typeof v === 'string') return v;
  const h = Math.floor(v / 3600), m = Math.floor((v % 3600) / 60), s = Math.floor(v % 60);
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${m}:${String(s).padStart(2, '0')}`;
};

export const getResLabel = (h) =>
  h >= 2160 ? '4K ULTRA HD' : h >= 1440 ? '2K QHD' : h >= 1080 ? 'FULL HD' : h >= 720 ? 'HD' : h >= 480 ? 'SD' : `${h}p`;

export const getQualityName = (h) =>
  h >= 2160 ? `2160p (4K)` : h >= 1440 ? `1440p (2K)` : h >= 1080 ? `1080p (Full HD)` : h >= 720 ? `720p (HD)` : `${h}p`;

export const getBestFormats = (formats) => {
  if (!formats?.length) return { videoHigh: [], videoStd: [] };
  const seen = new Set();
  const deduped = formats.filter(f => {
    const k = `${f.height}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return {
    videoHigh: deduped.filter(f => f.height >= 1080).slice(0, 3),
    videoStd:  deduped.filter(f => f.height >= 360 && f.height < 1080).slice(0, 3),
  };
};
