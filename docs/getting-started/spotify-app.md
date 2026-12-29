---
title: Set up your Spotify app
---

# Set up your Spotify app

irie talks to Spotify through a developer app that you own. It's free and takes
a few minutes, and you only do it once. Every machine you use irie on can share
the same app.

## 1. Create the app

1. Open the [Spotify developer dashboard](https://developer.spotify.com/dashboard)
   and log in with your Spotify account. Accept the terms if asked.
2. Click **Create app**.
3. Give it any **name** and **description**, for example "irie".
4. Under **Redirect URIs**, add both of these, clicking **Add** after each:
   - `https://irie.frandika.com/callback`
   - `http://127.0.0.1:8989/login`
5. Under **APIs used**, tick **Web API** and **Web Playback SDK**.
6. Save.

## 2. Copy the client ID

Open the app's **Settings** and copy the **Client ID**. You don't need the
client secret: irie logs in with PKCE, which doesn't use one.

## 3. Add it to irie's config

Create the config file and add your client ID:

```toml title="~/Library/Application Support/irie/config.toml (macOS)"
client_id = "your-client-id"
redirect_uri = "https://irie.frandika.com/callback"
```

On Windows the file is `%APPDATA%\irie\config\config.toml`. See
[Configuration](../configuration.md) for everything else you can set.

The `redirect_uri` line is optional. Without it, Spotify sends the login
straight back to irie on `127.0.0.1`. With it, the login goes through a small
page on this site that hands it back to irie, and also works when irie runs
over SSH (the page shows a link to paste into the terminal).

## Who can use your app

New apps start on Spotify's **Personal** tier:

- Only you, plus up to 5 accounts you add under **User Management** in the
  dashboard, can log in.
- All machines and users of the app share one request quota. irie keeps its
  requests low, and backs off when Spotify asks it to.

Next: [First run](first-run.md).
