---
title: Visualizer
---

# Visualizer

**Now Playing** (`2`) shows a live spectrum of what irie is playing. Press `v`
to cycle the style: **spectrum**, **mirror**, **oscilloscope** and **cats**.
irie starts with the last one you used.

## Cats

Cats in 3D, drawn in ASCII, that do whatever suits what's playing. Each cat
is lit from one side and casts a shadow, and the camera looks into a room
that suits the mood:

| Playing | The cats | The room |
| --- | --- | --- |
| A song with a fast, loud beat | party: spin, jump and wave on the beat | a dance floor that lights up on the beat, and a disco ball |
| A song with a beat | dance, leaning on the beat | the same |
| Quiet music without much of a beat | sway, eyes closed | curtains and floorboards |
| A podcast | listen, with headphones on, and nod now and then | curtains and floorboards |
| An audiobook | read along | curtains and floorboards |
| Nothing, or paused | curl up and sleep | night, with the moon and stars |

The cats don't need to hear the audio: on another device they dance to a
steady tempo instead of the beat.

In a small window the cats are drawn flat instead. The 3D cats take more work
than the other styles, so they're drawn 15 times a second (6 while asleep).

## How irie hears the music

Spotify doesn't give apps audio analysis, and the player's audio is
DRM-protected, so irie listens to its own output with a macOS audio tap
(macOS 14.2 or newer). The first time, macOS asks whether **irie** may record
audio:

- It only ever taps irie's own player, never other apps or the microphone.
- Nothing is recorded or sent anywhere.

If you dismissed the prompt, allow irie in **System Settings → Privacy &
Security → Screen & System Audio Recording → System Audio Recording Only**,
then restart irie.

The visualizer only moves while irie itself is the playing device.
