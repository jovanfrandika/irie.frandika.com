---
title: Install
---

# Install

## Homebrew (macOS)

```bash
brew install jovanfrandika/tap/irie
```

Upgrade later with `brew upgrade irie`; irie shows a line at the top when
there's a newer version (`U` hides it). The macOS builds are signed with a
Developer ID and notarized by Apple.

## Download

Prebuilt packages for macOS (Apple silicon and Intel) and Windows are on the
[latest release](https://github.com/jovanfrandika/irie/releases/latest). Unpack
one and put `irie` (or `irie.exe`) on your `PATH`.

## From source

You'll need Rust ([rustup](https://rustup.rs)). The repo pins the exact Rust
version, so rustup fetches it for you.

```bash
git clone https://github.com/jovanfrandika/irie && cd irie
cargo install --path . --locked
```

## Requirements

- **macOS or Windows.** Playback needs a system web view that can play
  Spotify's protected audio: WebKit on macOS, WebView2 on Windows (built into
  Windows 10 and 11). Linux web views can't, so there's no Linux build.
- **Spotify Premium.** Spotify's Web Playback SDK only works with Premium.
- **Your own Spotify app**, which is next: [Set up your Spotify app](spotify-app.md).
