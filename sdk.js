(function () {
  "use strict";

  // 1. PlayDesk Host Ad Bridge (CSP-safe postMessage)
  function createAdsBridge(onMuteChange) {
    const pending = new Map();

    window.addEventListener("message", function (event) {
      const data = event.data;
      if (!data || data.type !== "playdesk:ad-result" || !data.requestId) return;
      const done = pending.get(data.requestId);
      if (!done) return;
      pending.delete(data.requestId);
      if (onMuteChange) onMuteChange(false);
      done({ status: data.status || "completed" });
    });

    return {
      requestAdBreak: function (placement, reason) {
        if (window.parent === window) {
          return Promise.resolve({ status: "unavailable" });
        }
        const requestId = "ad_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
        return new Promise(function (resolve) {
          const timer = window.setTimeout(function () {
            if (!pending.has(requestId)) return;
            pending.delete(requestId);
            if (onMuteChange) onMuteChange(false);
            resolve({ status: "unavailable" });
          }, 16000);

          pending.set(requestId, function (res) {
            window.clearTimeout(timer);
            resolve(res);
          });

          if (onMuteChange) onMuteChange(true);
          try {
            window.parent.postMessage(
              { type: "playdesk:ad-break", requestId: requestId, placement: placement, reason: reason },
              "*"
            );
          } catch (_) {
            window.clearTimeout(timer);
            pending.delete(requestId);
            if (onMuteChange) onMuteChange(false);
            resolve({ status: "unavailable" });
          }
        });
      },
    };
  }

  // 2. PlayDesk Shared Multiplayer Client (wss://mp.playdesk.live/ws/gomoku)
  function getGuestId() {
    const key = "playdesk_mp_guest_id";
    try {
      const existing = localStorage.getItem(key);
      if (existing) return existing;
      const created = "g_" + Math.random().toString(36).slice(2, 11);
      localStorage.setItem(key, created);
      return created;
    } catch (_) {
      return "g_" + Math.random().toString(36).slice(2, 11);
    }
  }

  function createMPClient(endpoint, gameSlug) {
    let ws = null;
    let pingTimer = null;
    const listeners = new Map();
    const playerId = getGuestId();

    function emit(type, payload) {
      const set = listeners.get(type);
      if (!set) return;
      set.forEach(function (fn) {
        try { fn(payload); } catch (_) {}
      });
    }

    function send(obj) {
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(obj));
      }
    }

    return {
      playerId: playerId,
      on: function (type, cb) {
        if (!listeners.has(type)) listeners.set(type, new Set());
        listeners.get(type).add(cb);
      },
      connect: function (displayName) {
        return new Promise(function (resolve, reject) {
          if (ws && ws.readyState === WebSocket.OPEN) {
            resolve();
            return;
          }
          if (ws) {
            try { ws.close(); } catch (_) {}
          }
          const safeName = (displayName || "Player").trim().slice(0, 20) || "Player";
          const url = endpoint + "/ws/" + gameSlug + "?name=" + encodeURIComponent(safeName) + "&playerId=" + encodeURIComponent(playerId);
          ws = new WebSocket(url);

          let settled = false;
          ws.onopen = function () {
            if (pingTimer) window.clearInterval(pingTimer);
            pingTimer = window.setInterval(function () { send({ t: "ping" }); }, 25000);
            emit("open", {});
            if (!settled) { settled = true; resolve(); }
          };
          ws.onmessage = function (ev) {
            try {
              const msg = JSON.parse(String(ev.data));
              if (msg && msg.t && msg.t !== "pong") emit(msg.t, msg);
            } catch (_) {}
          };
          ws.onerror = function () {
            if (!settled) { settled = true; reject(new Error("Connection failed")); }
          };
          ws.onclose = function () {
            if (pingTimer) { window.clearInterval(pingTimer); pingTimer = null; }
            emit("close", {});
          };
        });
      },
      quickMatch: function () { send({ t: "quick_match", rules: { size: 15, winLen: 5 } }); },
      createRoom: function (isPrivate) { send({ t: "create_room", isPrivate: Boolean(isPrivate), rules: { size: 15, winLen: 5 } }); },
      joinRoom: function (code) { send({ t: "join_room", roomCode: code }); },
      spectateRoom: function (code) { send({ t: "spectate_room", roomCode: code }); },
      leaveRoom: function () { send({ t: "leave_room" }); },
      sendMove: function (x, y) { send({ t: "action", d: { x: x, y: y } }); },
      sendChat: function (text) { send({ t: "chat", text: text }); },
      requestRematch: function () { send({ t: "rematch" }); },
      disconnect: function () {
        if (pingTimer) { window.clearInterval(pingTimer); pingTimer = null; }
        if (ws) { try { ws.close(); } catch (_) {} ws = null; }
      },
    };
  }

  window.PlayDeskSDK = {
    createAdsBridge: createAdsBridge,
    createMPClient: createMPClient,
  };
})();
