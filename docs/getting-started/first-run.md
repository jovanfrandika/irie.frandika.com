---
title: First run
---

# First run

```bash
irie login
irie
```

`irie login` opens your browser to approve irie in Spotify. Once you're back in
the terminal, `irie` starts the player.

On start, irie registers itself as a Spotify device (named `irie` unless you
set `device_name`). If nothing else is playing, it makes itself the active
device, so pressing **space** starts your music right there.

Press **2** for your library, **3** (or **/**) to search, and **?** at any
time for the keys.

## On a second machine

Use the same `client_id` and run `irie login` there too: each machine has its
own login. Give each one its own `device_name`, so you can tell them apart in
Spotify's device list.

## Audio permission (macOS)

The first time music plays through irie, macOS asks whether **irie** may
record audio. Allow it to see the [visualizer](../using/visualizer.md). irie
only ever listens to its own player, and nothing is recorded or sent anywhere.
