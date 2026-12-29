// Spotify redirects here with ?code=...&state=<port>.<nonce>. irie is waiting
// on http://127.0.0.1:<port>/login, so forward the query string there. The
// code is useless without the PKCE verifier that never leaves irie.
(function () {
  const params = new URLSearchParams(location.search);
  const show = (id) => document.getElementById(id).removeAttribute("hidden");
  const code = params.get("code");
  const error = params.get("error");
  const state = params.get("state") || "";

  if (error) {
    document.getElementById("errmsg").textContent =
      error === "access_denied" ? "You declined access in Spotify." : "Spotify said: " + error;
    show("denied");
    return;
  }
  if (!code) {
    show("idle");
    return;
  }

  document.getElementById("cburl").textContent = location.href;
  show("urlwrap");

  const m = /^(\d{2,5})\./.exec(state);
  const port = m ? Number(m[1]) : 0;
  if (port >= 1024 && port <= 65535) {
    show("forwarding");
    // Give the page a moment to render so the paste fallback is visible
    // if someone comes back to it.
    setTimeout(() => {
      location.href = "http://127.0.0.1:" + port + "/login" + location.search;
    }, 700);
  } else {
    show("paste");
  }
})();
