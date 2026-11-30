<div align="center">

# StreamArch — YouTube Downloader Frontend

**A React + Vite web interface for previewing YouTube videos, picking a quality, and downloading video (MP4) or audio (MP3) with live progress.**

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)

[Overview](#overview) •
[Features](#features) •
[How It Works](#how-it-works) •
[Getting Started](#getting-started) •
[Structure](#project-structure) •
[Backend](#related-repository)

**Backend repo:** [Youtube_Downloader_Backend](https://github.com/ghanshyamhadiya/Youtube_Downloader_Backend)

</div>

---

## Overview

StreamArch Frontend is the user interface for a YouTube downloader. Paste a link, see the video's thumbnail, channel, duration and view count, choose a resolution or audio-only, and follow the download in real time until the file is saved by your browser.

All media processing happens in the companion [Flask + yt-dlp backend](https://github.com/ghanshyamhadiya/Youtube_Downloader_Backend); this app talks to it over a small REST API.

## Features

- **URL analysis** — paste a YouTube link (or press Enter) to fetch video details, with inline error messages.
- **Video preview** — thumbnail, title, channel name, duration and formatted view count.
- **Quality selection** — up to three high-definition formats (1080p and above, including 1440p/2160p when available) and up to three standard formats (360p–720p), each with codec and estimated file size.
- **Audio-only mode** — switch to the *Audio Only* tab to download an MP3.
- **Live progress** — progress bar, percentage, download speed, time remaining and downloaded size, refreshed every 800 ms.
- **Automatic save** — when the backend reports `Complete`, the file is downloaded through the browser's native downloader.
- **Completion summary** — shows the thumbnail, resolution, file size and filename, with a button to start a new download.
- **Configurable API URL** — point the app at any backend with one environment variable.

## Responsible Use

This project is for personal and educational use. Only download content that you own or have explicit permission to download, and respect YouTube's Terms of Service and the copyright of content creators.

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI library | React 19 |
| Build tool / dev server | Vite 7 (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) + custom CSS variables |
| Icons | Lucide React |
| HTTP | Fetch API |
| Fonts | Google Fonts (Inter, Syne, DM Sans, Space Mono) |
| Linting | ESLint 9 (React Hooks + React Refresh plugins) |
| Backend | [Flask + yt-dlp API](https://github.com/ghanshyamhadiya/Youtube_Downloader_Backend) |

## How It Works

The app is a single page that moves through four screens, managed by state in `App.jsx`.

```mermaid
flowchart LR
    Home["HomeScreen<br/>paste URL"] -->|"POST /video-info"| Preview["PreviewScreen<br/>pick format"]
    Preview -->|"POST /start-download"| Downloads["DownloadsScreen<br/>live progress"]
    Downloads -->|"GET /progress/:id<br/>every 800 ms"| Downloads
    Downloads -->|"status = Complete<br/>GET /file/:id"| Complete["CompleteScreen<br/>summary"]
    Complete -->|"Start New Download"| Home
```

### Backend endpoints used

| Method | Endpoint | Used for |
| --- | --- | --- |
| `POST` | `/api/video-info` | Fetch metadata and available formats |
| `POST` | `/api/start-download` | Start a download and receive a `session_id` |
| `GET` | `/api/progress/<session_id>` | Poll progress, speed, ETA and status |
| `GET` | `/api/file/<session_id>` | Download the finished file |

## Project Structure

```text
Youtube_Downloader_Frontend/
├── index.html              # HTML entry point, page metadata and fonts
├── vite.config.js          # Vite config with React and Tailwind CSS plugins
├── eslint.config.js        # ESLint configuration
├── package.json            # Scripts and dependencies
├── public/                 # Static assets
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Screen state, download start and progress polling
    ├── index.css           # Tailwind import, theme variables and component styles
    ├── App.css             # Additional styles
    ├── utils.js            # API_URL, duration/quality helpers, format grouping
    ├── utils/api.js        # Preconfigured Axios instance (not currently used by the screens)
    ├── ThemeContext.jsx    # Theme provider with ripple transition (not currently mounted)
    └── screens/
        ├── HomeScreen.jsx      # URL input and analysis
        ├── PreviewScreen.jsx   # Video details and format selection
        ├── DownloadsScreen.jsx # Progress view for the active download
        └── CompleteScreen.jsx  # Completion summary
```

## Getting Started

### Prerequisites

- **Node.js** and **npm**
- A running instance of the [backend API](https://github.com/ghanshyamhadiya/Youtube_Downloader_Backend) (defaults to `http://localhost:5000`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/ghanshyamhadiya/Youtube_Downloader_Frontend.git
cd Youtube_Downloader_Frontend

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the app at `http://localhost:5173/`.

### Environment Variables

By default the app calls the backend at `http://localhost:5000/api`. To use a different backend, create a `.env` file in the project root:

| Variable | Description |
| --- | --- |
| `VITE_API_URL_NEW` | Base URL of the backend API, including the `/api` suffix |

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

### Production Build

```bash
npm run build
```

The output in `dist/` is a static site that can be deployed to any static host (for example Vercel or Netlify). Set `VITE_API_URL_NEW` in the host's environment settings before building.

## Related Repository

| Repo | Description |
| --- | --- |
| **Youtube_Downloader_Frontend** (this repo) | React + Vite UI |
| [Youtube_Downloader_Backend](https://github.com/ghanshyamhadiya/Youtube_Downloader_Backend) | Flask + yt-dlp API that does the downloading |

---

<div align="center">

### Author

**Ghanshyam Hadiya**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/ghanshyam-hadiya-13971b2bb/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ghanshyamhadiya)
[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://ghanshyamhadiya.vercel.app/)

</div>
