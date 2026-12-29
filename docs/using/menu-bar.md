---
title: Menu bar and media keys
---

# Menu bar and media keys

On macOS, irie shows up outside the terminal too, so you can control it
without switching back.

## Menu bar

A note in the menu bar, with the song's title next to it while it plays.
Click it for:

- the song, its artist and album, and which device is playing
- **Play** / **Pause**, **Next** and **Previous**
- a volume slider, for devices that let apps change their volume

## Media keys and Now Playing

irie tells macOS what's playing, with the cover, so it appears in Control
Center's Now Playing and on the lock screen. The play/pause, next and
previous keys on your keyboard work with irie, and so do AirPods and
headphone buttons, and Control Center's buttons.

The keys go to whatever is playing the sound, so they work best while
music plays through irie itself.

## Turning them off

In your [config](../configuration.md):

```toml
menu_bar = false      # no menu bar item
now_playing = false   # leave Now Playing and the media keys to other apps
```
