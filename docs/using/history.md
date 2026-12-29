---
title: Play history
---

# Play history

irie remembers the songs you play, so you can turn any stretch of listening
into a playlist.

## Save what you played

Press `S` anywhere in irie, then fill in when it started, when it ended and a
playlist name. The form shows how many songs that covers. Press `enter` to save.

If you own a playlist with that name, irie adds the songs it doesn't have yet.
Otherwise it creates a private one. Each song is added once.

Times can look like this:

| You type | Meaning |
| --- | --- |
| `14:00` | the last time it was 14:00 |
| `3h`, `45m`, `2d` | that long ago |
| `today`, `yesterday` | the whole day |
| `yesterday 20:00` | a time on that day |
| `2026-12-10 20:00` | an exact date and time |
| `now` | now |

An end time like `02:00` means the first 02:00 after the start, so a range can
cross midnight.

## From the command line

```bash
irie history                                       # songs played today
irie history --from "yesterday 20:00" --to 23:00
irie history save "Friday night" --from 21:00 --to 02:00
irie history sync                                  # copy new plays now
irie history clear                                 # delete the record
```

## What's recorded

Spotify only tells apps about your last 50 plays. While irie is open, it copies
new ones every 20 minutes into `history.jsonl`, next to your
[config file](../configuration.md). Songs you play on other devices count too.

- The record starts with the 50 plays before you first ran this version.
- If you play more than 50 songs while irie is closed, the older ones are
  missed.
- Podcasts and audiobooks aren't recorded.

The file never leaves your computer. To stop recording, set `history = false`
in your config.
