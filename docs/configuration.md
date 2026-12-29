---
title: Configuration
---

# Configuration

irie reads one TOML file:

| System | Path |
| --- | --- |
| macOS | `~/Library/Application Support/irie/config.toml` |
| Windows | `%APPDATA%\irie\config\config.toml` |

Set `IRIE_CONFIG_DIR` to use a different directory. Your login token is saved
next to it, readable only by you.

## Settings

`client_id` is required; everything else is optional.

```toml
client_id = "your-client-id"
redirect_uri = "https://irie.frandika.com/callback"
device_name = "irie"
autoconnect = true
theme = "dark"
visualizer = "spectrum"
language = "auto"
touch_bar = true
menu_bar = true
now_playing = true
update_check = true
history = true
oauth_port = 8989
volume = 80
```

| Setting | Default | What it does |
| --- | --- | --- |
| `client_id` | none | Your Spotify app's client ID. See [Set up your Spotify app](getting-started/spotify-app.md). |
| `redirect_uri` | `http://127.0.0.1:<oauth_port>/login` | Where Spotify sends you after login. Must match one of your app's redirect URIs. |
| `device_name` | `"irie"` | The name in Spotify's device lists. Use a different one on each machine. |
| `autoconnect` | `true` | When irie starts and nothing else is playing, make irie the active device. |
| `theme` | `"dark"` | A theme name, such as `light`, `ocean` or `auto`. See [Themes](using/themes.md) for all of them. irie updates it when you press `T`. |
| `visualizer` | `"spectrum"` | The visualizer style: `spectrum`, `mirror`, `oscilloscope` or `cats`. irie updates it when you press `v`. |
| `language` | `"auto"` | The language of irie's own words: `en`, `ja` (日本語), `zh-Hant` (繁體中文) or `zh-Hans` (简体中文). `auto` follows your system. Song, artist and playlist names stay as Spotify has them. |
| `touch_bar` | `true` | Show irie's controls on a MacBook Touch Bar. |
| `menu_bar` | `true` | Show irie in the macOS menu bar: what's playing, controls and volume. See [Menu bar and media keys](using/menu-bar.md). |
| `now_playing` | `true` | Show irie in Control Center's Now Playing and answer the media keys, AirPods and headphone buttons (macOS). |
| `update_check` | `true` | Look for a newer irie once a day and say so in a line at the top. It only downloads a public file from GitHub. |
| `history` | `true` | Remember the songs you play, on this computer only. See [Play history](using/history.md). |
| `oauth_port` | `8989` | The local port irie listens on during login. |
| `volume` | `80` | The volume irie's own player starts at, from 0 to 100. irie updates it when you change the volume of irie's player, with the keys or `irie volume`, changing only that line. Other devices' volume isn't saved. |
| `player_url` | `https://irie.frandika.com/player` | The page that hosts the web player. Leave it alone. |

After changing `client_id` or `redirect_uri`, run `irie login` again.

## Logs

irie writes warnings and errors to `~/Library/Caches/irie/irie.log` (capped at
5 MB). For more detail, start it with:

```bash
IRIE_LOG=info irie
```
