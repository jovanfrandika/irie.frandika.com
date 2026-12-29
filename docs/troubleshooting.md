---
title: Troubleshooting
---

# Troubleshooting

## "irie needs your own Spotify app's client ID"

Your config has no `client_id`. Follow [Set up your Spotify app](getting-started/spotify-app.md).

## "Spotify asked irie to pause" / "quota looks used up"

Spotify limits how many requests a Personal-tier app can make, and every
machine using your client ID shares that limit. irie pauses for as long as
Spotify asks, and doubles the pause if Spotify refuses again straight away (up
to 15 minutes).

- Close irie on machines you aren't using.
- Wait it out: it clears by itself.
- The log shows each pause: `~/Library/Caches/irie/irie.log`.

## Login fails or "redirect URI mismatch"

The `redirect_uri` in your config must exactly match one of the redirect URIs
in your Spotify app's settings, including `https://` and the path. Add both
`https://irie.frandika.com/callback` and `http://127.0.0.1:8989/login` in the
dashboard, then run `irie login`.

If the Spotify account you're logging in with isn't the app's owner, add it
under **User Management** in the dashboard first.

## Logging in over SSH

Set `redirect_uri = "https://irie.frandika.com/callback"`, run `irie login`,
open the link it prints in a browser on any machine, and after approving,
paste the link from the irie page back into the terminal.

## No sound

- Check irie is the playing device: the header shows `♪` and the device
  name. Press `d` to switch to it.
- Check your Mac's output device and volume.
- Restart irie: the player helper starts with it.

## The visualizer stays flat

The visualizer needs macOS 14.2 or newer, irie as the playing device, and the
audio-recording permission. Allow irie in **System Settings → Privacy &
Security → Screen & System Audio Recording → System Audio Recording Only**, then
restart irie. The Now Playing view says what's missing.

## The Touch Bar doesn't show irie

- Tap `♪` in the Control Strip to bring it back.
- Check `touch_bar` isn't `false` in your config.
- Restart irie.
