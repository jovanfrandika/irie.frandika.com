---
title: Lyrics
---

# Lyrics

Press `L` for lyrics in place of the visualizer, and `L` again to go back.

- **Time-synced** lyrics follow the song: the current line is highlighted and
  stays a third of the way down. Scroll with `↑` `↓` (or `k` `j`) to read
  ahead or look back; a few seconds after you stop, they follow the song
  again. Press `f` to stop following: the lyrics stay where they are, the
  current line is still highlighted, and you can scroll as far as you like.
  `f` again follows the song.
- If only plain lyrics exist, they scroll along with the song, and `↑` `↓`
  move them.
- For an instrumental, or a song with no lyrics found, irie says so in one
  line and shows the visualizer under it.

## Copying lyrics

Press `c` in any view to copy the current song's lyrics to the clipboard:
just the words, without the times. For a podcast it copies the transcript or
the episode notes.

## Wrong or missing lyrics

Press `F` to search for the right ones. The search starts with the song's
title and artist; edit it and press `enter` to search again. Each result says
whether its lyrics are synced or plain, and its length is highlighted when it
matches the song's within 3 seconds, which usually means the same recording.
Pick one with `↑` `↓` and `enter`.

irie remembers your pick for that song in `lyrics.json`, next to
`config.toml`, on this computer only. To go back to the automatic lookup,
press `F` again and choose **Use automatic lookup** at the bottom of the
list.

## Where lyrics come from

Lyrics come from [LRCLIB](https://lrclib.net), a free and open lyrics
database. irie sends only the track's title, artist, album and length to look
them up, or what you type in the search. Lyrics work whichever device is playing.
