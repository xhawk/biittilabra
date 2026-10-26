# Biittilabra

A browser-based step sequencer and drum machine built with React, TypeScript, and Vite. Create beats, sequence patterns, and jam in your browser.

![Biittilabra Screenshot](src/assets/hero.png)

## Features

- **16-step sequencer** with adjustable pattern length (8–32 steps)
- **Built-in drum sounds**: Kick, Snare, Hi-Hat (open/closed), Clap, Tom (Hi/Lo)
- **Per-track Hi/Lo variants** for sound variation
- **Tempo control** (60–200 BPM)
- **Click-to-toggle step programming**
- **Track naming and removal**
- **Real-time audio playback** via Web Audio API
- **Keyboard-friendly** dark UI

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Usage

1. Click **Play** to start/stop the sequencer
2. Click steps in the grid to toggle them on/off
3. Adjust **Tempo** and **Steps** in the transport bar
4. Rename tracks by clicking their names
5. Remove tracks with the × button

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** for fast dev/build
- **Web Audio API** for sample playback
- **Oxlint** for linting
- Zero external UI libraries — plain CSS

## Project Structure

```
src/
├── components/       # React components
│   ├── Sequencer.tsx    # Main sequencer view
│   ├── TrackRow.tsx     # Individual track row
│   ├── StepButton.tsx   # Single step button
│   ├── Transport.tsx    # Play/stop/tempo/steps controls
│   └── AddTrack.tsx     # Add new track dialog
├── hooks/            # Custom React hooks
│   ├── useSong.ts       # Song state management
│   ├── useSequencer.ts  # Sequencer timing logic
│   └── useAudio.ts      # Web Audio API wrapper
├── utils/
│   └── audio.ts         # Audio buffer loading
├── types/
│   └── index.ts         # TypeScript types
├── App.tsx
└── main.tsx
```

## Audio

Samples are loaded from `public/sounds/` on first play. The app uses `AudioContext` with a gain node for master volume. All samples are mono WAV files.

## License

MIT