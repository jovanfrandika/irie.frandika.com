---
title: FAQ
---

# FAQ

## Why do I need my own Spotify app?

Spotify gives each app a limited request quota. Apps that share one client ID
across many users run out quickly, so irie uses yours: it's free, and the
quota is yours alone.

## Can I use Spotify Jam?

Not from irie. Spotify has no public API for Jams. Start one from the Spotify
app on your phone; its queue shows up in irie's Queue tab.

## Can I listen to audiobooks?

Yes, the chapters Spotify lets your account play: ones you've bought or that
your plan includes, plus some samples. irie marks the rest as locked. See
[Audiobooks](using/audiobooks.md).

## Why isn't there a Linux version?

Spotify's audio is protected, and Linux's system web views can't play it.
irie only uses Spotify's official player, so it can't play on Linux.

## Why are some profile details missing?

Spotify doesn't give Personal-tier apps your plan, country, followers or an
artist's top tracks. irie shows what Spotify does share: your library counts,
top artists and tracks, and recently played. For artists, it ranks popular
tracks by search instead.

## Can friends use irie with my app?

Yes, up to 5 accounts, added under **User Management** in your app's
dashboard. You all share one request quota, so for regular use it's better
if each person makes their own app.

## What does irie send, and where?

- Spotify: everything goes to Spotify's own API with your login.
- [LRCLIB](https://lrclib.net), only when you open lyrics: a track's title,
  artist, album and length.
- Apple's podcast directory, only when a transcript is shown: the podcast's
  name. irie then downloads the podcast's own public feed and transcript.
- This site, only during login: the login page hands Spotify's one-time code
  back to irie on your machine, and the player page hosts Spotify's player.

Your [play history](using/history.md) stays on your computer.

No analytics and no tracking.
