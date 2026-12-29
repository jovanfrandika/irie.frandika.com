---
title: Devices
---

# Devices

irie is a Spotify device of its own: it appears in your phone's and desktop's
Spotify apps as a speaker, using the `device_name` from your config.

- Press `d` to pick where music plays: irie, your phone, a speaker, another
  computer.
- From another Spotify app, pick irie in its device list to play here.
- The header shows where music is playing: `♪` for irie itself, `⇢` for
  another device.
- The bottom line shows the volume and whose it is, such as
  `Volume ━━━━━━──── 60% on irie`. Some devices don't let apps change their
  volume, and irie says so there.

When another device plays, irie works as a remote control: everything still
works except the visualizer, which needs the audio to play through irie.

## irie in two windows

One irie per computer has the player. If you open irie again in another
terminal, that one is a remote control for the first, and says so.

- To move the player and the music to the new window, such as to see the
  visualizer there, press `d` and pick **irie (this window)**. It takes a few
  seconds.
- When you quit the irie that has the player, the other one starts its own.
