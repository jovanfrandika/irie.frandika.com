// irie's headless speaker. Loaded inside irie's invisible system web view,
// which exposes window.ipc.postMessage. irie supplies OAuth tokens and sends
// commands with window.irie.*; this page reports events back. It never sees
// your password and stores nothing.
(function () {
  const send = (type, data) => {
    if (window.ipc && window.ipc.postMessage) {
      window.ipc.postMessage(JSON.stringify(Object.assign({ type }, data || {})));
    }
  };
  if (!window.ipc) return;

  let pendingToken = [];
  let player = null;
  const name = new URLSearchParams(location.search).get("name") || "irie";

  window.irie = {
    token(t) {
      const cbs = pendingToken;
      pendingToken = [];
      cbs.forEach((cb) => cb(t));
    },
    async cmd(c, arg) {
      if (!player) return;
      try {
        if (c === "toggle") await player.togglePlay();
        else if (c === "pause") await player.pause();
        else if (c === "resume") await player.resume();
        else if (c === "next") await player.nextTrack();
        else if (c === "prev") await player.previousTrack();
        else if (c === "seek") await player.seek(arg);
        else if (c === "volume") await player.setVolume(arg);
        else if (c === "activate") await player.activateElement();
        else if (c === "disconnect") player.disconnect();
      } catch (e) {
        send("error", { kind: "command", message: String(e) });
      }
    },
  };

  async function drmSupport() {
    const cfg = [{
      initDataTypes: ["cenc"],
      audioCapabilities: [{ contentType: 'audio/mp4; codecs="mp4a.40.2"' }],
    }];
    const out = {};
    for (const ks of ["com.widevine.alpha", "com.apple.fps", "com.apple.fps.1_0", "com.microsoft.playready"]) {
      try {
        await navigator.requestMediaKeySystemAccess(ks, cfg);
        out[ks] = true;
      } catch {
        out[ks] = false;
      }
    }
    return out;
  }

  window.onSpotifyWebPlaybackSDKReady = () => {
    player = new Spotify.Player({
      name,
      volume: 0.8,
      getOAuthToken: (cb) => {
        pendingToken.push(cb);
        send("need_token");
      },
    });
    player.addListener("ready", ({ device_id }) => send("ready", { device_id }));
    player.addListener("not_ready", ({ device_id }) => send("not_ready", { device_id }));
    for (const k of ["initialization_error", "authentication_error", "account_error", "playback_error"]) {
      player.addListener(k, ({ message }) => send("error", { kind: k, message }));
    }
    player.addListener("autoplay_failed", () => send("error", { kind: "autoplay_failed", message: "autoplay blocked" }));
    player.addListener("player_state_changed", (s) => {
      if (!s) return send("state", { active: false });
      const t = s.track_window && s.track_window.current_track;
      send("state", {
        active: true,
        paused: s.paused,
        position: s.position,
        duration: s.duration,
        uri: t ? t.uri : null,
        name: t ? t.name : null,
      });
    });
    player.connect().then((ok) => send("connected", { ok }));
  };

  drmSupport().then((drm) => send("boot", { drm, ua: navigator.userAgent }));
  const sdk = document.createElement("script");
  sdk.src = "https://sdk.scdn.co/spotify-player.js";
  sdk.onerror = () => send("error", { kind: "sdk_load", message: "could not load Spotify's player SDK" });
  document.head.appendChild(sdk);
})();
