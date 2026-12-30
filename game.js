(function () {
  "use strict";

  const SIZE = 15;
  const WIN_LEN = 5;
  const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]];
  const STAR_POINTS = [[3, 3], [11, 3], [7, 7], [3, 11], [11, 11]];

  const canvas = document.getElementById("board-canvas");
  const ctx = canvas.getContext("2d");
  const boardWrap = document.getElementById("board-wrap");

  const statusLine = document.getElementById("status-line");
  const streakPill = document.getElementById("streak-pill");
  const btnSound = document.getElementById("btn-sound");
  const btnMusic = document.getElementById("btn-music");
  const winnerBanner = document.getElementById("winner-banner");
  const winnerTitle = document.getElementById("winner-title");
  const winnerSub = document.getElementById("winner-sub");

  const cardP1 = document.getElementById("card-p1");
  const cardP2 = document.getElementById("card-p2");
  const p1NameEl = document.getElementById("p1-name");
  const p2NameEl = document.getElementById("p2-name");
  const p1TagEl = document.getElementById("p1-tag");
  const p2TagEl = document.getElementById("p2-tag");

  const panelAi = document.getElementById("panel-ai");
  const panelOnline = document.getElementById("panel-online");
  const engineDot = document.getElementById("engine-dot");
  const engineLabel = document.getElementById("engine-label");
  const engineModal = document.getElementById("engine-modal");
  const mpStatusEl = document.getElementById("mp-status");
  const mpSpecCountEl = document.getElementById("mp-spec-count");
  const mpNameInput = document.getElementById("mp-name");
  const mpRoomInput = document.getElementById("mp-room-input");
  const mpRoomBanner = document.getElementById("mp-room-banner");
  const mpActiveCode = document.getElementById("mp-active-code");
  const chatBox = document.getElementById("chat-box");
  const chatLog = document.getElementById("chat-log");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");

  const ads = window.PlayDeskSDK.createAdsBridge(function (muted) {
    window.GomokuAudio.setAdMuted(muted);
  });
  const mp = window.PlayDeskSDK.createMPClient("wss://mp.playdesk.live", "gomoku-bat");
  const bats = window.GomokuBats ? window.GomokuBats.create(document.getElementById("bat-layer")) : null;
  const THEMES = ["night", "dusk", "forest", "ocean", "day"];
  let themeIdx = 0;

  // Game state
  let mode = "ai"; // "ai" | "local" | "online"
  let aiDiff = "medium";
  let board = new Array(SIZE * SIZE).fill(0);
  let history = [];
  let turnSeat = 0; // 0 = Black, 1 = White
  let winnerSeat = null;
  let winLine = null;
  let isDraw = false;
  let hoverCell = null;
  let cursorCell = { x: 7, y: 7 };
  let hintCell = null;
  let aiThinking = false;
  let matchesSinceAd = 0;

  // Online room state
  let mpConnected = false;
  let mpRoomCode = null;
  let mpRole = null; // "player" | "spectator"
  let mpSeat = null;
  let mpPlayers = [];

  // Visual animation state
  let ripples = [];
  let boardPx = 540;
  let padPx = 24;
  let cellPx = 32;

  // Persistent win streak
  let winStreak = 0;
  try {
    winStreak = Number(localStorage.getItem("gomoku_streak") || "0") || 0;
    const savedName = localStorage.getItem("gomoku_nick");
    if (savedName) mpNameInput.value = savedName;
  } catch (_) {}

  function updateStreakUI() {
    streakPill.textContent = "Streak: " + winStreak;
  }

  function setStatus(text) {
    statusLine.textContent = text;
  }

  function checkWinAt(x, y, mark) {
    for (let d = 0; d < DIRS.length; d++) {
      const dx = DIRS[d][0];
      const dy = DIRS[d][1];
      const line = [[x, y]];
      for (let s = 1; s < WIN_LEN; s++) {
        const nx = x + dx * s;
        const ny = y + dy * s;
        if (nx < 0 || ny < 0 || nx >= SIZE || ny >= SIZE || board[ny * SIZE + nx] !== mark) break;
        line.push([nx, ny]);
      }
      for (let s = 1; s < WIN_LEN; s++) {
        const nx = x - dx * s;
        const ny = y - dy * s;
        if (nx < 0 || ny < 0 || nx >= SIZE || ny >= SIZE || board[ny * SIZE + nx] !== mark) break;
        line.unshift([nx, ny]);
      }
      if (line.length >= WIN_LEN) return line.slice(0, WIN_LEN);
    }
    return null;
  }

  function resetLocalBoard() {
    board = new Array(SIZE * SIZE).fill(0);
    history = [];
    turnSeat = 0;
    winnerSeat = null;
    winLine = null;
    isDraw = false;
    hintCell = null;
    aiThinking = false;
    ripples = [];
    winnerBanner.classList.add("hidden");
    refreshPlayersUI();
    setStatus("Black's turn · Five in a row wins");
  }

  function refreshPlayersUI() {
    if (mode === "ai") {
      p1NameEl.textContent = "You (Black)";
      p2NameEl.textContent = "AI · " + aiDiff.toUpperCase();
    } else if (mode === "local") {
      p1NameEl.textContent = "Player 1 (Black)";
      p2NameEl.textContent = "Player 2 (White)";
    } else {
      const p0 = mpPlayers.find(function (p) { return p.seat === 0; });
      const p1 = mpPlayers.find(function (p) { return p.seat === 1; });
      p1NameEl.textContent = p0 ? p0.name + (mpSeat === 0 ? " (You)" : "") : "Waiting (Black)...";
      p2NameEl.textContent = p1 ? p1.name + (mpSeat === 1 ? " (You)" : "") : "Waiting (White)...";
    }

    const active = winnerSeat === null && !isDraw;
    cardP1.classList.toggle("active-turn", active && turnSeat === 0);
    cardP2.classList.toggle("active-turn", active && turnSeat === 1);
    p1TagEl.textContent = active && turnSeat === 0 ? "TURN" : "";
    p2TagEl.textContent = active && turnSeat === 1 ? "TURN" : "";
  }

  function showWinner(title, sub) {
    winnerTitle.textContent = title;
    winnerSub.textContent = sub;
    winnerBanner.classList.remove("hidden");
  }

  function applyMoveLocal(x, y, seat) {
    const idx = y * SIZE + x;
    if (board[idx] !== 0) return false;
    board[idx] = seat + 1;
    history.push({ x: x, y: y, seat: seat });
    hintCell = null;
    ripples.push({ x: x, y: y, t: 0 });
    window.GomokuAudio.playStone(seat);
    if (bats) bats.reactToMove();

    const line = checkWinAt(x, y, seat + 1);
    if (line) {
      winnerSeat = seat;
      winLine = line;
      window.GomokuAudio.playWin();
      if (bats) bats.celebrateWin();
      if (mode === "ai") {
        if (seat === 0) {
          winStreak += 1;
          showWinner("You Win!", "5 in a row · Streak " + winStreak);
        } else {
          winStreak = 0;
          showWinner("AI Wins", "Try again or use AI Hint");
        }
        try { localStorage.setItem("gomoku_streak", String(winStreak)); } catch (_) {}
        updateStreakUI();
      } else {
        showWinner(seat === 0 ? "Black Wins!" : "White Wins!", "5 in a row in " + history.length + " moves");
      }
      setStatus(winnerTitle.textContent);
      refreshPlayersUI();
      return true;
    }

    if (history.length >= SIZE * SIZE) {
      isDraw = true;
      showWinner("Draw!", "Board full");
      setStatus("Match ended in a draw");
      refreshPlayersUI();
      return true;
    }

    turnSeat = seat === 0 ? 1 : 0;
    refreshPlayersUI();
    setStatus((turnSeat === 0 ? "Black" : "White") + "'s turn");
    return true;
  }

  // Rapfi WASM direct engine manager (works inside opaque-origin sandboxed iframes without Worker SecurityError)
  const LEVEL_CONFIG = {
    easy:   { maxNode: 80,     maxDepth: 2,  timeoutTurn: 120 },
    medium: { maxNode: 1200,   maxDepth: 4,  timeoutTurn: 280 },
    hard:   { maxNode: 25000,  maxDepth: 8,  timeoutTurn: 600 },
    master: { maxNode: 150000, maxDepth: 14, timeoutTurn: 1000 },
  };
  let rapfiEngine = null;
  let rapfiReady = false;
  let rapfiPendingResolve = null;

  function rapfiSend(cmd) {
    if (rapfiEngine && typeof rapfiEngine.sendCommand === "function") {
      rapfiEngine.sendCommand(cmd);
    }
  }

  function initRapfiEngine() {
    if (typeof window.Rapfi !== "function") {
      engineLabel.textContent = "Local AI";
      engineDot.classList.remove("loading");
      return;
    }
    try {
      window
        .Rapfi({
          locateFile: function (url) {
            if (/^rapfi.*\.data$/.test(url)) return "./rapfi.data";
            return "./" + url;
          },
          wasmMemory: new WebAssembly.Memory({ initial: 1024, maximum: 4096 }),
          onReceiveStdout: function (line) {
            const txt = String(line || "").trim();
            const m = /^(\d+)\s*,\s*(\d+)$/.exec(txt);
            if (m && rapfiPendingResolve) {
              const done = rapfiPendingResolve;
              rapfiPendingResolve = null;
              done({ x: Number(m[1]), y: Number(m[2]), engine: "rapfi" });
            }
          },
          onReceiveStderr: function () {},
          onExit: function () {},
          setStatus: function () {},
        })
        .then(function (instance) {
          rapfiEngine = instance;
          rapfiSend("START 15");
          rapfiSend("INFO rule 0");
          rapfiSend("INFO game_type 0");
          rapfiSend("INFO max_memory 33554432");
          rapfiSend("INFO thread_num 1");
          rapfiReady = true;
          engineDot.classList.remove("loading");
          engineLabel.textContent = "Rapfi NNUE";
        })
        .catch(function () {
          rapfiReady = false;
          engineDot.classList.remove("loading");
          engineLabel.textContent = "Local AI";
        });
    } catch (_) {
      engineDot.classList.remove("loading");
      engineLabel.textContent = "Local AI";
    }
  }

  function requestEngineMove(aiMark, difficulty) {
    if (!rapfiReady || !rapfiEngine) {
      const localMove = window.GomokuAI.pickBestMove(board, SIZE, aiMark, difficulty === "master" ? "hard" : difficulty);
      return Promise.resolve(localMove);
    }
    return new Promise(function (resolve) {
      const cfg = LEVEL_CONFIG[difficulty] || LEVEL_CONFIG.medium;
      const timer = window.setTimeout(function () {
        if (!rapfiPendingResolve) return;
        rapfiPendingResolve = null;
        resolve(window.GomokuAI.pickBestMove(board, SIZE, aiMark, "hard"));
      }, 2500);

      rapfiPendingResolve = function (res) {
        window.clearTimeout(timer);
        if (res && board[res.y * SIZE + res.x] === 0) resolve(res);
        else resolve(window.GomokuAI.pickBestMove(board, SIZE, aiMark, "hard"));
      };

      const oppMark = aiMark === 1 ? 2 : 1;
      rapfiSend("INFO max_node " + cfg.maxNode);
      rapfiSend("INFO max_depth " + cfg.maxDepth);
      rapfiSend("INFO timeout_turn " + cfg.timeoutTurn);
      rapfiSend("INFO timeout_match 0");
      rapfiSend("INFO time_left 999999");
      rapfiSend("BOARD");
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          const v = board[y * SIZE + x];
          if (v === aiMark) rapfiSend(x + "," + y + ",1");
          else if (v === oppMark) rapfiSend(x + "," + y + ",2");
        }
      }
      rapfiSend("DONE");
    });
  }

  function triggerAIMove() {
    if (mode !== "ai" || winnerSeat !== null || isDraw || turnSeat !== 1) return;
    aiThinking = true;
    setStatus(rapfiReady ? "Rapfi NNUE is thinking..." : "AI is thinking...");
    window.setTimeout(function () {
      if (mode !== "ai" || winnerSeat !== null || isDraw || turnSeat !== 1) {
        aiThinking = false;
        return;
      }
      requestEngineMove(2, aiDiff).then(function (move) {
        aiThinking = false;
        if (mode !== "ai" || winnerSeat !== null || isDraw || turnSeat !== 1) return;
        if (move) applyMoveLocal(move.x, move.y, 1);
      });
    }, 120);
  }

  function handleCellSelect(x, y) {
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
    if (winnerSeat !== null || isDraw || aiThinking) return;

    if (mode === "online") {
      if (!mpRoomCode || mpRole !== "player") return;
      if (mpPlayers.length < 2) {
        setStatus("Waiting for an opponent to join...");
        return;
      }
      if (mpSeat !== turnSeat) {
        window.GomokuAudio.playError();
        return;
      }
      if (board[y * SIZE + x] !== 0) return;
      mp.sendMove(x, y);
      return;
    }

    if (mode === "ai" && turnSeat !== 0) return;
    if (!applyMoveLocal(x, y, turnSeat)) {
      window.GomokuAudio.playError();
      return;
    }
    if (mode === "ai" && winnerSeat === null && !isDraw) {
      triggerAIMove();
    }
  }

  // Responsive high-DPI Canvas sizing (fits any viewport without overflowing header/sidebar)
  function resizeBoard() {
    const rect = boardWrap.getBoundingClientRect();
    const side = Math.max(140, Math.floor(Math.min(rect.width, rect.height) - 4));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    boardPx = side;
    canvas.style.width = side + "px";
    canvas.style.height = side + "px";
    canvas.width = Math.round(side * dpr);
    canvas.height = Math.round(side * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    padPx = Math.max(16, Math.round(side * 0.048));
    cellPx = (side - padPx * 2) / (SIZE - 1);
  }

  function cellToPx(gx, gy) {
    return { x: padPx + gx * cellPx, y: padPx + gy * cellPx };
  }

  function pxToCell(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const rx = clientX - rect.left;
    const ry = clientY - rect.top;
    const gx = Math.round((rx - padPx) / cellPx);
    const gy = Math.round((ry - padPx) / cellPx);
    if (gx < 0 || gy < 0 || gx >= SIZE || gy >= SIZE) return null;
    return { x: gx, y: gy };
  }

  function renderFrame() {
    // Warm obsidian-gold board surface
    const grad = ctx.createLinearGradient(0, 0, boardPx, boardPx);
    grad.addColorStop(0, "#1c2434");
    grad.addColorStop(0.5, "#141b29");
    grad.addColorStop(1, "#0f1522");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, boardPx, boardPx);

    // Subtle grid lines
    ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < SIZE; i++) {
      const p = padPx + i * cellPx;
      ctx.moveTo(padPx, p);
      ctx.lineTo(boardPx - padPx, p);
      ctx.moveTo(p, padPx);
      ctx.lineTo(p, boardPx - padPx);
    }
    ctx.stroke();

    // Star points (hoshi)
    ctx.fillStyle = "rgba(245, 158, 11, 0.55)";
    for (let i = 0; i < STAR_POINTS.length; i++) {
      const sp = cellToPx(STAR_POINTS[i][0], STAR_POINTS[i][1]);
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, Math.max(2.5, cellPx * 0.11), 0, Math.PI * 2);
      ctx.fill();
    }

    // Hover preview stone
    if (hoverCell && winnerSeat === null && !isDraw && board[hoverCell.y * SIZE + hoverCell.x] === 0) {
      const canPlace = mode !== "online" || (mpRole === "player" && mpSeat === turnSeat && mpPlayers.length === 2);
      if (canPlace && !(mode === "ai" && turnSeat !== 0)) {
        const hp = cellToPx(hoverCell.x, hoverCell.y);
        ctx.fillStyle = turnSeat === 0 ? "rgba(34, 211, 238, 0.22)" : "rgba(248, 250, 252, 0.25)";
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, cellPx * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // AI Hint pulsing ring
    if (hintCell && board[hintCell.y * SIZE + hintCell.x] === 0) {
      const p = cellToPx(hintCell.x, hintCell.y);
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 180);
      ctx.strokeStyle = "rgba(245, 158, 11, " + (0.55 + pulse * 0.4) + ")";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, cellPx * (0.34 + pulse * 0.1), 0, Math.PI * 2);
      ctx.stroke();
    }

    // Stones
    const radius = cellPx * 0.43;
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const v = board[y * SIZE + x];
        if (v === 0) continue;
        const p = cellToPx(x, y);

        // Soft drop shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
        ctx.beginPath();
        ctx.arc(p.x + 1.5, p.y + 2.2, radius, 0, Math.PI * 2);
        ctx.fill();

        const sg = ctx.createRadialGradient(
          p.x - radius * 0.32,
          p.y - radius * 0.32,
          radius * 0.1,
          p.x,
          p.y,
          radius
        );
        if (v === 1) {
          sg.addColorStop(0, "#475569");
          sg.addColorStop(0.45, "#0f172a");
          sg.addColorStop(1, "#020617");
        } else {
          sg.addColorStop(0, "#ffffff");
          sg.addColorStop(0.65, "#e2e8f0");
          sg.addColorStop(1, "#94a3b8");
        }
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = v === 1 ? "rgba(34, 211, 238, 0.35)" : "rgba(15, 23, 42, 0.3)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Last-move marker
    if (history.length > 0) {
      const last = history[history.length - 1];
      const lp = cellToPx(last.x, last.y);
      ctx.fillStyle = last.seat === 0 ? "#22d3ee" : "#f59e0b";
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, Math.max(2.5, cellPx * 0.13), 0, Math.PI * 2);
      ctx.fill();
    }

    // Placement ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.t += 0.06;
      if (r.t >= 1) {
        ripples.splice(i, 1);
        continue;
      }
      const rp = cellToPx(r.x, r.y);
      ctx.strokeStyle = "rgba(34, 211, 238, " + (1 - r.t) * 0.7 + ")";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, radius * (1 + r.t * 0.9), 0, Math.PI * 2);
      ctx.stroke();
    }

    // Winning 5-in-a-row beam
    if (winLine && winLine.length >= 2) {
      const a = cellToPx(winLine[0][0], winLine[0][1]);
      const b = cellToPx(winLine[winLine.length - 1][0], winLine[winLine.length - 1][1]);
      ctx.save();
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = Math.max(4, cellPx * 0.16);
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(34, 211, 238, 0.9)";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.restore();
    }

    window.requestAnimationFrame(renderFrame);
  }

  // Pointer & Keyboard input
  canvas.addEventListener("pointermove", function (e) {
    hoverCell = pxToCell(e.clientX, e.clientY);
  });
  canvas.addEventListener("pointerleave", function () {
    hoverCell = null;
  });
  canvas.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    const cell = pxToCell(e.clientX, e.clientY);
    if (cell) {
      cursorCell = cell;
      handleCellSelect(cell.x, cell.y);
    }
  });

  window.addEventListener("keydown", function (e) {
    if (document.activeElement && document.activeElement.tagName === "INPUT") return;
    if (e.key === "ArrowUp" || e.key === "w") cursorCell.y = Math.max(0, cursorCell.y - 1);
    else if (e.key === "ArrowDown" || e.key === "s") cursorCell.y = Math.min(SIZE - 1, cursorCell.y + 1);
    else if (e.key === "ArrowLeft" || e.key === "a") cursorCell.x = Math.max(0, cursorCell.x - 1);
    else if (e.key === "ArrowRight" || e.key === "d") cursorCell.x = Math.min(SIZE - 1, cursorCell.x + 1);
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCellSelect(cursorCell.x, cursorCell.y);
      return;
    } else return;
    hoverCell = { x: cursorCell.x, y: cursorCell.y };
  });

  // Safe DOM chat append (createElement + textContent only)
  function appendChat(author, text) {
    const row = document.createElement("div");
    row.className = "chat-msg";
    const nameSpan = document.createElement("span");
    nameSpan.className = "chat-author";
    nameSpan.textContent = author + ":";
    const textSpan = document.createElement("span");
    textSpan.textContent = text;
    row.appendChild(nameSpan);
    row.appendChild(textSpan);
    chatLog.appendChild(row);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  // Online Multiplayer events
  mp.on("open", function () {
    mpConnected = true;
    mpStatusEl.textContent = "Connected";
    mpStatusEl.className = "mp-badge online";
  });

  mp.on("close", function () {
    mpConnected = false;
    mpStatusEl.textContent = "Offline";
    mpStatusEl.className = "mp-badge offline";
  });

  mp.on("joined", function (msg) {
    mpRoomCode = msg.roomCode;
    mpRole = msg.role;
    mpSeat = msg.seat;
    mpPlayers = msg.players || [];
    mpActiveCode.value = mpRoomCode;
    mpRoomBanner.classList.remove("hidden");
    chatBox.classList.remove("hidden");
    mpSpecCountEl.classList.remove("hidden");
    mpSpecCountEl.textContent = (msg.spectators || 0) + " watching";

    const st = msg.state;
    board = (st.board || []).slice();
    turnSeat = st.turnSeat || 0;
    winnerSeat = st.winnerSeat;
    winLine = st.winLine;
    isDraw = Boolean(st.isDraw);
    history = st.lastMove ? [st.lastMove] : [];
    winnerBanner.classList.add("hidden");
    refreshPlayersUI();
    setStatus(
      mpRole === "spectator"
        ? "Spectating room " + mpRoomCode
        : mpPlayers.length < 2
          ? "Room " + mpRoomCode + " · Share code or wait for opponent"
          : (turnSeat === mpSeat ? "Your turn!" : "Opponent's turn")
    );
  });

  mp.on("roster", function (msg) {
    mpPlayers = msg.players || [];
    mpSpecCountEl.textContent = (msg.spectators || 0) + " watching";
    refreshPlayersUI();
    if (mpPlayers.length === 2 && winnerSeat === null && !isDraw) {
      setStatus(mpRole === "spectator" ? "Match live!" : turnSeat === mpSeat ? "Your turn!" : "Opponent's turn");
    }
  });

  mp.on("delta", function (msg) {
    const d = msg.d || {};
    if (typeof d.x === "number" && typeof d.y === "number") {
      board[d.y * SIZE + d.x] = d.seat + 1;
      history.push({ x: d.x, y: d.y, seat: d.seat });
      ripples.push({ x: d.x, y: d.y, t: 0 });
      window.GomokuAudio.playStone(d.seat);
    }
    if (typeof d.nextTurn === "number") turnSeat = d.nextTurn;
    if (d.winLine) winLine = d.winLine;
    if (typeof d.winnerSeat === "number") winnerSeat = d.winnerSeat;
    if (d.isDraw) isDraw = true;
    refreshPlayersUI();
    if (winnerSeat === null && !isDraw) {
      setStatus(mpRole === "spectator" ? "Live match" : turnSeat === mpSeat ? "Your turn!" : "Opponent's turn");
    }
  });

  mp.on("match_end", function (msg) {
    window.GomokuAudio.playWin();
    if (msg.isDraw) {
      showWinner("Draw!", "Evenly matched");
    } else if (msg.winnerId === mp.playerId) {
      winStreak += 1;
      updateStreakUI();
      showWinner("Victory!", "You won the online match");
    } else {
      showWinner("Match Over", mpRole === "spectator" ? "Winner decided!" : "Better luck next round");
    }
    setStatus(winnerTitle.textContent);
  });

  mp.on("rematch", function (msg) {
    const st = msg.state;
    board = (st.board || []).slice();
    turnSeat = st.turnSeat || 0;
    winnerSeat = null;
    winLine = null;
    isDraw = false;
    history = [];
    winnerBanner.classList.add("hidden");
    refreshPlayersUI();
    setStatus("Rematch started!");
  });

  mp.on("chat", function (msg) {
    appendChat(msg.name || "Player", msg.text || "");
  });

  mp.on("error", function (msg) {
    setStatus("Notice: " + (msg.message || "Error"));
  });

  async function ensureOnlineConnected() {
    const nick = (mpNameInput.value || "Player").trim().slice(0, 20) || "Player";
    try { localStorage.setItem("gomoku_nick", nick); } catch (_) {}
    if (!mpConnected) {
      setStatus("Connecting to mp.playdesk.live...");
      await mp.connect(nick);
    }
  }

  // UI Event Handlers
  document.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const next = btn.getAttribute("data-mode");
      if (!next || next === mode) return;
      mode = next;
      document.querySelectorAll(".tab-btn").forEach(function (b) {
        const active = b.getAttribute("data-mode") === mode;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      panelAi.classList.toggle("hidden", mode !== "ai");
      panelOnline.classList.toggle("hidden", mode !== "online");
      if (mode !== "online") {
        if (mpRoomCode) {
          mp.leaveRoom();
          mpRoomCode = null;
          mpRoomBanner.classList.add("hidden");
          chatBox.classList.add("hidden");
        }
        resetLocalBoard();
      } else {
        resetLocalBoard();
        setStatus("Click Quick Match or create a Private Room");
      }
    });
  });

  document.querySelectorAll("#ai-diff-group .seg-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      aiDiff = btn.getAttribute("data-diff") || "medium";
      document.querySelectorAll("#ai-diff-group .seg-btn").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      refreshPlayersUI();
    });
  });

  document.getElementById("btn-undo").addEventListener("click", function () {
    if (mode === "online" || history.length === 0 || aiThinking) return;
    const steps = mode === "ai" && history.length >= 2 ? 2 : 1;
    for (let i = 0; i < steps && history.length > 0; i++) {
      const last = history.pop();
      board[last.y * SIZE + last.x] = 0;
      turnSeat = last.seat;
    }
    winnerSeat = null;
    winLine = null;
    isDraw = false;
    winnerBanner.classList.add("hidden");
    refreshPlayersUI();
    setStatus("Move undone");
  });

  // Rewarded Ad -> Rapfi NNUE AI Hint!
  document.getElementById("btn-hint").addEventListener("click", async function () {
    if (mode !== "ai" || winnerSeat !== null || isDraw || turnSeat !== 0) return;
    setStatus("Loading Rapfi AI Hint...");
    const res = await ads.requestAdBreak("rewarded", "ai_hint");
    if (res.status === "skipped") {
      setStatus("Watch full ad to unlock AI Hint");
      return;
    }
    const move = await requestEngineMove(1, "hard");
    if (move) {
      hintCell = move;
      window.GomokuAudio.playHint();
      setStatus((rapfiReady ? "Rapfi NNUE" : "AI") + " suggests highlighted gold intersection");
    }
  });

  document.getElementById("btn-engine-info").addEventListener("click", function () {
    engineModal.classList.remove("hidden");
  });
  document.getElementById("btn-engine-close").addEventListener("click", function () {
    engineModal.classList.add("hidden");
  });
  engineModal.addEventListener("click", function (e) {
    if (e.target === engineModal) engineModal.classList.add("hidden");
  });

  async function startNewMatchWithAdGate() {
    if (mode === "online" && mpRoomCode) {
      if (winnerSeat !== null || isDraw) {
        await ads.requestAdBreak("interstitial", "online_rematch");
        mp.requestRematch();
        setStatus("Rematch requested...");
      }
      return;
    }
    if (winnerSeat !== null || isDraw) {
      matchesSinceAd += 1;
      if (matchesSinceAd >= 1) {
        matchesSinceAd = 0;
        await ads.requestAdBreak("interstitial", "post_match_rematch");
      }
    }
    resetLocalBoard();
  }

  document.getElementById("btn-new-game").addEventListener("click", function () { void startNewMatchWithAdGate(); });
  document.getElementById("btn-banner-rematch").addEventListener("click", function () { void startNewMatchWithAdGate(); });
  document.getElementById("btn-banner-close").addEventListener("click", function () { winnerBanner.classList.add("hidden"); });

  btnSound.addEventListener("click", function () {
    const on = window.GomokuAudio.toggleSfx();
    btnSound.classList.toggle("active", on);
    btnSound.textContent = on ? "🔊" : "🔇";
  });

  btnMusic.addEventListener("click", function () {
    const on = window.GomokuAudio.toggleMusic();
    btnMusic.classList.toggle("active", on);
  });

  const btnBats = document.getElementById("btn-bats");
  if (btnBats && bats) {
    btnBats.addEventListener("click", function () {
      const on = bats.toggle();
      btnBats.classList.toggle("active", on);
    });
  }

  const btnTheme = document.getElementById("btn-theme");
  if (btnTheme) {
    btnTheme.addEventListener("click", function () {
      themeIdx = (themeIdx + 1) % THEMES.length;
      const t = THEMES[themeIdx];
      document.body.setAttribute("data-theme", t);
      btnTheme.textContent = t.charAt(0).toUpperCase() + t.slice(1);
      if (bats) bats.setDayMode(t === "day");
    });
  }

  document.getElementById("btn-quick-match").addEventListener("click", async function () {
    try {
      await ensureOnlineConnected();
      mp.quickMatch();
    } catch (_) {
      setStatus("Could not reach mp.playdesk.live");
    }
  });

  document.getElementById("btn-create-room").addEventListener("click", async function () {
    try {
      await ensureOnlineConnected();
      mp.createRoom(true);
    } catch (_) {
      setStatus("Could not reach mp.playdesk.live");
    }
  });

  document.getElementById("btn-join-room").addEventListener("click", async function () {
    const code = (mpRoomInput.value || "").trim().toUpperCase();
    if (!code) return;
    try {
      await ensureOnlineConnected();
      mp.joinRoom(code);
    } catch (_) {
      setStatus("Could not reach mp.playdesk.live");
    }
  });

  document.getElementById("btn-spectate-room").addEventListener("click", async function () {
    const code = (mpRoomInput.value || "").trim().toUpperCase();
    if (!code) return;
    try {
      await ensureOnlineConnected();
      mp.spectateRoom(code);
    } catch (_) {
      setStatus("Could not reach mp.playdesk.live");
    }
  });

  document.getElementById("btn-leave-room").addEventListener("click", function () {
    mp.leaveRoom();
    mpRoomCode = null;
    mpRoomBanner.classList.add("hidden");
    chatBox.classList.add("hidden");
    mpSpecCountEl.classList.add("hidden");
    resetLocalBoard();
    setStatus("Left room");
  });

  chatForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const txt = (chatInput.value || "").trim();
    if (!txt) return;
    mp.sendChat(txt);
    chatInput.value = "";
  });

  // Init
  initRapfiEngine();
  btnSound.classList.toggle("active", window.GomokuAudio.isSfxEnabled());
  btnSound.textContent = window.GomokuAudio.isSfxEnabled() ? "🔊" : "🔇";
  updateStreakUI();
  resetLocalBoard();
  resizeBoard();
  window.addEventListener("resize", resizeBoard);
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resizeBoard).observe(boardWrap);
  }
  window.requestAnimationFrame(renderFrame);
})();
