# Projects

## CHULOOPA — Real-Time Intelligent Drum Looper (MFA Thesis)
**Technologies:** ChucK 1.5.x (ChuGL, STK, MiniAudicle), Python (torch, scikit-learn, librosa, python-osc), Gemini API (optional cloud backend), Ableton Live (via IAC Driver)
**GitHub:** https://github.com/paolosand/CHULOOPA
**Paper:** "Loops That Listen: A Voice-Controlled Dynamic Drum Looper with AI Variation" (Sandejas, Cheng, Kapur), published at AIMC 2026 (Berlin) — https://zenodo.org/records/22282851

MFA thesis project. Real-time intelligent drum looper for live performance by beatboxers, solo musicians, and live loop performers. The accompanying paper is peer-reviewed and publicly published — safe to cite/link when a visitor asks about CHULOOPA, publications, or research.

**Architecture (three processes, all communicating via OSC):**
1. `chuloopa_main.ck` — ChucK: real-time audio playback, MIDI output, ChuGL visuals. Listens on OSC port 5000.
2. Python variation generator — AI inference (drum variation generation). Listens on OSC port 5001.
3. `spice_detector.ck` — ChucK: analyzes live audio energy every 500ms, streams composite spice level via OSC.

**Beatbox classification pipeline:**
- MFCC-13 feature extraction → user-trained KNN classifier (k=3) → kick / snare / hi-hat detection → MIDI to Ableton Live via macOS IAC Driver
- User records 10+ samples per class in a one-time training session; classifier is personalized per performer

**AI variation engine:**
- GPTBarPair decoder by Jake Chen (CalArts MFA 2025)
- 6-layer decoder-only Transformer, 256-dim embeddings, 8 attention heads, 4.8M parameters
- 42-token vocabulary trained on 12,085 bar pairs from the Expanded Groove MIDI Dataset
- Given a recorded 16-step drum pattern encoded as P/N grid tokens, generates 5 variations at spice levels 0.2 / 0.4 / 0.6 / 0.8 / 1.0
- Alternative Transformer-LSTM backend also available

**Spice system:**
- `spice_detector.ck` analyzes live audio energy every 500ms → composite spice level via OSC
- `chuloopa_main.ck` selects matching variation at each loop boundary using a rolling 4-bar spice average
- User-adjustable spice ceiling via MIDI CC 74

**ChuGL visualization:**
- Polyhedra (cube / octahedron / dodecahedron / icosahedron) pulse on each drum hit
- Color encodes state: gray=idle, blinking red=recording, blue=playback, blue→yellow→red gradient tracks variation index
- Live spice slider updates every 500ms

**OSC protocol:**
- `/chuloopa/bank_ready` Python→ChucK: all variants ready
- `/chuloopa/variation_available` Python→ChucK: index + spice level
- `/chuloopa/spice` spice_detector→ChucK: 0.0–1.0
- `/chuloopa/regenerate` ChucK→Python: on-demand regeneration

---

## tabIt — Play-Along Chords from Any Song's Audio
**Technologies:** Python 3.11 (BTC chord transformer on PyTorch, librosa, Essentia, yt-dlp, FFmpeg), FastAPI, React 19 + TypeScript, Vite, Chrome Extension (Manifest V3), uv + static ffmpeg (one-line installer), Supabase (opt-in feedback)
**GitHub:** https://github.com/paolosand/tabIt
**Chrome Web Store:** https://chromewebstore.google.com/detail/kapdioliloodbbjhomdipnmaiedieinn

