<p align="center">
  <img src="assets/readme/header-banner.svg" alt="Animated RPS Arena banner: Rock, Paper, and Scissors glow and float" width="100%" />
</p>

<h1 align="center">
  <img src="assets/icons/logo.png" alt="" width="72" height="72" style="vertical-align: bottom;" />
  RPS&nbsp;ARENA
</h1>

<p align="center">
  <strong>Read the throw. Outsmart the rival. Own the round.</strong><br />
  A camera-optional Rock-Paper-Scissors arena with adaptive AI, strategy training, and a solo career.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/WEB-Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/PLAY-Manual%20or%20Camera-38BDF8?style=for-the-badge" alt="Manual or camera play" />
  <img src="https://img.shields.io/badge/CAREER-Local%20Progress-C084FC?style=for-the-badge" alt="Local solo career" />
  <img src="https://img.shields.io/badge/ANDROID-APK-34D399?style=for-the-badge&logo=android&logoColor=white" alt="Android APK available" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-2ea44f?style=for-the-badge" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="https://rps-arena.ksnaman2006.workers.dev/">
    <img src="https://img.shields.io/badge/%F0%9F%9A%80%20Play%20RPS%20Arena-Online-fbbf24?style=for-the-badge&labelColor=08070b" alt="Play RPS Arena Online" />
  </a>
  <a href="downloads/RPS-Arena.apk">
    <img src="https://img.shields.io/badge/%E2%AC%87%20Download-Android%20APK-22C55E?style=for-the-badge&logo=android&logoColor=white" alt="Download Android APK" />
  </a>
</p>

<p align="center">
  <a href="#showcase">Showcase</a>
  &nbsp;·&nbsp;
  <a href="#the-arena">The arena</a>
  &nbsp;·&nbsp;
  <a href="#features">Features</a>
  &nbsp;·&nbsp;
  <a href="#quick-start">Quick start</a>
  &nbsp;·&nbsp;
  <a href="#android-apk">Android APK</a>
  &nbsp;·&nbsp;
  <a href="#how-gesture-recognition-works">Gesture AI</a>
  &nbsp;·&nbsp;
  <a href="#deploy-to-cloudflare-pages">Deploy</a>
</p>

## Showcase

<p align="center">
  <img src="assets/readme/arena-showcase.gif" alt="Animated RPS Arena showcase: Maya and Kai face off in the arena" width="100%" style="border-radius: 12px;" />
</p>

<p align="center">
  <sub><i>Maya and Kai wait for your next move…</i></sub>
</p>

<p align="center">
  <img src="assets/readme/divider.svg" alt="" width="100%" />
</p>

## Contents

