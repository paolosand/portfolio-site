// tabIt case study — sources: tabIt repo README.md, docs/HOW-IT-WORKS.md,
// docs/PROGRESS.md (~/PortfolioProjects/tabIt, v0.7.0) and Paolo's direction on
// the local-first backend decision. Hero clip is the README demo (a screen
// recording of the real extension on youtube.com); the app and extension are
// both renderers of one chart JSON.

export default {
  id: 'tabit',
  chapters: [
    {
      kicker: 'problem',
      title: "the tab you want doesn't exist",
      shape: 'poster',
      media: {
        type: 'video',
        src: '/work/tabit-demo.mp4',
        poster: '/work/tabit-demo-poster.jpg',
        caption: 'the extension on youtube — click "♪ get chords", watch it fetch, find chords, build the chart, then follow along',
      },
      blocks: [
        {
          type: 'prose',
          heading: 'the itch',
          body: `
a song grabs you and you want to play along right now — but the tab is paywalled, wrong, or simply doesn't exist. chord sites can only offer what someone took the time to transcribe, and plenty of what you'd love to play has no tab anywhere: an unreleased song, a live take, a friend's demo, your own recording.

tabit lives inside that moment. open any youtube video, click "♪ get chords", and it detects the chords, key, and scales from the audio itself, then follows along under the player karaoke-style — guitar still in hand. because it reads the audio instead of a database, you can play along to practically anything.`,
        },
      ],
    },
    {
      kicker: 'process',
      title: 'three layers, one contract',
      shape: 'long',
      blocks: [
        {
          type: 'image',
          src: '/work/tabit-pipeline.png',
          fullSrc: '/work/tabit-pipeline.png',
          alt: 'tabIt processing pipeline: a YouTube URL or audio file is ingested with yt-dlp and ffmpeg; the BTC chord model reads the original mix while librosa finds beats and tempo and Essentia the key; post-processing snaps chords to the beat grid, softens low-confidence ones and infers the meter, emitting a chart JSON rendered by both a React web app and the Chrome extension',
          caption: 'audio in, chart json out — the web app and the extension are just renderers',
        },
        {
          type: 'prose',
          heading: 'the pipeline',
          body: `
three layers share one contract — the chart json — and the web app and the chrome extension are both just renderers of it.

the engine (python) turns audio into chords, key, suggested scales, and a beat grid. a single model does the hard part: btc, a bi-directional transformer for chord recognition (park et al., ismir 2019), reads the original mix. librosa handles beats and tempo, essentia the key, and a post-processing pass snaps chord changes to the beat grid, merges flicker, and infers the meter from where changes land — so the chart gets real bar lines instead of assuming 4/4.

it didn't start this simple. the first engine ran demucs source separation, then crema on the harmonic mix and crepe on the isolated bass, reconciling the two into slash chords like a/c#. it worked, but cost a ~2 gb install. in v0.4.0 i swapped it for btc alone and measured instead of guessing: on the same eleven songs, accuracy went up (0.75 → 0.79 majmin), the install dropped to under 1 gb, and the price was slash chords — a trade i'd make again.

everything lands in one json file. the mv3 extension renders it as a beat ribbon that embeds under the youtube player; the react web app renders the same data as a full paper sheet, and is the way in for local audio files.`,
        },
      ],
    },
    {
      kicker: 'the decision',
      title: 'your machine, not the cloud',
      shape: 'long',
      blocks: [
        {
          type: 'image',
          src: '/work/tabit-local-first.png',
          fullSrc: '/work/tabit-local-first.png',
          alt: 'two backend architectures compared. rejected — cloud backend: extension to a data-center API to yt-dlp, suffering a shared-queue that congests under load, YouTube blocking data-center IPs, and paid GPU scaling. chosen — local helper: extension to a localhost background login service, installed with one curl command, using a residential IP for clean YouTube pulls, running on the full local GPU with detection stages in parallel, and private, free, and queue-free',
          caption: "the backend runs on the listener's own machine, not a shared server",
        },
        {
          type: 'prose',
          heading: 'why local-first',
          body: `
the extension needs a real model behind it — a transformer, an audio pipeline, a yt-dlp download. the reflexive answer is a cloud backend. tabit does the opposite: the backend runs on the listener's own machine, installed with a single curl command as a background service that starts at login.

it isn't just cheaper, it's better. there's no shared server to congest — each person's requests run on their own hardware, often faster than a shared box would allow. youtube throttles and blocks downloads coming from data-center ips, but a request from a residential machine pulls clean. and a modern laptop, especially an apple-silicon macbook, has the gpu and cores to run the model and the key and beat stages in parallel, with weights kept warm between songs.

the honest cost is install friction. tabit pays it down: one installer provisions everything, the service self-manages (tabit status / logs / update / uninstall), and when the helper is off the extension walks you through setup, says so plainly, and recovers on its own once it's back. the helper listens on 127.0.0.1 only, with a guard against dns rebinding and cross-site writes — and by default nothing leaves your machine.`,
        },
      ],
    },
    {
      kicker: 'the hard parts',
      title: "honest about what it doesn't know",
      shape: 'long',
      detour: true,
      blocks: [
        {
          type: 'prose',
          heading: 'confidence, surfaced',
          body: `
chord detection is genuinely hard. the state of the art sits around 72% on seventh chords, and human experts only agree about 54% of the time on the complex ones. a tool that hides that uncertainty behind confident-looking output is quietly lying.

tabit doesn't. chords the model is unsure about — or that fall outside the detected key — render visibly softer, present but flagged as a guess. and the number is public: on 11 hand-labeled beatles songs, scored with mir_eval against the live youtube pipeline, the shipped engine gets 0.79 majmin (0.74 with sevenths), ranging from 0.48 on a hard day's night to 0.90 on eleanor rigby. that's one artist and one era, so the readme calls it a directional signal, not a promise.`,
        },
        {
          type: 'image',
          src: '/work/tabit-extension.png',
          fullSrc: '/work/tabit-extension.png',
          alt: 'the tabIt ribbon embedded under a youtube video: the tabIt wordmark with key A major, 157 bpm and the A major pentatonic scale, transpose controls, then a strip of beat cells with an amber highlighter on the current beat, the next chord A waiting ahead, and a readout reading Now: Dmaj7, Next: A in 3 beats',
          caption: 'the beat ribbon under the player — the amber sweep, the current chord, and the next one flagged before it arrives',
        },
      ],
    },
    {
      kicker: 'solution',
      title: 'click, wait a minute, play',
      shape: 'text-poster',
      blocks: [
        {
          type: 'highlights',
          items: [
            'live on the chrome web store — mv3 extension, python helper, and react web app, all around one shared chart json',
            'btc transformer chord recognition + librosa beats + essentia key, with meter-aware bar lines',
            '0.79 majmin on 11 hand-labeled beatles songs (mir_eval) — published with its caveats, not hidden',
            'one-line macos installer provisions python 3.11, a static ffmpeg, and model weights as a login service',
            'about a minute for a new song, instant on every repeat · no accounts, no tracking, analysis stays on your mac',
          ],
        },
        {
          type: 'prose',
          heading: 'where it is',
          body: `
tabit shipped — the extension is on the chrome web store at v0.7.0, with a one-line installer for the helper and an opt-in feedback loop (report a bad transcription, or opt in to share charts) so the engine can keep getting better. it's a portfolio and learning project and says so: non-commercial, because the btc weights carry no stated licence, and measured on one artist and era. next up is a signed menubar app so installing needs no terminal at all. it's the tool i wanted every time a song grabbed me and the tab wasn't there.`,
        },
      ],
    },
  ],
};
