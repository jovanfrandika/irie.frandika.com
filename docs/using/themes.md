---
title: Themes
---

# Themes

Press `T` to go through the themes while irie runs. irie saves the one you
stop on, so it's there next time. You can also set it in your
[config](../configuration.md):

```toml
theme = "halftone-light"
```

| Theme | Look |
| --- | --- |
| `dark` | colors on your terminal's own background (default) |
| `light` | dark text on an off-white background |
| `halftone-dark` | monochrome ink on your terminal's background; the visualizer is shaded in dot patterns |
| `halftone-light` | black ink on newsprint-colored paper, with the same dot shading |
| `ember` | warm orange on dark brown |
| `ocean` | cyan on deep blue |
| `forest` | leaf green on dark moss |
| `sakura` | deep pink on pale blossom (light) |
| `auto` | colors from the current cover art |

## Auto

`auto` takes its colors from the cover of whatever is playing, and fades to
the next one when the track changes. On macOS, while irie is the playing
device, the accents also brighten gently on the beat, which irie hears in its
own audio like the [visualizer](visualizer.md) does.

The [Touch Bar](touch-bar.md) follows the theme too.
