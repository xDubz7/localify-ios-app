# Localify — iOS app

The Localify web player (build 5.17) wrapped in a Capacitor shell, so it
installs as a real app. Same design, same features — the HTML player is
the base. Local files only; songs and library live in the app's own
storage on the phone, exactly like the web player, and nothing is
uploaded anywhere.

**Build A1.0** lifts the limits that came from running in a browser
page:

- **Persisted fine analysis.** The web build computes the fine waveform
  data behind the scroll strip, Scope and the stage visuals, uses it,
  and throws it away. The app keeps every computed window in an
  `analysis` store (measurements only, never audio; LRU-capped) and
  reads ahead while a song plays, so the waveform and stage detail is
  already there when you seek — and still there after a restart.
- **A real audio session.** Playback runs with the app's background
  audio mode, so play/pause from AirPods, the car or the lock screen
  talks to an app instead of a suspended browser page. The web build's
  5.17 self-heal stays on as a backup.

## How it is built

There is no Mac in the loop. GitHub Actions compiles the app on a macOS
runner (`.github/workflows/build-ios.yml`, manual trigger):

1. `npm ci`
2. `npm run ios:sync` — stages the player from `app-src/` into `www/`
   (`tools/stage_player.js`) and syncs it into the Xcode project
3. `xcodebuild` with signing disabled → unsigned `.app`
4. Packaged as `Localify-unsigned.ipa` and uploaded as a workflow artifact

The unsigned IPA is installed with **SideStore**, which re-signs it with
a free Apple ID on the phone.

`app-src/version.txt` names the same build as the player's `BUILD`
(`A1.0`), so the player's self-update check compares the bundle against
itself and never offers an update the app cannot take. App updates ship
as new builds.

The icon and splash PNGs under `ios/App/App/Assets.xcassets` are binary
files; they were added through the GitHub website because the automated
push route only carries text files.
