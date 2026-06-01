# StreamArch - YouTube Downloader Frontend

A modern, fast, responsive web interface built on React and Vite for downloading YouTube videos in high quality. It displays thumbnail preview, video details (channel, duration, views), and offers a detailed list of format and quality options for both video and audio.

## Features
* Modern premium UI (dark/light themes).
* Instant resolution selection (supporting up to 4K).
* Real-time progress indicators (speed, ETA, downloaded size).
* Audio-only extraction option.

---

## Configuration

By default, the frontend is configured to communicate with the local backend running at `http://localhost:5000/api`.

If your backend is hosted at a different URL, you can customize it by creating a `.env` file in the root of the frontend directory (`Yt_Froentend/`):

For Backend code Complete Repo: https://github.com/ghanshyamhadiya/Youtube_Downloader_Backend

```env
VITE_API_URL_NEW=https://your-backend-api.com/api
```

---

## Installation & Setup

1. Navigate to the frontend directory:
   ```bash
   cd Yt_Froentend
   ```

2. Install the package dependencies using npm:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open the app in your browser at `http://localhost:5173/`.

---

## Production Build

To build the application for production:
```bash
npm run build
```
This compiles and bundles your application into the `dist` directory, ready to be deployed to static hosting providers (e.g. Vercel, Netlify).

---

Developed and Maintained by: **Ghanshyam Hadiya**