- [Showcase](#showcase)
- [The arena](#the-arena)
- [Features](#features)
- [Quick start](#quick-start)
- [Android APK](#android-apk)
- [How gesture recognition works](#how-gesture-recognition-works)
- [Privacy and saved progress](#privacy-and-saved-progress)
- [Train the model](#train-the-model)
- [Deploy to Cloudflare Pages](#deploy-to-cloudflare-pages)
- [License](#license)
- [Project map](#project-map)
- [Credits](#credits)

## The arena

RPS Arena turns the classic three-throw game into a responsive, camera-optional
experience. Challenge adaptive AI opponents, practice counters in **Strategy
Lab**, and track XP, ranks, streaks, and achievements in the combined
**Profile & Career** section.

No account is required. Manual play works without a camera; gesture play is
opt-in.

<p align="center">
  <img src="assets/readme/rps-cycle.svg" alt="Rock Paper Scissors cycle: Rock beats Scissors, Scissors beats Paper, Paper beats Rock" width="72%" />
</p>

<p align="center">
  <sub><i>Rock crushes Scissors · Scissors cut Paper · Paper covers Rock</i></sub>
</p>

<p align="center">
  <img src="assets/readme/divider.svg" alt="" width="100%" />
</p>

## Features

| Feature | What you get |
| --- | --- |
| **Play your way** | Choose manual Rock-Paper-Scissors or optionally enable camera gestures. |
| **Guided first steps** | Take the animated welcome-page tour to learn the controls, match settings, audio, and extra modes. |
| **Adaptive rivals** | Maya and Kai learn from your recent throws and adjust their strategy. |
| **Strategy Lab** | Practice counters and learn habits for mixing up your moves. |
| **Profile & Career** | Manage your saved player name and review XP, stats, round history, and achievements together. |
| **A living arena** | Animated characters, match reactions, voice options, sound effects, and generative music. |
| **Built for phones** | Responsive controls, touch-friendly layouts, and installable web-app icons. |

<p align="center">
  <img src="assets/readme/divider.svg" alt="" width="100%" />
</p>

## Quick start

The web game is a static site: there is no backend and no build step. Serve the
project folder over localhost or HTTPS, then open the local address.

```powershell
python -m http.server 8000
```

Open **http://localhost:8000**. Camera access requires HTTPS or localhost;
manual play does not need camera permission.

### Choose a play mode

1. Start with **manual play** for a camera-free match.
2. Choose a rival and match format.
3. Select **camera gestures** only if you want to play with your hand.
4. Open **Profile & Career** from the game menu to see your progress, or visit **Strategy Lab** to practice.

## Android APK

<p align="center">
  <a href="downloads/RPS-Arena.apk">
    <img src="https://img.shields.io/badge/Download-RPS%20Arena%20for%20Android-22C55E?style=for-the-badge&logo=android&logoColor=white" alt="Download RPS Arena Android APK" />
  </a>
</p>

**[Download RPS-Arena.apk](downloads/RPS-Arena.apk)** · 11 MB

This is a separately packaged Android build and may not update alongside the
Cloudflare-hosted web app. Android may ask you to allow installs from your
browser or file manager. For public downloads, this GitHub repository must be
public; a private repository only permits downloads by authorized users.

<p align="center">
  <img src="assets/readme/divider.svg" alt="" width="100%" />
</p>

## How gesture recognition works

Camera play uses two classifiers that share the same MediaPipe hand landmarks:

<p align="center">
  <img src="assets/readme/pipeline.svg" alt="Gesture recognition pipeline: camera, MediaPipe, neural classifier, geometry fallback, smoothing, final move" width="100%" />
</p>

1. **MediaPipe Hand Landmarker** detects 21 hand keypoints in the browser.
2. **Neural classifier** reads a compact feature vector and classifies Rock,
   Paper, Scissors, or an uncertain/no-throw frame.
3. **Geometry fallback** gives a second opinion when the neural model is
   uncertain.
4. **Temporal smoothing** stabilizes frame-by-frame predictions before a move
   is shown.

The game displays which engine supplied a prediction, so fallback activity is
visible during play.

### Model evaluation

The neural classifier was trained and evaluated on synthetic hand-kinematics
data, not a collection of real camera photos. Its held-out synthetic test set
reported **98.02% overall accuracy**:

| Class | Precision | Recall | F1 |
| --- | ---: | ---: | ---: |
| Rock | 97.3% | 99.1% | 98.2% |
| Paper | 98.3% | 99.3% | 98.8% |
| Scissors | 98.9% | 99.3% | 99.1% |
| No throw | 97.6% | 94.4% | 96.0% |

An additional synthetic orientation sweep passed **165/165** cases. These
results are not a promise of real-world camera accuracy: lighting, camera
quality, hand position, and individual gestures can affect recognition.

<details>
  <summary><strong>Classifier and dataset details</strong></summary>

  The compact neural network uses 20 inputs, hidden layers of 48 and 24 units,
  and four softmax outputs. Its 36,000 labeled synthetic examples vary finger
  curl and spread, 3D rotation, scale, and tracking noise. Separate validation
  and test sets are used.

  The geometry fallback uses finger curl, joint angles, and the index/middle
  finger gap. It runs only when the neural model is unsure, rather than adding
  a second full hand-detection pass.

</details>

<p align="center">
  <img src="assets/readme/divider.svg" alt="" width="100%" />
</p>

## Privacy and saved progress

| Data | How it is handled |
| --- | --- |
| **Career progress** | Saved in this browser's Local Storage as `rpsArena.soloProgress.v1`. It remains after closing the app, but does not sync across devices. Clearing this site's data resets it. |
| **Player profile** | Name and selected gender are saved in this browser's Local Storage as `rpsArena.playerProfile.v1`. The welcome screen greets returning players and the name is prefilled. |
| **Round history** | The latest 50 rounds are saved in this browser's Local Storage as `rpsArena.matchHistory.v1`. Resetting the score does not erase this history. |
| **Account and login** | There is no account system, authentication, or server-side player database. |
| **Play and voice preferences** | Saved locally in this browser. |
| **Camera** | Optional; camera play is only requested after the player chooses that mode. |
| **ElevenLabs voice** | Optional. A user-provided API key is stored in browser storage; when enabled, spoken text is sent directly from the browser to ElevenLabs. |

Anyone using the same browser profile may be able to access its Local Storage.
Avoid saving an ElevenLabs key on a shared device.

## Train the model

The optional model-training tools use TensorFlow.js and run on CPU:

```powershell
cd training
npm install
node src/generateDataset.mjs
node src/train.mjs
node src/validateRobustness.mjs
```

The generated weights are written to `model/`. Training is not required to
play or deploy the game.

<p align="center">
  <img src="assets/readme/divider.svg" alt="" width="100%" />
</p>

## Deploy to Cloudflare Pages

RPS Arena is static, so Cloudflare Pages needs no framework installation or
build command.

### Git-connected deployment

1. Push this project to a GitHub repository.
2. In Cloudflare, open **Workers & Pages → Create application → Pages → Import
   an existing Git repository**.
3. Select the repository and production branch.
4. Set **Framework preset** to **None**, leave **Build command** empty, and set
   **Build output directory** to `.`.
5. Choose **Save and Deploy**.

Cloudflare Pages will redeploy when changes are pushed to the production
branch. The [`_headers`](_headers) file supplies security headers and the
JavaScript MIME type needed for the `.mjs` classifier module.

<p align="center">
  <a href="https://rps-arena.ksnaman2006.workers.dev/"><strong>🌐 Live demo: rps-arena.ksnaman2006.workers.dev</strong></a>
</p>

## License

Original RPS Arena materials owned by **@karanveernov-png** are licensed under
the [MIT License](LICENSE). Third-party libraries, models, images, audio,
fonts, trademarks, and other assets are excluded and remain under their own
terms; see [Credits](#credits) and the notices that accompany those materials.

## Project map

| Path | Purpose |
| --- | --- |
| [`index.html`](index.html) | Splash screen, onboarding, arena, and game interface |
| [`training.html`](training.html) | Strategy Lab and counter drill |
| [`career.html`](career.html) | Legacy standalone career view; the in-game Profile & Career section is the main destination |
| [`js/`](js/) | Game engine, AI, gesture recognition, and progression |
| [`model/`](model/) | Trained classifier weights and metrics |
| [`assets/`](assets/) | Character art, icons, sounds, and showcase media |
| [`assets/readme/`](assets/readme/) | Animated banner, diagrams, and showcase artwork for this README |
| [`downloads/RPS-Arena.apk`](downloads/RPS-Arena.apk) | Android installation package |

## Credits

- [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker)
  provides browser-based hand tracking.
- Sound effects use licensed [Mixkit](https://mixkit.co/license/) clips.
- Optional text-to-speech uses the
  [ElevenLabs API](https://elevenlabs.io/docs/api-reference/text-to-speech/convert)
  directly from the browser.

<p align="center">
  <img src="assets/readme/divider.svg" alt="" width="100%" />
</p>

<p align="center">
  <img src="assets/readme/arena-banner.svg" alt="RPS Arena divider" width="60%" />
</p>

<p align="center">
  <strong>Choose your move. Read the room. Make your mark.</strong><br />
  <sub>RPS Arena · Manual or camera play · No account required</sub>
</p>