Shipped (v0.7.0, live on the Chrome Web Store; macOS only). Open any YouTube video, click "♪ Get chords" under the player, and tabIt detects the chords, key, and suggested scales from the audio itself, then follows along karaoke-style as the music plays. Built to cover songs that have no tab anywhere (unreleased songs, live versions, friends' demos, your own recordings), because it reads the audio instead of a transcription database. A web app (React) is the second renderer and the way to analyze a local audio file.

**Architecture (the chart JSON is the contract):**
1. Engine (Python) — audio → chords + key + scales + beat grid + meter → chart JSON.
2. Helper (FastAPI, disk cache, job queue) — runs on the user's own Mac as a launchd login service, managed with the `tabit` CLI (status / logs / update / uninstall).
3. Chrome extension (MV3) — a beat ribbon injected under the YouTube player. The React web app renders the same chart JSON.

**Engine:**
- Chords come from BTC, the Bi-directional Transformer for Chord Recognition (Park et al., ISMIR 2019), reading the original mix. Its code is vendored; the pretrained weights are downloaded at first use and the authors state no licence for them, so tabIt is non-commercial.
- librosa handles beats and tempo; Essentia handles key detection; post-processing snaps chords to the beat grid, lowers confidence for chords outside the detected key, simplifies low-confidence exotic chords, and infers the meter from where chord changes land so the ribbon has real bar lines.
- Engine history: v0.3.x ran Demucs source separation + crema (harmonic mix) + CREPE (bass stem) to produce slash chords like A/C#, at the cost of a ~2 GB install. In v0.4.0 Paolo replaced it with BTC alone: the install dropped to ~0.95 GB and accuracy rose on the same benchmark (0.75 → 0.79 majmin). The trade-off: there are no slash chords anymore. The old pipeline is still installable via the v0.3.1 tag.

**Measured accuracy:** on 11 hand-labeled Isophonics Beatles songs, scored with mir_eval against the live YouTube pipeline, the shipped engine scores 0.79 majmin, 0.74 with sevenths (per-song majmin from 0.48 on A Hard Day's Night to 0.90 on Eleanor Rigby). Paolo is upfront that it's one artist and era — a directional signal, not a promise.

**Local-first backend (a key design decision):**
- The extension talks to a backend that runs on the user's OWN machine (127.0.0.1:28224), not a cloud server. It installs with a one-line curl command as a background login service.
- Why local-first beats cloud here: no shared-server congestion (each user's requests run on their own hardware); YouTube blocks/throttles downloads from data-center IPs, but a residential machine pulls clean; it uses local hardware and keeps model weights warm; and it's private and free to run — no accounts, no tracking, analysis stays on the Mac.
- The tradeoff (install friction) is mitigated by a one-line installer (provisions Python 3.11 via uv, a static ffmpeg, and the model weights) and a guided "helper is off" state in the extension that recovers on its own once the service is back. The helper accepts loopback requests only, with a guard against DNS rebinding and cross-site writes.

**Honest confidence:** chord detection is imperfect (state of the art is ~72% on 7th chords; human experts agree only ~54% on complex ones). Chords the model is unsure about, or that fall outside the detected key, render visibly softer — never hidden or faked. In the web app a chord can be clicked to correct it; edits persist locally.

**Practice features & feedback loop:** key/tempo/scale chips, one-tap transpose, karaoke-style lookahead (the next chord is flagged before it arrives), auto-scroll; the extension is ad-aware (pauses with the ad) and SPA-navigation safe. Two optional features send data to the developer: a "Report bad transcription" button and an off-by-default "Help improve tabIt" setting (stored in Supabase; audio, YouTube account details and browsing history are never sent). A new song takes about a minute to analyze; repeats are instant from the disk cache. Next on the roadmap: a signed menubar app so installing needs no Terminal.

---

## ASCII Drone Synth — Gesture-Controlled Web Synthesizer
**Technologies:** Tone.js, Three.js (WebGL + GLSL), MediaPipe Hands, vanilla JS
**Live demo:** https://paolosand.github.io/ascii_drone/
**GitHub:** https://github.com/paolosand/ascii_drone (public)

Browser-based gestural instrument for live performance and songwriting. No keyboard, no mouse.

**Audio synthesis:**
- Four-voice major chord (root, fifth, octave, third) from 8 oscillators
- Dual-channel crossfade: triangle (warm) and sawtooth (bright) banks run simultaneously; crossfade avoids clicks
- Effects chain: filter → chorus → stereo widener → reverb
- Circle of fifths overlay enables key changes via pinch gesture

**Hand tracking (MediaPipe at up to 30fps):**
- Right fist (hold 450ms then rotate): timbre crossfade + filter sweep
- Left fist: stereo width + visual hue drift
- Pinch (index + thumb): circle of fifths for root key selection
- 450ms hold-to-activate reduces accidental triggers during performance

**WebGL ASCII rendering:**
- `THREE.InstancedMesh` + custom GLSL shaders (`ascii.vert` / `ascii.frag`)
- Each ASCII character is a separate GPU instance; character index and color update every frame from live webcam pixel data

**Platform details:** Chrome/Edge only. iOS silent mode workaround via silent audio file on first interaction.

---

## Stratpoint AI Labs — Confidential Client Research (NDA)
**Technologies (general):** Python, scikit-learn, pandas, AWS SageMaker, OpenCV

ML and computer-vision research engineering at Stratpoint's AI labs for a confidential client partnership. Paolo completed ML screening tasks — predictive modeling and computer-vision feature-matching pipelines, >95% model accuracy — that secured a major research partnership, then built a research-paper chat assistant (Gemini API, LangChain, ReAct, Semantic Scholar).

[CONFIDENTIAL — under NDA. Do NOT share the client, industry, application domain, datasets, specific algorithms, or detailed results. If asked for specifics, say it's covered by an NDA and invite the visitor to email Paolo directly at pjsandejas@gmail.com.]

---

## HAI — Head as Interface
**Technologies:** Arduino (C), Max/MSP, ChucK (OSC bridge experiments)
**Demo:** https://www.youtube.com/watch?v=rxaJTSi7KDY

Wearable gestural instrument for DJs and dancers. Two ultrasonic distance sensors on either side of the head turn the body into a controller.

**Hardware:** Arduino reads two HC-SR04 ultrasonic sensors (one per ear) → serial to Max/MSP.

**Signal chain:**
- Left sensor → lowpass filter cutoff (underwater effect)
- Right sensor → playback speed / pitch (slow-down / stretch)
- Implemented across 4 iterations (`vibeHatInterface_v1` through `v4`) with a `ultrasonicFilter_v2` DSP abstraction
- FM synthesis patch (`potentiometerFMsynth.maxpat`) for extended sound design

---

## Parallel Paths — AI × Music Art Installation
**Technologies:** Gemini API (co-writing), Suno (co-production)
**Listen:** https://soundcloud.com/paolosand/sets/inbetweens

Exhibited as a listening installation at CalArts (2024).

Two albums shown side by side:
- *The World Is So Small* (2024) — debut album, made conventionally
- *Inbetweens* (2024) — made in 2 weeks with AI

Rule set: Gemini handles co-writing, Suno handles co-production. AI provides bones (melody, structure, chords); Paolo finalizes phrasing, adds elements, shapes the final work.

The project asks: what does responsible, artist-driven AI look like in a creative context?

## What a visitor can try (quick guide)

- **ASCII Drone Synth** — runs instantly in the browser (webcam hand tracking, no install): https://paolosand.github.io/ascii_drone/
- **tabIt** — install from the Chrome Web Store (macOS only; a one-line installer sets up the local helper): https://chromewebstore.google.com/detail/kapdioliloodbbjhomdipnmaiedieinn. A demo video is in its case study on the portfolio.
- **CHULOOPA** — can be installed from GitHub, but it takes some setup today: the official ChucK 1.5.x+ installer (with ChuGL), Python 3.10 or 3.11 in a virtual environment, macOS Input Monitoring and Microphone permissions for the sample recorder, and a MIDI controller with a CC 74 knob plus a microphone (a DAW such as Ableton via the IAC Driver is how the drum hits are heard). It is not a browser demo. The quickest way to see it is the full system demo video in its case study on the portfolio; the README walks through setup: https://github.com/paolosand/CHULOOPA
- **HAI · Head as Interface** — hardware piece; watch the video: https://www.youtube.com/watch?v=rxaJTSi7KDY
- **Parallel Paths** — listen to the album: https://soundcloud.com/paolosand/sets/inbetweens
