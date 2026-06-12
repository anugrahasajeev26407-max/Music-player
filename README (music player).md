# 🎵 Melodiq – Music Player Interface

> Internship Project | Intern ID: **CITS1125**

A responsive Music Player Interface built with vanilla HTML, CSS and JavaScript as part of a Frontend Web Development internship.

---

## 🌐 Live Demo

[Click here to view the live project](https://yourusername.github.io/music-player/)

> Replace `yourusername` with your actual GitHub username after deploying.

---

## 📸 Features

- ▶️ **Play / Pause / Next / Previous** controls
- 🔀 **Shuffle mode** — plays songs in random order
- 🔁 **Repeat mode** — loops the current song
- ⏱️ **Real-time progress bar** — clickable to seek anywhere in the song
- 🔊 **Volume slider** — adjusts audio level
- 🎧 **Animated album art** — spins while playing
- 📊 **Live EQ badge** — animated equalizer bars during playback
- 🎼 **Genre filter tabs** — All, Synth, Jazz, Pop, Lo-Fi
- 🔍 **Search bar** — filter songs by title or artist
- ❤️ **Like / Unlike** songs with heart toggle
- 🎵 **Real audio playback** using the HTML5 Audio API
- 📱 **Fully responsive** — works on mobile, tablet and desktop

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure & Audio API |
| CSS3 | Styling, animations, EQ bars, spin effect |
| JavaScript (ES6) | Playback logic, filters, search, events |
| Google Fonts | Syne + DM Sans typefaces |

No frameworks. No libraries. No build tools — pure vanilla web technologies.

---

## 📁 Project Structure

```
music-player/
├── index.html    # Main HTML structure
├── style.css     # All styling and animations
├── script.js     # Song data, audio logic, controls
├── README.md     # Project documentation
└── *.mp3         # Your audio files (place in same folder)
```

---

## 🚀 How to Run Locally

1. Clone or download this repository
2. Add your `.mp3` files into the `music-player/` folder
3. Update the `src` field in `script.js` to match your file names:
```js
src: "your-song.mp3"
```
4. Double-click `index.html` — opens in any browser, no server needed!

```bash
# Or via terminal
cd music-player
open index.html        # macOS
start index.html       # Windows
```

---

## 🎵 Adding Your Own Songs

Open `script.js` and update the songs array:

```js
const songs = [
  {
    id: 1,
    title: "Song Name",
    artist: "Artist Name",
    album: "Album Name",
    emoji: "🎵",
    genre: "pop",
    src: "your-song.mp3"   // filename of your MP3
  },
  // add more songs...
];
```

> All MP3 files must be placed in the **same folder** as `index.html`.

---

## 🎓 Internship Details

| Field | Details |
|---|---|
| Intern ID | CITS1125 |
| Domain | Frontend Web Development |
| Project No. | 1 of 4 |
| Project Title | Music Player Interface |

---

## 📌 How It Works

1. Songs are stored as a JavaScript array with metadata and audio file paths
2. The HTML5 `Audio` object handles all real playback
3. `audio.timeupdate` event updates the progress bar in real time
4. `audio.ended` event auto-advances to the next song
5. Genre filter and search bar dynamically re-render the playlist
6. Like/unlike state is stored in a JavaScript `Set` during the session

---

## 🙌 Acknowledgements

- Fonts via [Google Fonts](https://fonts.google.com)
- Built as part of a Frontend Web Development internship program
