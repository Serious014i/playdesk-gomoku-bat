import {
  ActivatedRoute,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DomSanitizer,
  Input,
  Meta,
  NgTemplateOutlet,
  NgZone,
  Output,
  PLATFORM_ID,
  Router,
  Title,
  ViewChild,
  ViewChildren,
  __spreadProps,
  __spreadValues,
  afterNextRender,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  isPlatformBrowser,
  model,
  output,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  viewChildren,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction2,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeResourceUrl,
  ɵɵstyleMap,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-O5XVOSIM.js";

// src/app/game/xo-bat-moves.ts
var pick = (xs) => xs[Math.floor(Math.random() * xs.length)];
var rand = (lo, hi) => lo + Math.random() * (hi - lo);
var near = (s) => s <= 0 ? 1 : s >= 3 ? 2 : s + pick([-1, 1]);
var seatOr = (st, kind, frac, other) => {
  const s = st.seats(kind);
  return s.length ? { seat: pick(s), frac } : { edge: freeSlot(st, other) };
};
var freeSlot = (st, other) => pick([0, 1, 2, 3].filter((s) => s !== st.slotOf(other)));
var react = (st, b, text, ms = 700) => st.later(() => {
  if (st.idle(b)) st.say(b, text);
}, ms);
var home = (st, b, other, style = "glide", then) => st.go(b, { edge: st.slotOf(other) === 0 ? 1 : 0 }, style, then);
var beside = (t, frac) => "seat" in t ? { seat: t.seat, frac } : "edge" in t ? { edge: near(t.edge) } : t;
var mid = (p, q) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
function scenes() {
  return [
    // ── one bat moves somewhere new, the other reacts ──
    { name: "hop-next", duet: false, run: (st, a, b) => st.go(a, { edge: near(Math.max(0, st.slotOf(a))) }, "hop") },
    { name: "hop-far", duet: false, run: (st, a, b) => {
      st.go(a, { edge: st.slotOf(b) >= 2 ? 0 : 3 }, "hop");
      react(st, b, "\u{1F440}");
    } },
    { name: "glide-dock", duet: false, run: (st, a, b) => {
      st.go(a, seatOr(st, "sit", rand(0.2, 0.8), b), "glide");
      react(st, b, "bye!");
    } },
    { name: "arc-dock", duet: false, run: (st, a, b) => st.go(a, seatOr(st, "sit", rand(0.15, 0.85), b), "arc") },
    { name: "zigzag-dock", duet: false, run: (st, a, b) => {
      st.go(a, seatOr(st, "sit", rand(0.2, 0.8), b), "zigzag");
      st.say(a, "zig zag!");
    } },
    { name: "hang-bar-left", duet: false, run: (st, a, b) => st.go(a, seatOr(st, "hang", rand(0.08, 0.25), b), "arc", () => st.say(a, "upside down \u{1F643}")) },
    { name: "hang-bar-right", duet: false, run: (st, a, b) => st.go(a, seatOr(st, "hang", rand(0.75, 0.92), b), "spiral") },
    { name: "wave-home", duet: false, run: (st, a, b) => st.go(a, { air: st.sky(rand(0.2, 0.8), 0.18), ms: 900 }, "wave", () => home(st, a, b, "wave")) },
    { name: "loop-home", duet: false, run: (st, a, b) => {
      st.say(a, "wheee!");
      st.go(a, { edge: Math.max(0, st.slotOf(a)) }, "loop");
    } },
    {
      name: "peekaboo",
      duet: false,
      run: (st, a, b) => st.go(a, { cave: true }, "spiral", () => st.later(() => {
        st.say(a, "boo!");
        st.go(a, { edge: freeSlot(st, b) }, "bounce");
        react(st, b, "eek! \u{1F606}", 600);
      }, 4500))
    },
    { name: "swoop-seat", duet: false, run: (st, a, b) => st.go(a, { edge: freeSlot(st, b) }, "swoop") },
    { name: "bounce-dock", duet: false, run: (st, a, b) => st.go(a, seatOr(st, "sit", rand(0.3, 0.7), b), "bounce") },
    { name: "flutter-bar", duet: false, run: (st, a, b) => st.go(a, seatOr(st, "hang", pick([rand(0.06, 0.28), rand(0.72, 0.94)]), b), "flutter") },
    { name: "dip-rise", duet: false, run: (st, a, b) => st.go(a, { edge: freeSlot(st, b) }, "dip") },
    { name: "stretch", duet: false, run: (st, a, b) => {
      st.stretch(a, 2600);
      react(st, b, "*yawn*", 1400);
    } },
    { name: "spin-show", duet: false, run: (st, a, b) => {
      st.trick(a, "spin");
      react(st, b, "\u{1F44F}", 900);
    } },
    {
      name: "dizzy",
      duet: false,
      run: (st, a, b) => {
        st.trick(a, "loop");
        st.later(() => st.trick(a, "loop"), 1300);
        st.later(() => st.say(a, "@_@"), 2600);
        react(st, b, "hehe", 3300);
      }
    },
    { name: "star-catch", duet: false, run: (st, a, b) => st.go(a, { air: st.sky(0.12, 0.08), ms: 1400 }, "arc", () => {
      st.say(a, "\u2728 got one!");
      home(st, a, b, "glide");
    }) },
    { name: "moon-visit", duet: false, run: (st, a, b) => st.go(a, { air: st.sky(0.86, 0.1), ms: 1600 }, "wave", () => {
      st.say(a, "\u{1F319}");
      home(st, a, b, "swoop");
    }) },
    {
      name: "lookout",
      duet: false,
      run: (st, a, b) => st.go(a, { air: st.sky(0.5, 0.3), ms: 1800 }, "flutter", () => {
        st.say(a, "all clear!");
        st.go(a, seatOr(st, "sit", 0.5, b), "glide");
      })
    },
    // ── the two of them together ──
    { name: "dance", duet: true, run: (st) => st.dance() },
    { name: "chase", duet: true, run: (st, a) => st.chase(a) },
    {
      name: "visit-heart",
      duet: true,
      run: (st, a, b) => {
        const s = st.slotOf(b);
        st.go(a, { edge: s < 0 ? 0 : s >= 3 ? 2 : s + 1 }, "arc", () => {
          st.say(a, "\u2764");
          react(st, b, "hi \u{1F495}", 900);
        });
      }
    },
    {
      name: "swap-high-five",
      duet: true,
      run: (st, a, b) => {
        const sa = Math.max(0, st.slotOf(a)), sb = Math.max(0, st.slotOf(b));
        st.go(a, { edge: sb === sa ? near(sa) : sb }, "arc");
        st.go(b, { edge: sa }, "swoop");
        st.later(() => {
          st.say(a, "\u270B");
          st.say(b, "\u270B");
        }, 1200);
      }
    },
    {
      name: "tag",
      duet: true,
      run: (st, a, b) => {
        st.go(a, { edge: Math.max(0, st.slotOf(b)) === 0 ? 1 : Math.max(0, st.slotOf(b)) - 1 }, "glide", () => {
          st.say(a, "tag! \u{1F61C}");
          const t = seatOr(st, "sit", 0.3, a);
          st.later(() => {
            st.go(a, t, "zigzag");
            st.later(() => {
              st.go(b, beside(t, 0.42), "arc", () => st.say(b, "got you!"));
            }, 700);
          }, 600);
        });
      }
    },
    {
      name: "hide-and-seek",
      duet: true,
      run: (st, a, b) => {
        st.say(b, "1\u2026 2\u2026 3\u2026");
        st.go(a, { cave: true }, "glide", () => {
          st.later(() => st.go(b, { air: st.sky(0.3, 0.2), ms: 700 }, "zigzag", () => st.go(b, { air: st.sky(0.6, 0.15), ms: 700 }, "wave", () => {
            st.say(b, "found you!");
            st.later(() => {
              st.say(a, "hehe \u{1F648}");
              st.go(a, { edge: 1 }, "bounce");
              st.go(b, { edge: 0 }, "glide");
            }, 900);
          })), 1200);
        });
      }
    },
    {
      name: "race-dock",
      duet: true,
      run: (st, a, b) => {
        let won = false;
        const fin = (x) => () => {
          if (!won) {
            won = true;
            st.say(x, "first! \u{1F3C1}");
          } else st.say(x, "no fair!");
        };
        st.say(a, "race you!");
        st.go(a, seatOr(st, "sit", 0.38, b), "glide", fin(a));
        st.go(b, seatOr(st, "sit", 0.6, a), "swoop", fin(b));
      }
    },
    {
      name: "parade",
      duet: true,
      run: (st, a, b) => {
        st.go(a, { air: st.sky(0.15, 0.2), ms: 300 }, "arc", () => st.go(a, { air: st.sky(0.75, 0.2), ms: 400 }, "wave", () => st.go(a, { edge: 0 }, "glide")));
        st.later(() => st.go(b, { air: st.sky(0.1, 0.22), ms: 300 }, "arc", () => st.go(b, { air: st.sky(0.68, 0.22), ms: 400 }, "wave", () => st.go(b, { edge: 1 }, "glide"))), 600);
      }
    },
    {
      name: "orbit",
      duet: true,
      run: (st, a, b) => {
        const c = st.sky(0.45, 0.22);
        st.go(b, { air: c, ms: 4200 }, "glide", () => home(st, b, a, "glide"));
        st.later(() => st.go(a, { air: { x: c.x + 60, y: c.y }, ms: 200 }, "spiral", () => st.go(a, { air: { x: c.x - 60, y: c.y }, ms: 200 }, "arc", () => st.go(a, { air: { x: c.x + 55, y: c.y + 6 }, ms: 300 }, "swoop", () => st.go(a, { edge: 2 }, "glide")))), 400);
        react(st, b, "ooh!", 2200);
      }
    },
    {
      name: "kiss",
      duet: true,
      run: (st, a, b) => {
        const m = mid(st.pos(a), st.pos(b));
        const y = Math.min(m.y - 70, st.sky(0.5, 0.25).y);
        st.go(a, { air: { x: m.x - 26, y }, ms: 1300 }, "arc", () => {
          st.say(a, "\u2764");
          home(st, a, b, "glide");
        });
        st.go(b, { air: { x: m.x + 26, y }, ms: 1300 }, "arc", () => {
          st.say(b, "\u{1F61A}");
          st.go(b, { edge: st.slotOf(a) <= 0 ? 1 : 0 }, "swoop");
        });
      }
    },
    {
      name: "gift",
      duet: true,
      run: (st, a, b) => {
        const giver = st.isBoy(a) ? a : b, taker = giver === a ? b : a;
        st.go(giver, { air: st.sky(0.85, 0.12), ms: 900 }, "arc", () => {
          st.say(giver, "\u{1F338}");
          const s = Math.max(0, st.slotOf(taker));
          st.go(giver, { edge: s >= 3 ? 2 : s + 1 }, "wave", () => {
            st.say(giver, "for you \u{1F338}");
            react(st, taker, "aww \u{1F495}", 1e3);
          });
        });
      }
    },
    {
      name: "duet-song",
      duet: true,
      run: (st, a, b) => {
        ["\u266A", "\u266B", "\u266A \u266A", "\u266B \u266B"].forEach((n, i) => st.later(() => st.say(i % 2 ? b : a, n), i * 1100));
      }
    },
    {
      name: "mirror",
      duet: true,
      run: (st, a, b) => {
        st.go(a, { air: st.sky(0.25, 0.2), ms: 600 }, "arc", () => st.go(a, { edge: 0 }, "loop"));
        st.go(b, { air: st.sky(0.75, 0.2), ms: 600 }, "arc", () => st.go(b, { edge: 1 }, "loop"));
      }
    },
    {
      name: "hang-together",
      duet: true,
      run: (st, a, b) => {
        const h = st.seats("hang");
        if (!h.length) {
          st.go(a, { edge: 2 }, "hop");
          st.go(b, { edge: 3 }, "hop");
          return;
        }
        const s = pick(h);
        st.go(a, { seat: s, frac: 0.16 }, "arc", () => st.say(a, "\u2026"));
        st.go(b, { seat: s, frac: 0.23 }, "swoop", () => st.later(() => st.say(b, "\u2026 hihi"), 900));
      }
    },
    {
      name: "dock-together",
      duet: true,
      run: (st, a, b) => {
        const d = st.seats("sit");
        if (!d.length) {
          st.go(a, { edge: 0 }, "glide");
          st.go(b, { edge: 1 }, "glide");
          return;
        }
        const s = pick(d);
        st.go(a, { seat: s, frac: 0.3 }, "glide");
        st.go(b, { seat: s, frac: 0.38 }, "arc", () => st.say(b, "cozy \u{1F60A}"));
      }
    },
    {
      name: "seesaw",
      duet: true,
      run: (st, a, b) => {
        for (let i = 0; i < 3; i++) {
          st.later(() => st.go(a, { edge: Math.max(0, st.slotOf(a)) }, "hop"), i * 1500);
          st.later(() => st.go(b, { edge: Math.max(0, st.slotOf(b)) }, "hop"), i * 1500 + 750);
        }
      }
    },
    {
      name: "follow-leader",
      duet: true,
      run: (st, a, b) => {
        const t = seatOr(st, "sit", 0.25, b);
        st.go(a, t, "wave", () => st.say(a, "follow me!"));
        st.later(() => st.go(b, beside(t, 0.33), "wave"), 700);
      }
    },
    {
      name: "shy",
      duet: true,
      run: (st, a, b) => {
        const s = Math.max(0, st.slotOf(b));
        st.go(a, { edge: s >= 3 ? 2 : s + 1 }, "glide", () => {
          st.say(b, "eek!");
          st.go(b, { edge: s >= 2 ? 0 : 3 }, "zigzag");
          st.later(() => st.say(a, "hey! \u{1F605}"), 900);
        });
      }
    },
    {
      name: "cuddle-nap",
      duet: true,
      run: (st, a, b) => {
        st.say(a, "nap? \u{1F634}");
        st.go(a, { cave: true }, "glide");
        st.later(() => st.go(b, { cave: true }, "arc"), 900);
        st.later(() => {
          st.go(a, { edge: 0 }, "bounce");
          st.later(() => st.go(b, { edge: 1 }, "glide", () => st.say(b, "refreshed \u2728")), 1e3);
        }, 11e3);
      }
    },
    {
      name: "boy-shows-off",
      duet: true,
      run: (st, a, b) => {
        const boy = st.isBoy(a) ? a : b, girl = boy === a ? b : a;
        st.go(boy, { air: st.sky(0.4, 0.22), ms: 1500 }, "arc", () => {
          st.trick(boy, "loop");
          react(st, girl, "\u{1F60D}", 900);
          st.later(() => home(st, boy, girl, "swoop"), 1500);
        });
      }
    },
    {
      name: "girl-shows-off",
      duet: true,
      run: (st, a, b) => {
        const girl = st.isBoy(a) ? b : a, boy = girl === a ? b : a;
        st.go(girl, { air: st.sky(0.55, 0.2), ms: 1500 }, "spiral", () => {
          st.trick(girl, "spin");
          react(st, boy, "wow!", 900);
          st.later(() => home(st, girl, boy, "wave"), 1500);
        });
      }
    },
    {
      name: "lost-found",
      duet: true,
      run: (st, a, b) => {
        st.go(a, seatOr(st, "hang", 0.9, b), "swoop", () => {
          st.later(() => st.say(b, "where are you?"), 600);
          st.later(() => {
            st.say(a, "here!");
            home(st, a, b, "arc");
          }, 2400);
        });
      }
    },
    {
      name: "bump",
      duet: true,
      run: (st, a, b) => {
        const m = mid(st.pos(a), st.pos(b));
        st.go(a, { air: { x: m.x - 20, y: m.y - 50 }, ms: 200 }, "glide", () => {
          st.say(a, "oops!");
          st.go(a, { edge: 0 }, "bounce");
        });
        st.go(b, { air: { x: m.x + 20, y: m.y - 50 }, ms: 200 }, "glide", () => {
          st.say(b, "ouch \u{1F635}");
          st.go(b, { edge: 2 }, "bounce");
        });
      }
    },
    {
      name: "synchro-hop",
      duet: true,
      run: (st, a, b) => {
        st.go(a, { edge: 1 }, "hop");
        st.go(b, { edge: 2 }, "hop");
        st.later(() => {
          st.go(a, { edge: 0 }, "hop");
          st.go(b, { edge: 1 }, "hop");
        }, 2600);
      }
    },
    {
      name: "swing",
      duet: true,
      run: (st, a, b) => {
        const h = st.seats("hang");
        const t = h.length ? { seat: h[0], frac: 0.8 } : { edge: 3 };
        st.go(a, t, "arc", () => {
          st.say(a, "wheee");
          st.later(() => st.go(b, "seat" in t ? { seat: t.seat, frac: 0.87 } : { edge: 2 }, "arc", () => st.say(b, "wheee!")), 600);
        });
      }
    },
    {
      name: "relay",
      duet: true,
      run: (st, a, b) => {
        const d = seatOr(st, "sit", 0.5, b), h = seatOr(st, "hang", 0.2, a);
        st.go(a, d, "glide");
        st.go(b, h, "arc");
        st.later(() => {
          st.go(a, h, "swoop");
          st.go(b, d, "dip");
          st.later(() => {
            st.say(a, "swap!");
          }, 900);
        }, 6e3);
      }
    },
    {
      name: "peek-over",
      duet: false,
      run: (st, a, b) => {
        const p = st.pos(a);
        st.go(a, { air: { x: p.x, y: p.y - 46 }, ms: 1300 }, "flutter", () => {
          st.say(a, "\u{1F440}");
          st.go(a, { edge: Math.max(0, st.slotOf(a)) }, "glide");
        });
      }
    },
    { name: "stretch-duo", duet: true, run: (st, a, b) => {
      st.stretch(a, 2400);
      st.later(() => st.stretch(b, 2400), 700);
      st.later(() => st.say(b, "ahh \u2728"), 2600);
    } },
    {
      name: "whisper",
      duet: true,
      run: (st, a, b) => {
        const s = Math.max(0, st.slotOf(b));
        st.go(a, { edge: s >= 3 ? 2 : s + 1 }, "hop", () => {
          st.say(a, "psst\u2026");
          react(st, b, "hehe \u{1F92D}", 1100);
        });
      }
    },
    { name: "goodnight-early", duet: true, run: (st, a, b) => {
      st.say(a, "*yawn*");
      react(st, b, "*yawn* \u{1F62A}", 900);
      st.later(() => st.napTogether(), 1800);
    } }
  ];
}

// src/app/game/xo-bat.component.ts
var _c0 = ["pos"];
var _c1 = ["tilt"];
var _c2 = ["trick"];
var _c3 = ["cave"];
var _forTrack0 = ($index, $item) => $item.id;
function XoBatComponent_Conditional_12_For_1_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "path", 39);
  }
}
function XoBatComponent_Conditional_12_For_1_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "g", 48);
    \u0275\u0275domElement(1, "path", 53)(2, "path", 54)(3, "circle", 55);
    \u0275\u0275domElementEnd();
  }
}
function XoBatComponent_Conditional_12_For_1_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "g", 49);
    \u0275\u0275domElement(1, "path", 56)(2, "path", 57)(3, "circle", 58);
    \u0275\u0275domElementEnd();
  }
}
function XoBatComponent_Conditional_12_For_1_Conditional_45_Conditional_2_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "i", 61);
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    \u0275\u0275styleProp("--dx", s_r2.dx, "px")("--dy", s_r2.dy, "px")("animation-delay", s_r2.delay, "ms");
  }
}
function XoBatComponent_Conditional_12_For_1_Conditional_45_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, XoBatComponent_Conditional_12_For_1_Conditional_45_Conditional_2_For_1_Template, 1, 6, "i", 60, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275repeater(ctx_r2.sparkles);
  }
}
function XoBatComponent_Conditional_12_For_1_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 59);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(2, XoBatComponent_Conditional_12_For_1_Conditional_45_Conditional_2_Template, 2, 0);
  }
  if (rf & 2) {
    const bb_r4 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(bb_r4.text);
    \u0275\u0275advance();
    \u0275\u0275conditional(bb_r4.text === "eep!" ? 2 : -1);
  }
}
function XoBatComponent_Conditional_12_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 16, 1)(2, "div", 17, 2)(4, "div", 18, 3);
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(6, "svg", 19);
    \u0275\u0275domElement(7, "path", 20)(8, "path", 21)(9, "path", 22)(10, "path", 23)(11, "path", 24)(12, "path", 25)(13, "ellipse", 26)(14, "ellipse", 27);
    \u0275\u0275domElementStart(15, "g", 28);
    \u0275\u0275domElement(16, "circle", 29)(17, "circle", 30);
    \u0275\u0275domElementStart(18, "g", 31);
    \u0275\u0275domElement(19, "circle", 32)(20, "circle", 33)(21, "circle", 34)(22, "circle", 35);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(23, "g", 36);
    \u0275\u0275domElement(24, "rect", 37)(25, "rect", 38);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(26, XoBatComponent_Conditional_12_For_1_Conditional_26_Template, 1, 0, ":svg:path", 39);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(27, "g", 40);
    \u0275\u0275domElement(28, "path", 41)(29, "path", 42);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElement(30, "ellipse", 43)(31, "ellipse", 44)(32, "path", 45)(33, "path", 46)(34, "path", 47);
    \u0275\u0275conditionalCreate(35, XoBatComponent_Conditional_12_For_1_Conditional_35_Template, 4, 0, ":svg:g", 48)(36, XoBatComponent_Conditional_12_For_1_Conditional_36_Template, 4, 0, ":svg:g", 49);
    \u0275\u0275domElement(37, "path", 50);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275domElementStart(38, "span", 51)(39, "b");
    \u0275\u0275text(40, "z");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(41, "b");
    \u0275\u0275text(42, "z");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(43, "b");
    \u0275\u0275text(44, "z");
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(45, XoBatComponent_Conditional_12_For_1_Conditional_45_Template, 3, 2);
    \u0275\u0275domElementStart(46, "span", 52);
    \u0275\u0275domListener("pointerdown", function XoBatComponent_Conditional_12_For_1_Template_span_pointerdown_46_listener($event) {
      const b_r5 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onDown(b_r5, $event));
    });
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const b_r5 = ctx.$implicit;
    \u0275\u0275classMap("bat-pos " + b_r5.kind + " pose-" + b_r5.pose());
    \u0275\u0275classProp("dragging", b_r5.dragging());
    \u0275\u0275advance(26);
    \u0275\u0275conditional(b_r5.kind === "girl" ? 26 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275conditional(b_r5.kind === "boy" ? 35 : 36);
    \u0275\u0275advance(10);
    \u0275\u0275conditional((tmp_19_0 = b_r5.bubble()) ? 45 : -1, tmp_19_0);
  }
}
function XoBatComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, XoBatComponent_Conditional_12_For_1_Template, 47, 7, "div", 15, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.bats);
  }
}
var NO_FLY_ATTR = "data-xo-nofly";
var PERCH_ATTR = "data-xo-perch";
var XoBatComponent = class _XoBatComponent {
  /** Day theme: the bats are asleep somewhere out of sight; only their cave stays. At night they come out again. */
  day = input(false, ...ngDevMode ? [{ debugName: "day" }] : (
    /* istanbul ignore next */
    []
  ));
  posEls = viewChildren("pos", ...ngDevMode ? [{ debugName: "posEls" }] : (
    /* istanbul ignore next */
    []
  ));
  tiltEls = viewChildren("tilt", ...ngDevMode ? [{ debugName: "tiltEls" }] : (
    /* istanbul ignore next */
    []
  ));
  trickEls = viewChildren("trick", ...ngDevMode ? [{ debugName: "trickEls" }] : (
    /* istanbul ignore next */
    []
  ));
  caveEl = viewChild.required("cave");
  zone = inject(NgZone);
  browser = isPlatformBrowser(inject(PLATFORM_ID));
  bats = [this.makeBat(0, "boy"), this.makeBat(1, "girl")];
  sparkles = Array.from({ length: 6 }, (_, k) => {
    const a = k / 6 * Math.PI * 2;
    return { dx: Math.round(Math.cos(a) * 34), dy: Math.round(Math.sin(a) * 26), delay: k * 40 };
  });
  static SIZE = 72;
  /** The bat's visible bottom inside its 72px box (the SVG is 120x84, centred): where it sits on an edge. */
  static FEET = 48;
  static CAVE_W = 100;
  static CAVE_H = 62;
  static SLOT_W = 50;
  static MARGIN = 6;
  raf = 0;
  /** While both bats rest, the loop drops from every frame to this slow timer (nothing on screen moves by script). */
  slow = null;
  static REST_TICK_MS = 250;
  static BLINK_MS = 5500;
  caveShown = null;
  /** The last lean written per tilt element (a read-back of style.transform is re-serialised, so compare our own). */
  leans = /* @__PURE__ */ new WeakMap();
  running = false;
  reduced = false;
  ready = false;
  zones = [];
  perchRect = null;
  zonesAt = 0;
  bubbleN = 0;
  nextAct = 0;
  sleepAt = 0;
  wakeAt = 0;
  sleepPhase = "none";
  seatEls = [];
  catalogue = scenes();
  recent = [];
  clickTimer = null;
  timers = [];
  guard = null;
  guardRaf = 0;
  constructor() {
    if (!this.browser)
      return;
    const destroyRef = inject(DestroyRef);
    effect(() => {
      const day = this.day();
      untracked(() => {
        if (!this.ready)
          return;
        if (day) {
          this.stop();
          return;
        }
        this.later(() => {
          this.measure(true);
          for (const b of this.bats) {
            Object.assign(b, { mode: "rest", perch: "cave", drop: null, path: null, waypoints: [], waking: false, dozing: false, onLand: null, drag: null });
            const s = this.perchSpot(b);
            b.x = b.tx = s.x;
            b.y = b.ty = s.y;
            this.setPose(b);
            this.place(b, 0);
          }
          const now = performance.now();
          this.sleepPhase = this.reduced ? "none" : "asleep";
          this.wakeAt = now + 1800;
          if (this.reduced)
            this.bats.forEach((b) => {
              b.perch = "edge";
              this.settle(b, true);
            });
          if (!document.hidden)
            this.zone.runOutsideAngular(() => this.start());
        }, 0);
      });
    });
    afterNextRender(() => {
      this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.measure(true);
      const now = performance.now();
      for (const b of this.bats) {
        b.perch = this.reduced ? "edge" : "cave";
        const s = this.perchSpot(b);
        b.x = b.tx = s.x;
        b.y = b.ty = s.y;
        this.setPose(b);
        this.place(b, 0);
      }
      this.sleepPhase = this.reduced ? "none" : "asleep";
      this.wakeAt = now + 2500 + Math.random() * 2e3;
      this.sleepAt = now + 15e4 + Math.random() * 9e4;
      this.nextAct = now + 2e4;
      this.ready = true;
      const onResize = () => {
        this.zonesAt = 0;
        this.settleAll();
      };
      const onScroll = () => {
        this.zonesAt = 0;
      };
      const onMove = (e) => {
        const d = this.bats.find((b) => b.drag?.id === e.pointerId);
        if (d) {
          this.dragTo(d, e);
          return;
        }
        if (e.pointerType === "touch")
          return;
        for (const b of this.bats)
          if (b.mode === "follow")
            this.aim(b, e.clientX, e.clientY);
      };
      const onUp = (e) => {
        const d = this.bats.find((b) => b.drag?.id === e.pointerId);
        if (d)
          this.endDrag(d, e);
      };
      const onClick = (e) => {
        if (this.reduced || !this.bats.some((b) => b.mode === "follow") || this.onBat(e.target))
          return;
        if (this.clickTimer)
          clearTimeout(this.clickTimer);
        this.clickTimer = null;
        if (e.detail > 1)
          return;
        const x = e.clientX, y = e.clientY;
        this.clickTimer = setTimeout(() => {
          this.clickTimer = null;
          for (const b of this.bats)
            if (b.mode === "follow") {
              this.aim(b, x, y);
              this.trick(b, "loop");
              this.say(b, "eep!");
            }
        }, 260);
      };
      const onDbl = (e) => {
        if (this.clickTimer) {
          clearTimeout(this.clickTimer);
          this.clickTimer = null;
        }
        if (this.onBat(e.target) || this.isControl(e.target))
          return;
        for (const b of this.bats)
          if (b.mode === "follow")
            this.zone.run(() => this.stayAt(b, e.clientX, e.clientY));
      };
      const onVisibility = () => document.hidden ? this.stop() : this.start();
      this.zone.runOutsideAngular(() => {
        window.addEventListener("resize", onResize, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true, capture: true });
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerup", onUp, { passive: true });
        window.addEventListener("pointercancel", onUp, { passive: true });
        window.addEventListener("click", onClick, { passive: true });
        window.addEventListener("dblclick", onDbl, { passive: true });
        document.addEventListener("visibilitychange", onVisibility);
        this.guard = setInterval(() => {
          if (!this.guardRaf)
            this.guardRaf = requestAnimationFrame(() => {
              this.guardRaf = 0;
              this.settleAll();
            });
        }, 400);
        this.start();
      });
      destroyRef.onDestroy(() => {
        window.removeEventListener("resize", onResize);
        window.removeEventListener("scroll", onScroll, { capture: true });
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        window.removeEventListener("click", onClick);
        window.removeEventListener("dblclick", onDbl);
        document.removeEventListener("visibilitychange", onVisibility);
        this.stop();
        if (this.guard)
          clearInterval(this.guard);
        if (this.guardRaf)
          cancelAnimationFrame(this.guardRaf);
        if (this.clickTimer)
          clearTimeout(this.clickTimer);
        this.timers.forEach(clearTimeout);
      });
    });
  }
  // ── pointer on a bat: press = click (follow / rest), move = drag ──
  onDown(b, e) {
    if (e.button !== 0)
      return;
    try {
      this.posEls()[b.id].nativeElement.setPointerCapture(e.pointerId);
    } catch {
    }
    b.drag = { id: e.pointerId, dx: e.clientX - b.x, dy: e.clientY - b.y, sx: e.clientX, sy: e.clientY, moved: false };
    e.preventDefault();
  }
  dragTo(b, e) {
    const d = b.drag;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 5)
      return;
    if (!d.moved) {
      d.moved = true;
      this.zone.run(() => {
        b.dragging.set(true);
        b.waking = false;
        b.pose.set("fly");
      });
    }
    b.x = b.tx = this.clampX(e.clientX - d.dx);
    b.y = b.ty = this.clampY(e.clientY - d.dy);
    this.place(b, 0);
  }
  endDrag(b, e) {
    const d = b.drag;
    b.drag = null;
    if (d.moved) {
      this.zone.run(() => b.dragging.set(false));
      this.measure(true);
      b.path = null;
      b.waypoints = [];
      if (this.overZone(b.x, b.y)) {
        this.goRest(b, "edge");
        return;
      }
      b.drop = { x: Math.round(b.x), y: Math.round(b.y) };
      b.mode = "rest";
      b.perch = "drop";
      this.setPose(b);
      this.say(b, "ok, here \u{1F60A}");
      this.resumeSoon();
    } else if (e.type === "pointerup") {
      this.onBatClick(b);
    }
  }
  onBatClick(b) {
    if (this.reduced) {
      this.say(b, "hi! \u{1F987}");
      return;
    }
    if (b.mode === "follow") {
      this.say(b, "nap time \u{1F4A4}");
      this.goRest(b, b.perch === "drop" ? "drop" : "edge");
      return;
    }
    b.mode = "follow";
    b.path = null;
    b.waypoints = [];
    b.onLand = null;
    b.after = null;
    b.waking = false;
    b.dozing = false;
    b.lastPointer = performance.now();
    const other = this.bats[1 - b.id];
    b.side = other.mode === "follow" ? -other.side : 1;
    b.tx = b.x;
    b.ty = b.y - 30;
    this.setPose(b);
    this.trick(b, "spin");
    this.say(b, this.reduced ? "hi! \u{1F987}" : "let's go! \u{1F987}");
  }
  /** Double-click: stop following and stay at that spot (off the board). */
  stayAt(b, px, py) {
    const s = _XoBatComponent.SIZE;
    this.measure(true);
    const spot = this.avoid(this.clampX(px - s / 2), this.clampY(py - s / 2));
    b.drop = { x: Math.round(spot.x), y: Math.round(spot.y) };
    this.say(b, "staying \u{1F4CC}");
    this.goRest(b, "drop");
    this.resumeSoon();
  }
  /** A parked bat is free again: after a short rest the two carry on playing on their own from where it sits. */
  resumeSoon() {
    this.nextAct = Math.min(this.nextAct, performance.now() + 7e3 + Math.random() * 4e3);
  }
  // ── states ──
  goRest(b, perch, onLand = null) {
    b.perch = perch;
    if (perch !== "drop")
      b.drop = null;
    b.path = null;
    b.waypoints = [];
    b.onLand = onLand;
    b.after = null;
    if (perch !== "cave")
      b.waking = false;
    if (this.reduced) {
      b.mode = "rest";
      this.settle(b, true);
      onLand?.();
      b.onLand = null;
      return;
    }
    b.mode = "land";
    b.goal = null;
    this.setPose(b);
  }
  fly(b) {
    b.mode = "fly";
    b.goal = null;
    b.waking = false;
    b.dozing = false;
    b.onLand = null;
    b.after = null;
    b.stretchUntil = 0;
    this.setPose(b);
  }
  idle(b) {
    return b.mode === "rest" && !b.drag && !b.waking;
  }
  // ── the director: one calm thing at a time ──
  direct(now) {
    if (this.reduced)
      return;
    if (this.sleepPhase === "going" && this.bats.every((b) => b.mode !== "land" || b.perch !== "cave")) {
      const inCave = this.bats.filter((b) => b.mode === "rest" && b.perch === "cave");
      if (inCave.length) {
        this.sleepPhase = "asleep";
        this.wakeAt = now + 45e3 + Math.random() * 5e4;
      } else
        this.sleepPhase = "none";
    }
    if (this.sleepPhase === "asleep" && now > this.wakeAt) {
      this.wakeUp(now);
      return;
    }
    if (this.sleepPhase !== "none")
      return;
    for (const b of this.bats)
      this.dozeCycle(b, now);
    if (now < this.nextAct)
      return;
    const idle = this.bats.filter((b) => this.idle(b));
    if (idle.length === 0) {
      this.nextAct = now + 6e3;
      return;
    }
    this.nextAct = now + 15e3 + Math.random() * 15e3;
    if (idle.length === 2 && now > this.sleepAt) {
      this.goSleep();
      return;
    }
    const options = this.catalogue.filter((c) => (!c.duet || idle.length === 2) && !this.recent.includes(c.name));
    const scene = options[Math.floor(Math.random() * options.length)] ?? this.catalogue[0];
    this.recent = [...this.recent, scene.name].slice(-12);
    const actor = idle[Math.floor(Math.random() * idle.length)];
    const partner = this.bats[1 - actor.id];
    for (const b of idle) {
      b.dozing = false;
      b.dozeFlipAt = now + 2e4;
      this.setPose(b);
    }
    scene.run(this.stage, actor, partner);
  }
  /** A sitting bat dozes off now and then (eyes shut, z z z) and wakes again. */
  dozeCycle(b, now) {
    if (!this.idle(b) || b.perch === "cave") {
      if (b.dozing) {
        b.dozing = false;
        this.setPose(b);
      }
      return;
    }
    if (!b.dozeFlipAt)
      b.dozeFlipAt = now + 15e3 + Math.random() * 3e4;
    if (now < b.dozeFlipAt)
      return;
    b.dozing = !b.dozing;
    b.dozeFlipAt = now + (b.dozing ? 1e4 + Math.random() * 15e3 : 2e4 + Math.random() * 4e4);
    this.setPose(b);
  }
  goSleep() {
    this.sleepPhase = "going";
    const [first, second] = Math.random() < 0.5 ? this.bats : [this.bats[1], this.bats[0]];
    this.say(first, "*yawn*");
    this.goRest(first, "cave");
    this.later(() => {
      if (this.idle(second) && this.sleepPhase === "going")
        this.goRest(second, "cave");
    }, 1400);
  }
  /** Waking in the cave: eyes open and shake, a little wiggle, then out one after the other. */
  wakeUp(now) {
    this.sleepPhase = "none";
    this.sleepAt = now + 16e4 + Math.random() * 12e4;
    this.nextAct = now + 18e3;
    const sleepers = this.bats.filter((b) => b.mode === "rest" && b.perch === "cave");
    sleepers.forEach((b, i) => {
      this.later(() => {
        if (b.mode !== "rest" || b.perch !== "cave")
          return;
        b.waking = true;
        this.setPose(b);
        if (i === 0)
          this.say(b, "\u2026!?");
      }, i * 900);
      this.later(() => {
        if (!b.waking)
          return;
        b.waking = false;
        this.goRest(b, "edge", i === 0 ? () => this.say(b, "morning \u2600\uFE0F") : null);
      }, 2600 + i * 1300);
    });
  }
  /** Both fly a slow figure-eight together above the board, half a turn apart, then sit down again. */
  dance() {
    this.measure(true);
    const r = this.perchRect;
    const s = _XoBatComponent.SIZE;
    const cx = r ? r.left + Math.min(r.width * 0.4, 200) : window.innerWidth / 2;
    const cy = this.clampY((r ? r.top : window.innerHeight / 2) - 70 - s / 2);
    const start = performance.now();
    const dur = 9e3;
    this.bats.forEach((b, i) => {
      this.fly(b);
      b.path = (t) => {
        const k = (t - start) / dur;
        if (k >= 1)
          return null;
        const a = k * Math.PI * 2 + i * Math.PI;
        return { x: this.clampX(cx - s / 2 + Math.sin(a) * 80), y: this.clampY(cy + Math.sin(a * 2) * 20) };
      };
    });
    this.say(this.bats[1], "\u266A");
  }
  /** One flies a few calm loops, the other follows close behind; then both sit down side by side. */
  chase(lead) {
    const tail = this.bats[1 - lead.id];
    this.measure(true);
    this.fly(lead);
    lead.trail = [];
    lead.waypoints = this.randomSpots(lead, 3);
    lead.slot = Math.random() < 0.5 ? 0 : 1;
    this.fly(tail);
    tail.slot = 1 - lead.slot;
    tail.path = (t) => {
      if (lead.mode !== "fly")
        return null;
      const old = lead.trail.find((p) => p.t >= t - 650) ?? lead.trail[0];
      return old ? { x: old.x - 18 * Math.sign(lead.x - old.x || 1), y: old.y + 10 } : { x: lead.x, y: lead.y };
    };
    this.later(() => this.say(tail, "wait! \u{1F604}"), 700);
  }
  randomSpots(b, n) {
    const s = _XoBatComponent.SIZE;
    const w = window.innerWidth;
    const h = window.innerHeight;
    return Array.from({ length: n }, () => this.avoid(this.clampX(b.x + (Math.random() - 0.5) * Math.min(420, w * 0.7)), this.clampY(Math.min(h * 0.5 - s * 0.5, b.y + (Math.random() - 0.7) * 200))));
  }
  // ── what the scenes (xo-bat-moves.ts) can ask for ──
  stage = {
    go: (b, t, style = "glide", then) => this.flyTo(b, t, style, then ?? null),
    say: (b, text) => {
      if (this.free(b))
        this.say(b, text);
    },
    trick: (b, kind) => {
      if (this.free(b))
        this.trick(b, kind);
    },
    stretch: (b, ms) => {
      if (!this.idle(b) || b.perch === "cave")
        return;
      b.stretchUntil = performance.now() + ms;
      this.setPose(b);
      this.later(() => {
        b.stretchUntil = 0;
        this.setPose(b);
      }, ms);
    },
    later: (fn, ms) => this.later(fn, ms),
    seats: (kind) => {
      this.measure(true);
      return this.seatEls.flatMap((e, i) => e.kind === kind ? [i] : []);
    },
    slotOf: (b) => b.perch === "edge" ? b.slot : -1,
    pos: (b) => ({ x: b.x, y: b.y }),
    sky: (fx, fy) => this.avoid(this.clampX(window.innerWidth * fx - _XoBatComponent.SIZE / 2), this.clampY(window.innerHeight * fy)),
    isBoy: (b) => b.kind === "boy",
    idle: (b) => this.idle(b),
    dance: () => this.dance(),
    chase: (lead) => this.chase(lead),
    napTogether: () => {
      if (this.bats.every((b) => this.idle(b)))
        this.goSleep();
    }
  };
  /** Not held by the user (following or dragged) and not asleep: free for a scene. */
  free(b) {
    return b.mode !== "follow" && !b.drag && !this.day() && this.sleepPhase === "none";
  }
  /** A styled flight to a target; `then` runs on arrival (after landing, or after hovering in the air). */
  flyTo(b, t, style, then) {
    if (!this.free(b) || this.reduced)
      return;
    this.measure(true);
    this.fly(b);
    const start = { x: b.x, y: b.y };
    let end;
    if ("air" in t) {
      end = this.avoid(this.clampX(t.air.x), this.clampY(t.air.y));
    } else {
      if ("edge" in t) {
        b.perch = "edge";
        b.slot = Math.max(0, Math.min(3, t.edge));
      } else if ("seat" in t) {
        b.perch = this.seatEls[t.seat] ? "seat" : "edge";
        b.seatI = t.seat;
        b.seatFrac = t.frac;
      } else
        b.perch = "cave";
      b.drop = null;
      end = this.perchSpot(b);
    }
    const dist = Math.hypot(end.x - start.x, end.y - start.y);
    const fancy = style === "loop" || style === "spiral" || style === "flutter";
    const dur = clamp(dist / 95 * 1e3, 1500, 6e3) * (fancy ? 1.3 : 1);
    const t0 = performance.now();
    const shape = shapeOf(style, start, end, dist);
    b.path = (now) => {
      const k = (now - t0) / dur;
      return k >= 1 ? null : shape(k);
    };
    const perch = b.perch;
    b.after = "air" in t ? () => {
      const h0 = performance.now();
      this.fly(b);
      b.path = (now) => now - h0 >= t.ms ? null : { x: end.x + Math.sin((now - h0) / 260) * 3, y: end.y + Math.sin((now - h0) / 380) * 4 };
      b.after = then ?? (() => this.goRest(b, "edge"));
    } : () => this.goRest(b, perch, then);
  }
  // ── perches ──
  settleAll() {
    if (!this.ready)
      return;
    if (this.day()) {
      this.measure();
      return;
    }
    for (const b of this.bats)
      if (b.mode === "rest" && !b.drag)
        this.settle(b);
  }
  /** Puts a resting bat exactly on its perch (the perch moves with the board). */
  settle(b, force = false) {
    this.measure(force);
    if (b.perch === "drop" && b.drop && this.overZone(b.drop.x, b.drop.y)) {
      b.perch = "edge";
      b.drop = null;
    }
    if (b.perch === "seat" && !this.seatEls[b.seatI])
      b.perch = "edge";
    const p = this.perchSpot(b);
    if (Math.abs(p.x - b.x) > 0.5 || Math.abs(p.y - b.y) > 0.5) {
      b.x = b.tx = p.x;
      b.y = b.ty = p.y;
      this.place(b, 0);
    }
    this.setPose(b);
  }
  setPose(b) {
    let pose = "fly";
    if (b.mode === "rest" && !b.drag) {
      const hanging = b.perch === "seat" && this.seatEls[b.seatI]?.kind === "hang";
      if (b.perch === "cave" && this.perchRect)
        pose = b.waking ? "wake" : "hang";
      else if (hanging)
        pose = b.dozing ? "hang" : "hangup";
      else if (b.stretchUntil > performance.now())
        pose = "stretch";
      else
        pose = b.dozing ? "doze" : "sit";
    }
    const cave = !!this.perchRect;
    if (pose !== b.pose())
      this.zone.run(() => b.pose.set(pose));
    this.showCave(cave);
    if (b.mode !== "rest")
      this.wakeLoop();
  }
  // ── geometry ──
  measure(force = false) {
    const now = performance.now();
    if (!force && now - this.zonesAt < 250)
      return;
    this.zonesAt = now;
    const m = _XoBatComponent.MARGIN;
    this.zones = Array.from(document.querySelectorAll(`[${NO_FLY_ATTR}]`), (el) => el.getBoundingClientRect()).filter((r2) => r2.width > 0 && r2.height > 0).map((r2) => new DOMRect(r2.left - m, r2.top - m, r2.width + 2 * m, r2.height + 2 * m));
    this.seatEls = Array.from(document.querySelectorAll("[data-xo-seat]"), (el) => ({
      r: el.getBoundingClientRect(),
      kind: el.getAttribute("data-xo-seat") === "hang" ? "hang" : "sit"
    })).filter((e) => e.r.width > 40 && e.r.height > 0 && (e.kind === "sit" ? e.r.top - _XoBatComponent.FEET + 2 >= 4 : e.r.bottom - 26 + _XoBatComponent.SIZE <= window.innerHeight - 4));
    const perchEl = document.querySelector(`[${PERCH_ATTR}]`);
    const r = perchEl?.getBoundingClientRect();
    this.perchRect = r && r.width > 0 ? r : null;
    this.placeCave();
  }
  placeCave() {
    const el = this.caveEl().nativeElement;
    const r = this.perchRect;
    this.showCave(!!r);
    if (!r)
      return;
    el.style.transform = `translate3d(${(r.right - _XoBatComponent.CAVE_W - 6).toFixed(1)}px, ${(r.top - _XoBatComponent.CAVE_H + 4).toFixed(1)}px, 0)`;
  }
  /** Where a bat sits for its current perch (top-left of its 72px box). */
  perchSpot(b) {
    const s = _XoBatComponent.SIZE;
    const r = this.perchRect;
    if (b.perch === "drop" && b.drop)
      return { x: this.clampX(b.drop.x), y: this.clampY(b.drop.y) };
    const seat = b.perch === "seat" ? this.seatEls[b.seatI] : void 0;
    if (seat) {
      const sx = this.clampX(clamp(seat.r.left + seat.r.width * b.seatFrac, seat.r.left + 20, seat.r.right - 20) - s / 2);
      const spot = { x: sx, y: seat.kind === "hang" ? seat.r.bottom - 26 : seat.r.top - _XoBatComponent.FEET + 2 };
      if (!this.overZone(spot.x, spot.y))
        return spot;
    }
    if (!r)
      return { x: this.clampX(window.innerWidth - s - 16 - b.id * 54), y: this.clampY(8) };
    if (b.perch === "cave") {
      const cx = r.right - _XoBatComponent.CAVE_W / 2 - 6 + (b.id === 0 ? -17 : 17);
      return { x: cx - s / 2, y: r.top - _XoBatComponent.CAVE_H + 4 - 2 };
    }
    const minX = r.left + 30;
    const maxX = Math.max(minX + _XoBatComponent.SLOT_W, r.right - _XoBatComponent.CAVE_W - 10 - s / 2);
    const seats = Math.max(2, Math.floor((maxX - minX) / _XoBatComponent.SLOT_W) + 1);
    const step = Math.min(_XoBatComponent.SLOT_W, (maxX - minX) / (seats - 1));
    const seatX = minX + Math.min(b.slot, seats - 1) * step;
    return { x: this.clampX(seatX - s / 2), y: r.top - _XoBatComponent.FEET + 2 };
  }
  clampX(v) {
    return clamp(v, 4, Math.max(4, window.innerWidth - _XoBatComponent.SIZE - 4));
  }
  clampY(v) {
    return clamp(v, 4, Math.max(4, window.innerHeight - _XoBatComponent.SIZE - 4));
  }
  aim(b, px, py) {
    const s = _XoBatComponent.SIZE;
    const side = px + 56 + s > window.innerWidth ? -1 : px - 56 - s < 0 ? 1 : b.side;
    b.tx = this.clampX(px + side * 56 - s / 2);
    b.ty = this.clampY(py - 64 - s / 2);
    b.lastPointer = performance.now();
  }
  overZone(x, y) {
    const s = _XoBatComponent.SIZE;
    const bx = x + s / 2 - 20, by = y + s / 2 - 22;
    return this.zones.some((r) => bx < r.right && bx + 40 > r.left && by < r.bottom && by + 40 > r.top);
  }
  /** Moves a box at (x, y) out of every no-fly zone, to the nearest side that keeps it on screen. */
  avoid(x, y) {
    const s = _XoBatComponent.SIZE;
    for (let pass = 0; pass < 3; pass++) {
      const z = this.zones.find((r) => x < r.right && x + s > r.left && y < r.bottom && y + s > r.top);
      if (!z)
        break;
      const options = [{ x: z.left - s, y }, { x: z.right, y }, { x, y: z.top - s }, { x, y: z.bottom }].map((o) => __spreadProps(__spreadValues({}, o), {
        cost: Math.hypot(o.x - x, o.y - y) + (o.x < 0 || o.y < 0 || o.x + s > window.innerWidth || o.y + s > window.innerHeight ? 1e6 : 0)
      })).sort((a, b) => a.cost - b.cost);
      x = options[0].x;
      y = options[0].y;
    }
    return { x, y };
  }
  onBat(t) {
    return t instanceof Node && this.posEls().some((p) => p.nativeElement.contains(t));
  }
  isControl(t) {
    return t instanceof Element && !!t.closest(`button, a, input, textarea, select, label, [${NO_FLY_ATTR}], .xo-pop, .dock, app-xo-chat, .radio`);
  }
  /** Writes the cave's visibility only when it changes (a style write every guard tick costs a style pass). */
  showCave(on) {
    if (this.caveShown === on)
      return;
    this.caveShown = on;
    this.caveEl().nativeElement.style.visibility = on ? "visible" : "hidden";
  }
  // ── animation ──
  // Every frame while a bat flies, lands or follows; a 4 Hz timer while both rest (the director only needs seconds,
  // and resting bats are moved by CSS alone). Any move out of rest calls wakeLoop() through setPose().
  start() {
    if (this.running || this.reduced || this.day())
      return;
    this.running = true;
    this.prevFrame = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }
  prevFrame = 0;
  frame = (now) => {
    this.raf = 0;
    if (!this.running)
      return;
    const dt = Math.max(0, Math.min(48, now - this.prevFrame));
    this.prevFrame = now;
    this.direct(now);
    this.blinks(now);
    for (const b of this.bats)
      if (!b.drag)
        this.tick(b, now, dt);
    if (this.raf || this.slow)
      return;
    if (this.bats.every((b) => b.mode === "rest"))
      this.slow = setTimeout(this.restSoon, _XoBatComponent.REST_TICK_MS);
    else
      this.raf = requestAnimationFrame(this.frame);
  };
  /** The slow timer hands over to a frame, so the director's layout reads land where the browser lays out anyway. */
  restSoon = () => {
    this.slow = null;
    if (!this.running || this.raf)
      return;
    this.raf = requestAnimationFrame(this.restTick);
  };
  restTick = (now) => {
    this.raf = 0;
    if (!this.running)
      return;
    this.direct(now);
    this.blinks(now);
    if (this.raf || this.slow)
      return;
    if (this.bats.every((b) => b.mode === "rest"))
      this.slow = setTimeout(this.restSoon, _XoBatComponent.REST_TICK_MS);
    else {
      this.prevFrame = now;
      this.raf = requestAnimationFrame(this.frame);
    }
  };
  /** Back to every frame now (a bat left its perch). */
  wakeLoop() {
    if (!this.running || this.raf)
      return;
    if (this.slow) {
      clearTimeout(this.slow);
      this.slow = null;
    }
    this.prevFrame = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }
  /** True once the bat has not got 1 px closer to goal g for 1.5 s. A new goal (moved over 20 px) starts afresh. */
  stalled(b, g, now) {
    const d = Math.hypot(g.x - b.x, g.y - b.y);
    if (!b.goal || Math.hypot(g.x - b.goal.x, g.y - b.goal.y) > 20) {
      b.goal = { x: g.x, y: g.y };
      b.best = d;
      b.bestAt = now;
      return false;
    }
    if (d < b.best - 1) {
      b.best = d;
      b.bestAt = now;
    }
    return now - b.bestAt > 1500;
  }
  /** Open eyes blink every 5.5 s: a short one-off animation, not an endless one (that re-laid out the bat every frame). */
  blinks(now) {
    for (const b of this.bats) {
      if (now < b.blinkAt)
        continue;
      b.blinkAt += Math.ceil((now - b.blinkAt + 1) / _XoBatComponent.BLINK_MS) * _XoBatComponent.BLINK_MS;
      const pose = b.pose();
      if (pose !== "fly" && pose !== "sit" && pose !== "hangup")
        continue;
      const svg = this.posEls()[b.id]?.nativeElement.querySelector("svg.bat");
      if (!svg)
        continue;
      svg.classList.add("blink");
      const t = setTimeout(() => {
        this.timers = this.timers.filter((x) => x !== t);
        svg.classList.remove("blink");
      }, 420);
      this.timers.push(t);
    }
  }
  tick(b, now, dt) {
    if (b.mode === "rest")
      return;
    this.measure();
    let tx = b.tx;
    let ty = b.ty;
    let free = false;
    let pull = 0.95;
    if (b.mode === "follow") {
      if (now - b.lastPointer > 14e3) {
        this.zone.run(() => {
          this.say(b, "\u{1F4A4}");
          this.goRest(b, "edge");
        });
        return;
      }
      const t = now / 1e3;
      tx += Math.sin(t * 1.3 + b.id) * 6 * b.side;
      ty += Math.sin(t * 2.1 + b.id) * 4;
      pull = 0.94;
    } else if (b.mode === "fly") {
      if (b.path) {
        const p = b.path(now);
        if (!p) {
          const next = b.after;
          b.after = null;
          b.path = null;
          this.zone.run(() => next ? next() : this.goRest(b, "edge"));
          return;
        }
        tx = p.x;
        ty = p.y;
        pull = 0.9;
      } else {
        const wp = b.waypoints[0];
        if (!wp) {
          this.zone.run(() => this.goRest(b, "edge", b.onLand));
          return;
        }
        tx = wp.x;
        ty = wp.y;
        if (Math.hypot(wp.x - b.x, wp.y - b.y) < 14 || this.stalled(b, wp, now))
          b.waypoints.shift();
      }
      b.trail.push({ t: now, x: b.x, y: b.y });
      while (b.trail.length > 90)
        b.trail.shift();
    } else if (b.mode === "land") {
      const p = this.perchSpot(b);
      tx = p.x;
      ty = p.y;
      const dist = Math.hypot(p.x - b.x, p.y - b.y);
      const r = this.perchRect;
      const alongEdge = b.perch === "edge" && !!r && b.y + _XoBatComponent.FEET <= r.top + 8;
      free = dist < 110 || alongEdge || this.stalled(b, p, now);
      if (dist < 1.5) {
        b.mode = "rest";
        b.x = p.x;
        b.y = p.y;
        this.place(b, 0);
        const cb = b.onLand;
        b.onLand = null;
        b.dozeFlipAt = now + 15e3 + Math.random() * 3e4;
        this.zone.run(() => {
          this.setPose(b);
          cb?.();
        });
        return;
      }
    }
    const o = this.bats[1 - b.id];
    if (o.mode !== "rest") {
      const d = Math.hypot(tx - o.x, ty - o.y);
      if (d < 46) {
        const k2 = (46 - d) / (d || 1);
        tx += (tx - o.x) * k2 * 0.5;
        ty += (ty - o.y) * k2 * 0.5;
      }
    }
    if (!free)
      ({ x: tx, y: ty } = this.avoid(tx, ty));
    const k = 1 - Math.pow(pull, dt / 16.7);
    let nx = b.x + (tx - b.x) * k;
    let ny = b.y + (ty - b.y) * k;
    if (!free)
      ({ x: nx, y: ny } = this.avoid(nx, ny));
    if (b.mode === "land" && Math.hypot(tx - nx, ty - ny) < 3) {
      nx += (tx - nx) * 0.5;
      ny += (ty - ny) * 0.5;
    }
    if (Math.abs(nx - b.x) > 0.02 || Math.abs(ny - b.y) > 0.02) {
      const lean = nx - b.x;
      b.x = nx;
      b.y = ny;
      this.place(b, lean);
    }
  }
  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (this.slow) {
      clearTimeout(this.slow);
      this.slow = null;
    }
  }
  place(b, vx) {
    const pos = this.posEls()[b.id]?.nativeElement;
    const tilt = this.tiltEls()[b.id]?.nativeElement;
    if (!pos || !tilt)
      return;
    pos.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0)`;
    if (pos.style.visibility !== "visible")
      pos.style.visibility = "visible";
    const lean = `rotate(${clamp(vx * 2.2, -16, 16).toFixed(1)}deg)`;
    if (this.leans.get(tilt) !== lean) {
      this.leans.set(tilt, lean);
      tilt.style.transform = lean;
    }
  }
  // ── little shows ──
  trick(b, kind) {
    const el = this.trickEls()[b.id]?.nativeElement;
    if (!el)
      return;
    el.classList.remove("loop", "spin");
    void el.offsetWidth;
    el.classList.add(kind);
    this.later(() => el.classList.remove("loop", "spin"), 1400);
  }
  say(b, text) {
    const id = ++this.bubbleN;
    this.zone.run(() => b.bubble.set({ id, text }));
    this.later(() => {
      if (b.bubble()?.id === id)
        this.zone.run(() => b.bubble.set(null));
    }, 1700);
  }
  later(fn, ms) {
    const t = setTimeout(() => {
      this.timers = this.timers.filter((x) => x !== t);
      this.zone.run(fn);
    }, ms);
    this.timers.push(t);
  }
  makeBat(id, kind) {
    return {
      id,
      kind,
      pose: signal("hang"),
      bubble: signal(null),
      dragging: signal(false),
      mode: "rest",
      perch: "cave",
      slot: id,
      drop: null,
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      side: id === 0 ? 1 : -1,
      lastPointer: 0,
      path: null,
      waypoints: [],
      trail: [],
      dozing: false,
      dozeFlipAt: 0,
      waking: false,
      onLand: null,
      drag: null,
      seatI: 0,
      seatFrac: 0.5,
      after: null,
      stretchUntil: 0,
      goal: null,
      best: Infinity,
      bestAt: 0,
      blinkAt: (id === 0 ? 3300 : 1100) + (typeof performance === "undefined" ? 0 : performance.now())
      // girl 2.2 s apart
    };
  }
  static \u0275fac = function XoBatComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _XoBatComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _XoBatComponent, selectors: [["app-xo-bat"]], viewQuery: function XoBatComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.posEls, _c0, 5)(ctx.tiltEls, _c1, 5)(ctx.trickEls, _c2, 5)(ctx.caveEl, _c3, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(4);
    }
  }, inputs: { day: [1, "day"] }, decls: 13, vars: 1, consts: [["cave", ""], ["pos", ""], ["tilt", ""], ["trick", ""], ["aria-hidden", "true", 1, "cave"], ["viewBox", "0 0 100 62"], ["d", "M2 62 C2 34 18 8 50 6 C82 8 98 34 98 62 Z", 1, "rock"], ["d", "M14 36 C20 22 30 14 42 12", 1, "rock-hi"], ["d", "M18 62 C18 40 30 24 50 23 C70 24 82 40 82 62 Z", 1, "hole"], ["cx", "32", "cy", "10", "rx", "12", "ry", "3.6", 1, "moss"], ["cx", "66", "cy", "9", "rx", "9", "ry", "3", 1, "moss"], ["d", "M50 23 l0 4", 1, "drip"], ["cx", "9", "cy", "58", "r", "3.4", 1, "pebble"], ["cx", "91", "cy", "59", "r", "2.8", 1, "pebble"], ["cx", "16", "cy", "60", "r", "2", 1, "pebble"], ["aria-hidden", "true", 3, "class", "dragging"], ["aria-hidden", "true"], [1, "bat-tilt"], [1, "bat-trick"], ["viewBox", "0 0 120 84", 1, "bat"], ["d", "M50 38 C38 22 22 18 6 24 C12 30 12 36 8 42 C16 40 20 44 20 50 C27 45 32 47 34 53 C39 47 45 46 50 48 Z", 1, "wing", "wl"], ["d", "M70 38 C82 22 98 18 114 24 C108 30 108 36 112 42 C104 40 100 44 100 50 C93 45 88 47 86 53 C81 47 75 46 70 48 Z", 1, "wing", "wr"], ["d", "M47 26 L44 10 L55 22 Z", 1, "ear"], ["d", "M73 26 L76 10 L65 22 Z", 1, "ear"], ["d", "M47.5 23 L46 14 L52 21 Z", 1, "ear-in"], ["d", "M72.5 23 L74 14 L68 21 Z", 1, "ear-in"], ["cx", "60", "cy", "42", "rx", "17", "ry", "19", 1, "body"], ["cx", "60", "cy", "49", "rx", "9", "ry", "9", 1, "belly"], [1, "open-eyes"], ["cx", "53", "cy", "37", "r", "6", 1, "eye"], ["cx", "67", "cy", "37", "r", "6", 1, "eye"], [1, "pupils"], ["cx", "54", "cy", "38", "r", "3.4", 1, "pupil"], ["cx", "68", "cy", "38", "r", "3.4", 1, "pupil"], ["cx", "55.3", "cy", "36.4", "r", "1.3", 1, "glint"], ["cx", "69.3", "cy", "36.4", "r", "1.3", 1, "glint"], [1, "lids"], ["x", "46", "y", "30", "width", "14", "height", "0", 1, "lid-fill"], ["x", "60", "y", "30", "width", "14", "height", "0", 1, "lid-fill"], ["d", "M47.5 33 l-3 -2.4 M48.6 31.4 l-2 -3 M72.5 33 l3 -2.4 M71.4 31.4 l2 -3", 1, "lash"], [1, "shut-eyes"], ["d", "M48.5 38 Q53 41.5 57.5 38", 1, "lid"], ["d", "M62.5 38 Q67 41.5 71.5 38", 1, "lid"], ["cx", "48", "cy", "45", "rx", "3.2", "ry", "2", 1, "blush"], ["cx", "72", "cy", "45", "rx", "3.2", "ry", "2", 1, "blush"], ["d", "M56 46 Q60 49.5 64 46", 1, "smile"], ["d", "M57 47.2 L58.2 50.5 L59.3 47.6 Z", 1, "fang"], ["d", "M60.7 47.6 L61.8 50.5 L63 47.2 Z", 1, "fang"], [1, "tie"], [1, "bow"], ["d", "M54 60 l-2 4 M58 61 l0 4 M62 61 l0 4 M66 60 l2 4", 1, "foot"], [1, "zzz"], ["title", "Click me: follow / rest. Drag me anywhere. Double-click the background: I stay there.", 1, "hit", 3, "pointerdown"], ["d", "M54 55.5 L59 58 L54 60.5 Z"], ["d", "M66 55.5 L61 58 L66 60.5 Z"], ["cx", "60", "cy", "58", "r", "1.8"], ["d", "M72 15 L66 10 L66 20 Z"], ["d", "M72 15 L78 10 L78 20 Z"], ["cx", "72", "cy", "15", "r", "2"], [1, "say"], [1, "spark", 3, "--dx", "--dy", "animation-delay"], [1, "spark"]], template: function XoBatComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 4, 0);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(2, "svg", 5);
      \u0275\u0275domElement(3, "path", 6)(4, "path", 7)(5, "path", 8)(6, "ellipse", 9)(7, "ellipse", 10)(8, "path", 11)(9, "circle", 12)(10, "circle", 13)(11, "circle", 14);
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(12, XoBatComponent_Conditional_12_Template, 2, 0);
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275conditional(!ctx.day() ? 12 : -1);
    }
  }, styles: ['\n[_nghost-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 4;\n  pointer-events: none;\n  overflow: hidden;\n  --bat-body: color-mix(in srgb, var(--k3, #3a69b0) 35%, #5d5480);\n  --bat-wing: color-mix(in srgb, var(--k1, #4f7fc4) 30%, #4a4270);\n  --bat-belly: color-mix(in srgb, var(--k5, #b8cfea) 35%, #8c83ad);\n}\n.girl[_ngcontent-%COMP%] {\n  --bat-body: color-mix(in srgb, var(--k3, #3a69b0) 25%, #7a5a8c);\n  --bat-wing: color-mix(in srgb, var(--k1, #4f7fc4) 20%, #6a4a7e);\n  --bat-belly: #b89ac0;\n}\n.bat-pos[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 72px;\n  height: 72px;\n  visibility: hidden;\n  will-change: transform;\n  pointer-events: none;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.bat-pos[_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {\n  pointer-events: none;\n}\n.bat-pos[_ngcontent-%COMP%]   .hit[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 16px;\n  top: 12px;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  pointer-events: auto;\n  touch-action: none;\n  cursor: grab;\n}\n.bat-pos.dragging[_ngcontent-%COMP%]   .hit[_ngcontent-%COMP%] {\n  cursor: grabbing;\n}\n.bat-tilt[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n}\n.bat-trick[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  animation: _ngcontent-%COMP%_hover-bob 2.6s ease-in-out infinite;\n  transition: transform 0.6s cubic-bezier(0.34, 1.4, 0.5, 1);\n}\n.bat[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n  filter: drop-shadow(0 6px 8px rgba(5, 8, 30, 0.35));\n  transition: transform 0.4s;\n}\n.bat-pos.dragging[_ngcontent-%COMP%]   .bat[_ngcontent-%COMP%] {\n  transform: scale(1.1);\n  filter: drop-shadow(0 12px 14px rgba(5, 8, 30, 0.45));\n}\n.wing[_ngcontent-%COMP%] {\n  fill: var(--bat-wing);\n  stroke: rgba(20, 16, 40, 0.35);\n  stroke-width: 1.2;\n  stroke-linejoin: round;\n  transition: transform 0.5s;\n}\n.wl[_ngcontent-%COMP%] {\n  transform-origin: 50px 40px;\n  animation: _ngcontent-%COMP%_flap-l 0.9s ease-in-out infinite;\n}\n.wr[_ngcontent-%COMP%] {\n  transform-origin: 70px 40px;\n  animation: _ngcontent-%COMP%_flap-r 0.9s ease-in-out infinite;\n}\n.ear[_ngcontent-%COMP%], \n.body[_ngcontent-%COMP%] {\n  fill: var(--bat-body);\n}\n.ear-in[_ngcontent-%COMP%] {\n  fill: #d9a7b8;\n  opacity: 0.7;\n}\n.belly[_ngcontent-%COMP%] {\n  fill: var(--bat-belly);\n  opacity: 0.85;\n}\n.eye[_ngcontent-%COMP%] {\n  fill: #f1ede2;\n}\n.pupil[_ngcontent-%COMP%] {\n  fill: #2a2440;\n}\n.glint[_ngcontent-%COMP%] {\n  fill: #f1ede2;\n}\n.lid[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: #2a2440;\n  stroke-width: 1.6;\n  stroke-linecap: round;\n}\n.shut-eyes[_ngcontent-%COMP%] {\n  display: none;\n}\n.blush[_ngcontent-%COMP%] {\n  fill: #e79ab0;\n  opacity: 0.55;\n}\n.smile[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: #2a2440;\n  stroke-width: 1.4;\n  stroke-linecap: round;\n}\n.fang[_ngcontent-%COMP%] {\n  fill: #f1ede2;\n}\n.tie[_ngcontent-%COMP%]   path[_ngcontent-%COMP%], \n.tie[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%] {\n  fill: #f2d27a;\n  stroke: rgba(20, 16, 40, 0.35);\n  stroke-width: 0.6;\n}\n.bow[_ngcontent-%COMP%]   path[_ngcontent-%COMP%], \n.bow[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%] {\n  fill: #ff8fb1;\n  stroke: rgba(20, 16, 40, 0.3);\n  stroke-width: 0.6;\n}\n.lash[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: #2a2440;\n  stroke-width: 1.2;\n  stroke-linecap: round;\n}\n.lid-fill[_ngcontent-%COMP%] {\n  fill: var(--bat-body);\n}\n.bat.blink[_ngcontent-%COMP%]   .lid-fill[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_blink 0.385s;\n}\n@keyframes _ngcontent-%COMP%_blink {\n  0%, 100% {\n    height: 0;\n  }\n  35.7% {\n    height: 14px;\n  }\n}\n.foot[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: var(--bat-body);\n  stroke-width: 2.2;\n  stroke-linecap: round;\n  opacity: 0;\n}\n@keyframes _ngcontent-%COMP%_flap-l {\n  0%, 100% {\n    transform: rotate(0deg) scaleY(1);\n  }\n  50% {\n    transform: rotate(-16deg) scaleY(0.72);\n  }\n}\n@keyframes _ngcontent-%COMP%_flap-r {\n  0%, 100% {\n    transform: rotate(0deg) scaleY(1);\n  }\n  50% {\n    transform: rotate(16deg) scaleY(0.72);\n  }\n}\n@keyframes _ngcontent-%COMP%_hover-bob {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-5px);\n  }\n}\n:is(.pose-sit[_ngcontent-%COMP%], .pose-doze[_ngcontent-%COMP%], .pose-hang[_ngcontent-%COMP%], .pose-hangup[_ngcontent-%COMP%], .pose-wake[_ngcontent-%COMP%])   .wl[_ngcontent-%COMP%] {\n  animation: none;\n  transform: translateX(14px) scaleX(0.38) rotate(8deg);\n}\n:is(.pose-sit[_ngcontent-%COMP%], .pose-doze[_ngcontent-%COMP%], .pose-hang[_ngcontent-%COMP%], .pose-hangup[_ngcontent-%COMP%], .pose-wake[_ngcontent-%COMP%])   .wr[_ngcontent-%COMP%] {\n  animation: none;\n  transform: translateX(-14px) scaleX(0.38) rotate(-8deg);\n}\n:is(.pose-doze[_ngcontent-%COMP%], .pose-hang[_ngcontent-%COMP%])   .open-eyes[_ngcontent-%COMP%] {\n  display: none;\n}\n:is(.pose-doze[_ngcontent-%COMP%], .pose-hang[_ngcontent-%COMP%])   .shut-eyes[_ngcontent-%COMP%] {\n  display: inline;\n}\n:is(.pose-sit[_ngcontent-%COMP%], .pose-doze[_ngcontent-%COMP%], .pose-hang[_ngcontent-%COMP%], .pose-hangup[_ngcontent-%COMP%], .pose-wake[_ngcontent-%COMP%])   .foot[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n:is(.pose-sit[_ngcontent-%COMP%], .pose-doze[_ngcontent-%COMP%])   .bat-trick[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_breathe 3.8s ease-in-out infinite;\n}\n.pose-sit[_ngcontent-%COMP%]   .pupils[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_look 9s steps(4) infinite;\n}\n.girl.pose-sit[_ngcontent-%COMP%]   .pupils[_ngcontent-%COMP%] {\n  animation-delay: -4s;\n}\n@keyframes _ngcontent-%COMP%_look {\n  0%, 30% {\n    transform: none;\n  }\n  32.0% {\n    transform: translateX(0.21px);\n  }\n  34.0% {\n    transform: translateX(0.80px);\n  }\n  36.0% {\n    transform: translateX(1.39px);\n  }\n  38%, 55% {\n    transform: translateX(1.6px);\n  }\n  56.8% {\n    transform: translateX(1.21px);\n  }\n  58.5% {\n    transform: translateX(0.10px);\n  }\n  60.2% {\n    transform: translateX(-1.01px);\n  }\n  62%, 80% {\n    transform: translateX(-1.4px);\n  }\n  85.0% {\n    transform: translateX(-1.22px);\n  }\n  90.0% {\n    transform: translateX(-0.70px);\n  }\n  95.0% {\n    transform: translateX(-0.18px);\n  }\n  100% {\n    transform: none;\n  }\n}\n.pose-stretch[_ngcontent-%COMP%]   .wl[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_stretch-l 2.4s ease-in-out both;\n}\n.pose-stretch[_ngcontent-%COMP%]   .wr[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_stretch-r 2.4s ease-in-out both;\n}\n.pose-stretch[_ngcontent-%COMP%]   .open-eyes[_ngcontent-%COMP%] {\n  display: none;\n}\n.pose-stretch[_ngcontent-%COMP%]   .shut-eyes[_ngcontent-%COMP%] {\n  display: inline;\n}\n.pose-stretch[_ngcontent-%COMP%]   .foot[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n@keyframes _ngcontent-%COMP%_stretch-l {\n  0%, 100% {\n    transform: translateX(14px) scaleX(0.38) rotate(8deg);\n  }\n  40%, 70% {\n    transform: rotate(-24deg) scale(1.08);\n  }\n}\n@keyframes _ngcontent-%COMP%_stretch-r {\n  0%, 100% {\n    transform: translateX(-14px) scaleX(0.38) rotate(-8deg);\n  }\n  40%, 70% {\n    transform: rotate(24deg) scale(1.08);\n  }\n}\n:is(.pose-hang[_ngcontent-%COMP%], .pose-hangup[_ngcontent-%COMP%], .pose-wake[_ngcontent-%COMP%])   .bat-trick[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_sway 4.6s ease-in-out infinite;\n  transform: rotate(180deg) scale(0.72);\n}\n.pose-wake[_ngcontent-%COMP%]   .pupils[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_eyeshake 0.16s linear 8;\n}\n.pose-wake[_ngcontent-%COMP%]   .lid-fill[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_flutter 0.7s ease-in-out 3;\n}\n.pose-wake[_ngcontent-%COMP%]   .bat-trick[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_wiggle 0.5s ease-in-out 4;\n}\n@keyframes _ngcontent-%COMP%_eyeshake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  25% {\n    transform: translateX(-1.6px);\n  }\n  75% {\n    transform: translateX(1.6px);\n  }\n}\n@keyframes _ngcontent-%COMP%_flutter {\n  0%, 100% {\n    height: 0;\n  }\n  40% {\n    height: 9px;\n  }\n  60% {\n    height: 4px;\n  }\n}\n@keyframes _ngcontent-%COMP%_wiggle {\n  0%, 100% {\n    transform: rotate(180deg) scale(0.72);\n  }\n  30% {\n    transform: rotate(172deg) scale(0.74);\n  }\n  70% {\n    transform: rotate(188deg) scale(0.74);\n  }\n}\n@keyframes _ngcontent-%COMP%_breathe {\n  0%, 100% {\n    transform: scale(1, 1);\n  }\n  50% {\n    transform: scale(1.03, 0.97) translateY(1px);\n  }\n}\n@keyframes _ngcontent-%COMP%_sway {\n  0%, 100% {\n    transform: rotate(176deg) scale(0.72);\n  }\n  50% {\n    transform: rotate(184deg) scale(0.72);\n  }\n}\n.zzz[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 46px;\n  top: 2px;\n  display: none;\n  font:\n    800 11px ui-rounded,\n    "Nunito",\n    system-ui,\n    sans-serif;\n  color: #cfd6f3;\n}\n.pose-doze[_ngcontent-%COMP%]   .zzz[_ngcontent-%COMP%], \n.pose-hang[_ngcontent-%COMP%]   .zzz[_ngcontent-%COMP%] {\n  display: block;\n}\n.pose-hang[_ngcontent-%COMP%]   .zzz[_ngcontent-%COMP%] {\n  left: 52px;\n  top: 26px;\n}\n.zzz[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  position: absolute;\n  opacity: 0;\n  animation: _ngcontent-%COMP%_zz 3.6s ease-in-out infinite;\n}\n.zzz[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 1.2s;\n  font-size: 13px;\n}\n.zzz[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 2.4s;\n  font-size: 15px;\n}\n@keyframes _ngcontent-%COMP%_zz {\n  0% {\n    opacity: 0;\n    transform: translate(0, 0);\n  }\n  30% {\n    opacity: 0.9;\n  }\n  100% {\n    opacity: 0;\n    transform: translate(12px, -20px);\n  }\n}\n.bat-trick.loop[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_loop 1.3s cubic-bezier(0.45, 0, 0.25, 1);\n}\n.bat-trick.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1.1s cubic-bezier(0.34, 1.4, 0.5, 1);\n}\n.bat-trick.loop[_ngcontent-%COMP%]   .wl[_ngcontent-%COMP%], \n.bat-trick.spin[_ngcontent-%COMP%]   .wl[_ngcontent-%COMP%], \n.bat-trick.loop[_ngcontent-%COMP%]   .wr[_ngcontent-%COMP%], \n.bat-trick.spin[_ngcontent-%COMP%]   .wr[_ngcontent-%COMP%] {\n  animation-duration: 0.35s;\n}\n@keyframes _ngcontent-%COMP%_loop {\n  0% {\n    transform: rotate(0deg) translateY(0);\n  }\n  25% {\n    transform: rotate(-90deg) translateY(-26px);\n  }\n  50% {\n    transform: rotate(-180deg) translateY(-34px);\n  }\n  75% {\n    transform: rotate(-270deg) translateY(-26px);\n  }\n  100% {\n    transform: rotate(-360deg) translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  0% {\n    transform: rotate(0deg) scale(1);\n  }\n  40% {\n    transform: rotate(200deg) scale(1.18);\n  }\n  100% {\n    transform: rotate(360deg) scale(1);\n  }\n}\n.say[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  top: -12px;\n  transform: translateX(-50%);\n  padding: 3px 9px;\n  white-space: nowrap;\n  border-radius: 12px 12px 12px 3px;\n  background: #2a2f5c;\n  color: #e6e9f2;\n  border: 1px solid rgba(150, 160, 225, 0.35);\n  font:\n    800 12px ui-rounded,\n    "Nunito",\n    system-ui,\n    sans-serif;\n  animation: _ngcontent-%COMP%_say 1.6s ease-out forwards;\n}\n@keyframes _ngcontent-%COMP%_say {\n  0% {\n    opacity: 0;\n    transform: translate(-50%, 6px) scale(0.6);\n  }\n  15% {\n    opacity: 1;\n    transform: translate(-50%, -6px) scale(1.05);\n  }\n  75% {\n    opacity: 1;\n    transform: translate(-50%, -10px) scale(1);\n  }\n  100% {\n    opacity: 0;\n    transform: translate(-50%, -18px) scale(0.95);\n  }\n}\n.spark[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  top: 45%;\n  width: 7px;\n  height: 7px;\n  margin: -3.5px;\n  background: var(--k6, #f2d27a);\n  border-radius: 1px;\n  rotate: 45deg;\n  opacity: 0;\n  animation: _ngcontent-%COMP%_spark 0.9s ease-out forwards;\n}\n@keyframes _ngcontent-%COMP%_spark {\n  0% {\n    opacity: 0;\n    transform: translate(0, 0) scale(0.4);\n  }\n  25% {\n    opacity: 1;\n  }\n  100% {\n    opacity: 0;\n    transform: translate(var(--dx), var(--dy)) scale(1);\n  }\n}\n.cave[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100px;\n  height: 62px;\n  visibility: hidden;\n  filter: drop-shadow(0 4px 6px rgba(5, 8, 30, 0.4));\n}\n.cave[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n.cave[_ngcontent-%COMP%]   .rock[_ngcontent-%COMP%] {\n  fill: color-mix(in srgb, var(--hill1, #1b2f66) 60%, #3b3656);\n  stroke: rgba(10, 12, 30, 0.35);\n  stroke-width: 1.2;\n}\n.cave[_ngcontent-%COMP%]   .rock-hi[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: rgba(230, 233, 242, 0.18);\n  stroke-width: 2.4;\n  stroke-linecap: round;\n}\n.cave[_ngcontent-%COMP%]   .hole[_ngcontent-%COMP%] {\n  fill: #0b0c1e;\n}\n.cave[_ngcontent-%COMP%]   .moss[_ngcontent-%COMP%] {\n  fill: color-mix(in srgb, var(--tree-line, #2c5a3e) 70%, #6fae7c);\n  opacity: 0.85;\n}\n.cave[_ngcontent-%COMP%]   .drip[_ngcontent-%COMP%] {\n  stroke: rgba(150, 190, 230, 0.5);\n  stroke-width: 1.6;\n  stroke-linecap: round;\n  animation: _ngcontent-%COMP%_drip 4s steps(4) infinite;\n}\n@keyframes _ngcontent-%COMP%_drip {\n  0% {\n    opacity: 0;\n    transform: none;\n  }\n  70% {\n    opacity: 0.00;\n    transform: none;\n  }\n  75% {\n    opacity: 0.32;\n    transform: translateY(0.6px);\n  }\n  80% {\n    opacity: 1.00;\n    transform: translateY(2.2px);\n  }\n  85% {\n    opacity: 0.91;\n    transform: translateY(4.4px);\n  }\n  90% {\n    opacity: 0.68;\n    transform: translateY(7.2px);\n  }\n  95% {\n    opacity: 0.38;\n    transform: translateY(10.4px);\n  }\n  100% {\n    opacity: 0.00;\n    transform: translateY(14.0px);\n  }\n}\n.cave[_ngcontent-%COMP%]   .pebble[_ngcontent-%COMP%] {\n  fill: color-mix(in srgb, var(--hill2, #132350) 50%, #4a4570);\n}\n@media (prefers-reduced-motion: reduce) {\n  .bat-trick[_ngcontent-%COMP%], \n   .wl[_ngcontent-%COMP%], \n   .wr[_ngcontent-%COMP%], \n   .zzz[_ngcontent-%COMP%]   b[_ngcontent-%COMP%], \n   .say[_ngcontent-%COMP%], \n   .spark[_ngcontent-%COMP%], \n   .lid-fill[_ngcontent-%COMP%], \n   .pupils[_ngcontent-%COMP%], \n   .drip[_ngcontent-%COMP%] {\n    animation: none !important;\n  }\n  .zzz[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n    opacity: 0.8;\n  }\n  .zzz[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]:nth-child(2) {\n    transform: translate(6px, -8px);\n  }\n  .zzz[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]:nth-child(3) {\n    transform: translate(12px, -16px);\n  }\n}'], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(XoBatComponent, [{
    type: Component,
    args: [{ selector: "app-xo-bat", changeDetection: ChangeDetectionStrategy.OnPush, template: `<!-- PLAY-TTT bats: their cave (on the board's top-right corner) and the two bats. Only each bat's small .hit circle
     takes the pointer. By day only the cave is there. -->
<div class="cave" #cave aria-hidden="true">
  <svg viewBox="0 0 100 62">
    <path class="rock" d="M2 62 C2 34 18 8 50 6 C82 8 98 34 98 62 Z" />
    <path class="rock-hi" d="M14 36 C20 22 30 14 42 12" />
    <path class="hole" d="M18 62 C18 40 30 24 50 23 C70 24 82 40 82 62 Z" />
    <ellipse class="moss" cx="32" cy="10" rx="12" ry="3.6" /><ellipse class="moss" cx="66" cy="9" rx="9" ry="3" />
    <path class="drip" d="M50 23 l0 4" />
    <circle class="pebble" cx="9" cy="58" r="3.4" /><circle class="pebble" cx="91" cy="59" r="2.8" /><circle class="pebble" cx="16" cy="60" r="2" />
  </svg>
</div>

@if (!day()) {
  @for (b of bats; track b.id) {
    <div #pos [class]="'bat-pos ' + b.kind + ' pose-' + b.pose()" [class.dragging]="b.dragging()" aria-hidden="true">
      <div class="bat-tilt" #tilt>
        <div class="bat-trick" #trick>
          <svg class="bat" viewBox="0 0 120 84">
            <path class="wing wl" d="M50 38 C38 22 22 18 6 24 C12 30 12 36 8 42 C16 40 20 44 20 50 C27 45 32 47 34 53 C39 47 45 46 50 48 Z" />
            <path class="wing wr" d="M70 38 C82 22 98 18 114 24 C108 30 108 36 112 42 C104 40 100 44 100 50 C93 45 88 47 86 53 C81 47 75 46 70 48 Z" />
            <path class="ear" d="M47 26 L44 10 L55 22 Z" /><path class="ear" d="M73 26 L76 10 L65 22 Z" />
            <path class="ear-in" d="M47.5 23 L46 14 L52 21 Z" /><path class="ear-in" d="M72.5 23 L74 14 L68 21 Z" />
            <ellipse class="body" cx="60" cy="42" rx="17" ry="19" />
            <ellipse class="belly" cx="60" cy="49" rx="9" ry="9" />
            <g class="open-eyes">
              <circle class="eye" cx="53" cy="37" r="6" /><circle class="eye" cx="67" cy="37" r="6" />
              <g class="pupils">
                <circle class="pupil" cx="54" cy="38" r="3.4" /><circle class="pupil" cx="68" cy="38" r="3.4" />
                <circle class="glint" cx="55.3" cy="36.4" r="1.3" /><circle class="glint" cx="69.3" cy="36.4" r="1.3" />
              </g>
              <g class="lids"><rect class="lid-fill" x="46" y="30" width="14" height="0" /><rect class="lid-fill" x="60" y="30" width="14" height="0" /></g>
              @if (b.kind === 'girl') {
                <path class="lash" d="M47.5 33 l-3 -2.4 M48.6 31.4 l-2 -3 M72.5 33 l3 -2.4 M71.4 31.4 l2 -3" />
              }
            </g>
            <g class="shut-eyes"><path class="lid" d="M48.5 38 Q53 41.5 57.5 38" /><path class="lid" d="M62.5 38 Q67 41.5 71.5 38" /></g>
            <ellipse class="blush" cx="48" cy="45" rx="3.2" ry="2" /><ellipse class="blush" cx="72" cy="45" rx="3.2" ry="2" />
            <path class="smile" d="M56 46 Q60 49.5 64 46" />
            <path class="fang" d="M57 47.2 L58.2 50.5 L59.3 47.6 Z" /><path class="fang" d="M60.7 47.6 L61.8 50.5 L63 47.2 Z" />
            @if (b.kind === 'boy') {
              <g class="tie"><path d="M54 55.5 L59 58 L54 60.5 Z" /><path d="M66 55.5 L61 58 L66 60.5 Z" /><circle cx="60" cy="58" r="1.8" /></g>
            } @else {
              <g class="bow"><path d="M72 15 L66 10 L66 20 Z" /><path d="M72 15 L78 10 L78 20 Z" /><circle cx="72" cy="15" r="2" /></g>
            }
            <path class="foot" d="M54 60 l-2 4 M58 61 l0 4 M62 61 l0 4 M66 60 l2 4" />
          </svg>
        </div>
      </div>
      <span class="zzz"><b>z</b><b>z</b><b>z</b></span>
      @if (b.bubble(); as bb) {
        <span class="say">{{ bb.text }}</span>
        @if (bb.text === 'eep!') {
          @for (s of sparkles; track $index) {
            <i class="spark" [style.--dx.px]="s.dx" [style.--dy.px]="s.dy" [style.animation-delay.ms]="s.delay"></i>
          }
        }
      }
      <span class="hit" (pointerdown)="onDown(b, $event)"
            title="Click me: follow / rest. Drag me anywhere. Double-click the background: I stay there."></span>
    </div>
  }
}
`, styles: ['/* src/app/game/xo-bat.component.css */\n:host {\n  position: fixed;\n  inset: 0;\n  z-index: 4;\n  pointer-events: none;\n  overflow: hidden;\n  --bat-body: color-mix(in srgb, var(--k3, #3a69b0) 35%, #5d5480);\n  --bat-wing: color-mix(in srgb, var(--k1, #4f7fc4) 30%, #4a4270);\n  --bat-belly: color-mix(in srgb, var(--k5, #b8cfea) 35%, #8c83ad);\n}\n.girl {\n  --bat-body: color-mix(in srgb, var(--k3, #3a69b0) 25%, #7a5a8c);\n  --bat-wing: color-mix(in srgb, var(--k1, #4f7fc4) 20%, #6a4a7e);\n  --bat-belly: #b89ac0;\n}\n.bat-pos {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 72px;\n  height: 72px;\n  visibility: hidden;\n  will-change: transform;\n  pointer-events: none;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.bat-pos * {\n  pointer-events: none;\n}\n.bat-pos .hit {\n  position: absolute;\n  left: 16px;\n  top: 12px;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  pointer-events: auto;\n  touch-action: none;\n  cursor: grab;\n}\n.bat-pos.dragging .hit {\n  cursor: grabbing;\n}\n.bat-tilt {\n  width: 100%;\n  height: 100%;\n}\n.bat-trick {\n  width: 100%;\n  height: 100%;\n  animation: hover-bob 2.6s ease-in-out infinite;\n  transition: transform 0.6s cubic-bezier(0.34, 1.4, 0.5, 1);\n}\n.bat {\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n  filter: drop-shadow(0 6px 8px rgba(5, 8, 30, 0.35));\n  transition: transform 0.4s;\n}\n.bat-pos.dragging .bat {\n  transform: scale(1.1);\n  filter: drop-shadow(0 12px 14px rgba(5, 8, 30, 0.45));\n}\n.wing {\n  fill: var(--bat-wing);\n  stroke: rgba(20, 16, 40, 0.35);\n  stroke-width: 1.2;\n  stroke-linejoin: round;\n  transition: transform 0.5s;\n}\n.wl {\n  transform-origin: 50px 40px;\n  animation: flap-l 0.9s ease-in-out infinite;\n}\n.wr {\n  transform-origin: 70px 40px;\n  animation: flap-r 0.9s ease-in-out infinite;\n}\n.ear,\n.body {\n  fill: var(--bat-body);\n}\n.ear-in {\n  fill: #d9a7b8;\n  opacity: 0.7;\n}\n.belly {\n  fill: var(--bat-belly);\n  opacity: 0.85;\n}\n.eye {\n  fill: #f1ede2;\n}\n.pupil {\n  fill: #2a2440;\n}\n.glint {\n  fill: #f1ede2;\n}\n.lid {\n  fill: none;\n  stroke: #2a2440;\n  stroke-width: 1.6;\n  stroke-linecap: round;\n}\n.shut-eyes {\n  display: none;\n}\n.blush {\n  fill: #e79ab0;\n  opacity: 0.55;\n}\n.smile {\n  fill: none;\n  stroke: #2a2440;\n  stroke-width: 1.4;\n  stroke-linecap: round;\n}\n.fang {\n  fill: #f1ede2;\n}\n.tie path,\n.tie circle {\n  fill: #f2d27a;\n  stroke: rgba(20, 16, 40, 0.35);\n  stroke-width: 0.6;\n}\n.bow path,\n.bow circle {\n  fill: #ff8fb1;\n  stroke: rgba(20, 16, 40, 0.3);\n  stroke-width: 0.6;\n}\n.lash {\n  fill: none;\n  stroke: #2a2440;\n  stroke-width: 1.2;\n  stroke-linecap: round;\n}\n.lid-fill {\n  fill: var(--bat-body);\n}\n.bat.blink .lid-fill {\n  animation: blink 0.385s;\n}\n@keyframes blink {\n  0%, 100% {\n    height: 0;\n  }\n  35.7% {\n    height: 14px;\n  }\n}\n.foot {\n  fill: none;\n  stroke: var(--bat-body);\n  stroke-width: 2.2;\n  stroke-linecap: round;\n  opacity: 0;\n}\n@keyframes flap-l {\n  0%, 100% {\n    transform: rotate(0deg) scaleY(1);\n  }\n  50% {\n    transform: rotate(-16deg) scaleY(0.72);\n  }\n}\n@keyframes flap-r {\n  0%, 100% {\n    transform: rotate(0deg) scaleY(1);\n  }\n  50% {\n    transform: rotate(16deg) scaleY(0.72);\n  }\n}\n@keyframes hover-bob {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-5px);\n  }\n}\n:is(.pose-sit, .pose-doze, .pose-hang, .pose-hangup, .pose-wake) .wl {\n  animation: none;\n  transform: translateX(14px) scaleX(0.38) rotate(8deg);\n}\n:is(.pose-sit, .pose-doze, .pose-hang, .pose-hangup, .pose-wake) .wr {\n  animation: none;\n  transform: translateX(-14px) scaleX(0.38) rotate(-8deg);\n}\n:is(.pose-doze, .pose-hang) .open-eyes {\n  display: none;\n}\n:is(.pose-doze, .pose-hang) .shut-eyes {\n  display: inline;\n}\n:is(.pose-sit, .pose-doze, .pose-hang, .pose-hangup, .pose-wake) .foot {\n  opacity: 1;\n}\n:is(.pose-sit, .pose-doze) .bat-trick {\n  animation: breathe 3.8s ease-in-out infinite;\n}\n.pose-sit .pupils {\n  animation: look 9s steps(4) infinite;\n}\n.girl.pose-sit .pupils {\n  animation-delay: -4s;\n}\n@keyframes look {\n  0%, 30% {\n    transform: none;\n  }\n  32.0% {\n    transform: translateX(0.21px);\n  }\n  34.0% {\n    transform: translateX(0.80px);\n  }\n  36.0% {\n    transform: translateX(1.39px);\n  }\n  38%, 55% {\n    transform: translateX(1.6px);\n  }\n  56.8% {\n    transform: translateX(1.21px);\n  }\n  58.5% {\n    transform: translateX(0.10px);\n  }\n  60.2% {\n    transform: translateX(-1.01px);\n  }\n  62%, 80% {\n    transform: translateX(-1.4px);\n  }\n  85.0% {\n    transform: translateX(-1.22px);\n  }\n  90.0% {\n    transform: translateX(-0.70px);\n  }\n  95.0% {\n    transform: translateX(-0.18px);\n  }\n  100% {\n    transform: none;\n  }\n}\n.pose-stretch .wl {\n  animation: stretch-l 2.4s ease-in-out both;\n}\n.pose-stretch .wr {\n  animation: stretch-r 2.4s ease-in-out both;\n}\n.pose-stretch .open-eyes {\n  display: none;\n}\n.pose-stretch .shut-eyes {\n  display: inline;\n}\n.pose-stretch .foot {\n  opacity: 1;\n}\n@keyframes stretch-l {\n  0%, 100% {\n    transform: translateX(14px) scaleX(0.38) rotate(8deg);\n  }\n  40%, 70% {\n    transform: rotate(-24deg) scale(1.08);\n  }\n}\n@keyframes stretch-r {\n  0%, 100% {\n    transform: translateX(-14px) scaleX(0.38) rotate(-8deg);\n  }\n  40%, 70% {\n    transform: rotate(24deg) scale(1.08);\n  }\n}\n:is(.pose-hang, .pose-hangup, .pose-wake) .bat-trick {\n  animation: sway 4.6s ease-in-out infinite;\n  transform: rotate(180deg) scale(0.72);\n}\n.pose-wake .pupils {\n  animation: eyeshake 0.16s linear 8;\n}\n.pose-wake .lid-fill {\n  animation: flutter 0.7s ease-in-out 3;\n}\n.pose-wake .bat-trick {\n  animation: wiggle 0.5s ease-in-out 4;\n}\n@keyframes eyeshake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  25% {\n    transform: translateX(-1.6px);\n  }\n  75% {\n    transform: translateX(1.6px);\n  }\n}\n@keyframes flutter {\n  0%, 100% {\n    height: 0;\n  }\n  40% {\n    height: 9px;\n  }\n  60% {\n    height: 4px;\n  }\n}\n@keyframes wiggle {\n  0%, 100% {\n    transform: rotate(180deg) scale(0.72);\n  }\n  30% {\n    transform: rotate(172deg) scale(0.74);\n  }\n  70% {\n    transform: rotate(188deg) scale(0.74);\n  }\n}\n@keyframes breathe {\n  0%, 100% {\n    transform: scale(1, 1);\n  }\n  50% {\n    transform: scale(1.03, 0.97) translateY(1px);\n  }\n}\n@keyframes sway {\n  0%, 100% {\n    transform: rotate(176deg) scale(0.72);\n  }\n  50% {\n    transform: rotate(184deg) scale(0.72);\n  }\n}\n.zzz {\n  position: absolute;\n  left: 46px;\n  top: 2px;\n  display: none;\n  font:\n    800 11px ui-rounded,\n    "Nunito",\n    system-ui,\n    sans-serif;\n  color: #cfd6f3;\n}\n.pose-doze .zzz,\n.pose-hang .zzz {\n  display: block;\n}\n.pose-hang .zzz {\n  left: 52px;\n  top: 26px;\n}\n.zzz b {\n  position: absolute;\n  opacity: 0;\n  animation: zz 3.6s ease-in-out infinite;\n}\n.zzz b:nth-child(2) {\n  animation-delay: 1.2s;\n  font-size: 13px;\n}\n.zzz b:nth-child(3) {\n  animation-delay: 2.4s;\n  font-size: 15px;\n}\n@keyframes zz {\n  0% {\n    opacity: 0;\n    transform: translate(0, 0);\n  }\n  30% {\n    opacity: 0.9;\n  }\n  100% {\n    opacity: 0;\n    transform: translate(12px, -20px);\n  }\n}\n.bat-trick.loop {\n  animation: loop 1.3s cubic-bezier(0.45, 0, 0.25, 1);\n}\n.bat-trick.spin {\n  animation: spin 1.1s cubic-bezier(0.34, 1.4, 0.5, 1);\n}\n.bat-trick.loop .wl,\n.bat-trick.spin .wl,\n.bat-trick.loop .wr,\n.bat-trick.spin .wr {\n  animation-duration: 0.35s;\n}\n@keyframes loop {\n  0% {\n    transform: rotate(0deg) translateY(0);\n  }\n  25% {\n    transform: rotate(-90deg) translateY(-26px);\n  }\n  50% {\n    transform: rotate(-180deg) translateY(-34px);\n  }\n  75% {\n    transform: rotate(-270deg) translateY(-26px);\n  }\n  100% {\n    transform: rotate(-360deg) translateY(0);\n  }\n}\n@keyframes spin {\n  0% {\n    transform: rotate(0deg) scale(1);\n  }\n  40% {\n    transform: rotate(200deg) scale(1.18);\n  }\n  100% {\n    transform: rotate(360deg) scale(1);\n  }\n}\n.say {\n  position: absolute;\n  left: 50%;\n  top: -12px;\n  transform: translateX(-50%);\n  padding: 3px 9px;\n  white-space: nowrap;\n  border-radius: 12px 12px 12px 3px;\n  background: #2a2f5c;\n  color: #e6e9f2;\n  border: 1px solid rgba(150, 160, 225, 0.35);\n  font:\n    800 12px ui-rounded,\n    "Nunito",\n    system-ui,\n    sans-serif;\n  animation: say 1.6s ease-out forwards;\n}\n@keyframes say {\n  0% {\n    opacity: 0;\n    transform: translate(-50%, 6px) scale(0.6);\n  }\n  15% {\n    opacity: 1;\n    transform: translate(-50%, -6px) scale(1.05);\n  }\n  75% {\n    opacity: 1;\n    transform: translate(-50%, -10px) scale(1);\n  }\n  100% {\n    opacity: 0;\n    transform: translate(-50%, -18px) scale(0.95);\n  }\n}\n.spark {\n  position: absolute;\n  left: 50%;\n  top: 45%;\n  width: 7px;\n  height: 7px;\n  margin: -3.5px;\n  background: var(--k6, #f2d27a);\n  border-radius: 1px;\n  rotate: 45deg;\n  opacity: 0;\n  animation: spark 0.9s ease-out forwards;\n}\n@keyframes spark {\n  0% {\n    opacity: 0;\n    transform: translate(0, 0) scale(0.4);\n  }\n  25% {\n    opacity: 1;\n  }\n  100% {\n    opacity: 0;\n    transform: translate(var(--dx), var(--dy)) scale(1);\n  }\n}\n.cave {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100px;\n  height: 62px;\n  visibility: hidden;\n  filter: drop-shadow(0 4px 6px rgba(5, 8, 30, 0.4));\n}\n.cave svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n.cave .rock {\n  fill: color-mix(in srgb, var(--hill1, #1b2f66) 60%, #3b3656);\n  stroke: rgba(10, 12, 30, 0.35);\n  stroke-width: 1.2;\n}\n.cave .rock-hi {\n  fill: none;\n  stroke: rgba(230, 233, 242, 0.18);\n  stroke-width: 2.4;\n  stroke-linecap: round;\n}\n.cave .hole {\n  fill: #0b0c1e;\n}\n.cave .moss {\n  fill: color-mix(in srgb, var(--tree-line, #2c5a3e) 70%, #6fae7c);\n  opacity: 0.85;\n}\n.cave .drip {\n  stroke: rgba(150, 190, 230, 0.5);\n  stroke-width: 1.6;\n  stroke-linecap: round;\n  animation: drip 4s steps(4) infinite;\n}\n@keyframes drip {\n  0% {\n    opacity: 0;\n    transform: none;\n  }\n  70% {\n    opacity: 0.00;\n    transform: none;\n  }\n  75% {\n    opacity: 0.32;\n    transform: translateY(0.6px);\n  }\n  80% {\n    opacity: 1.00;\n    transform: translateY(2.2px);\n  }\n  85% {\n    opacity: 0.91;\n    transform: translateY(4.4px);\n  }\n  90% {\n    opacity: 0.68;\n    transform: translateY(7.2px);\n  }\n  95% {\n    opacity: 0.38;\n    transform: translateY(10.4px);\n  }\n  100% {\n    opacity: 0.00;\n    transform: translateY(14.0px);\n  }\n}\n.cave .pebble {\n  fill: color-mix(in srgb, var(--hill2, #132350) 50%, #4a4570);\n}\n@media (prefers-reduced-motion: reduce) {\n  .bat-trick,\n  .wl,\n  .wr,\n  .zzz b,\n  .say,\n  .spark,\n  .lid-fill,\n  .pupils,\n  .drip {\n    animation: none !important;\n  }\n  .zzz b {\n    opacity: 0.8;\n  }\n  .zzz b:nth-child(2) {\n    transform: translate(6px, -8px);\n  }\n  .zzz b:nth-child(3) {\n    transform: translate(12px, -16px);\n  }\n}\n'] }]
  }], () => [], { day: [{ type: Input, args: [{ isSignal: true, alias: "day", required: false }] }], posEls: [{ type: ViewChildren, args: ["pos", { isSignal: true }] }], tiltEls: [{ type: ViewChildren, args: ["tilt", { isSignal: true }] }], trickEls: [{ type: ViewChildren, args: ["trick", { isSignal: true }] }], caveEl: [{ type: ViewChild, args: ["cave", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(XoBatComponent, { className: "XoBatComponent", filePath: "src/app/game/xo-bat.component.ts", lineNumber: 75 });
})();
function shapeOf(style, s, e, dist) {
  const ease = (k) => k * k * (3 - 2 * k);
  const nx = dist ? -(e.y - s.y) / dist : 0, ny = dist ? (e.x - s.x) / dist : 1;
  const at = (k) => ({ x: s.x + (e.x - s.x) * ease(k), y: s.y + (e.y - s.y) * ease(k) });
  const h = Math.min(90, 34 + dist * 0.22);
  const PI = Math.PI;
  return (k) => {
    const p = at(k);
    switch (style) {
      case "arc":
        return { x: p.x, y: p.y - h * Math.sin(PI * k) };
      case "swoop":
        return { x: p.x, y: p.y + h * 0.55 * Math.sin(PI * k) };
      case "zigzag": {
        const o = 20 * Math.sin(6 * PI * k) * Math.sin(PI * k);
        return { x: p.x + nx * o, y: p.y + ny * o };
      }
      case "wave":
        return { x: p.x, y: p.y + 14 * Math.sin(4 * PI * k) - 24 * Math.sin(PI * k) };
      case "hop":
        return { x: p.x, y: p.y - (dist < 30 ? 34 : 28) * Math.abs(Math.sin((dist < 30 ? 2 : 3) * PI * k)) };
      case "loop": {
        if (k < 0.35 || k > 0.75)
          return { x: p.x, y: p.y - 30 * Math.sin(PI * k) };
        const u = (k - 0.35) / 0.4 * 2 * PI;
        return { x: p.x + Math.sin(u) * 34, y: p.y - 30 * Math.sin(PI * k) - (1 - Math.cos(u)) * 34 };
      }
      case "spiral": {
        const r = 42 * (1 - k);
        const u = 5 * PI * k;
        return { x: p.x + Math.cos(u) * r - r, y: p.y + Math.sin(u) * r * 0.7 };
      }
      case "bounce":
        return { x: p.x, y: p.y - 42 * Math.abs(Math.sin(2 * PI * k)) * (1 - k) - 16 * Math.sin(PI * k) };
      case "flutter": {
        const kk = k < 0.45 ? k / 0.45 * 0.5 : k < 0.62 ? 0.5 : 0.5 + (k - 0.62) / 0.38 * 0.5;
        const q = at(kk);
        return { x: q.x + Math.sin(k * 40) * 2.5, y: q.y - 26 * Math.sin(PI * kk) + Math.sin(k * 55) * 2 };
      }
      case "dip":
        return { x: p.x, y: p.y + 30 * Math.sin(2 * PI * k) };
      default:
        return p;
    }
  };
}
function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

// src/app/game/xo-local.ts
var LOCAL_ID = "local";
var KEY = "xo:local";
function newLocal(o) {
  const seat = (name, shape, color) => ({ name, online: true, shape, color });
  const moveLimitSec = o.moveLimitSec === 60 || o.moveLimitSec === 120 || o.moveLimitSec === 180 ? o.moveLimitSec : 120;
  return {
    current: [],
    rounds: [],
    state: {
      id: LOCAL_ID,
      you: "X",
      passcode: "",
      rows: o.rows,
      cols: o.cols,
      winLength: o.win,
      board: ".".repeat(o.rows * o.cols),
      turn: "X",
      status: "playing",
      winner: null,
      winLine: [],
      lastMove: null,
      moveCount: 0,
      round: 1,
      players: { x: seat(o.nameX || "Player 1", "x", "#ff5a6e"), o: seat(o.nameO || "Player 2", "balloon", "#4fc3f7") },
      score: { x: 0, o: 0, draws: 0 },
      roundsPlayed: 0,
      version: 1,
      theme: o.theme,
      chatSeq: 0,
      moveLimitSec,
      pauseX: false,
      pauseO: false,
      paused: false,
      endReason: null,
      turnDeadline: Date.now() + moveLimitSec * 1e3,
      pausedRemainingMs: null
    }
  };
}
function localSettle(g, now = Date.now()) {
  const s = g.state;
  if (s.status !== "playing" || s.pauseX && s.pauseO || !s.moveLimitSec || s.turnDeadline == null || now < s.turnDeadline)
    return g;
  const winner = s.turn === "X" ? "O" : "X";
  const state = __spreadProps(__spreadValues({}, s), {
    status: "won",
    winner,
    endReason: "timeout",
    winLine: [],
    turnDeadline: null,
    pausedRemainingMs: null,
    pauseX: false,
    pauseO: false,
    paused: false,
    version: s.version + 1,
    roundsPlayed: s.roundsPlayed + 1,
    score: __spreadProps(__spreadValues({}, s.score), { x: s.score.x + (winner === "X" ? 1 : 0), o: s.score.o + (winner === "O" ? 1 : 0) })
  });
  const finished = {
    round: s.round,
    winner,
    starter: starterOf(s.round),
    moves: [],
    moveCount: g.current.length,
    endedAt: new Date(now).toISOString()
  };
  return { state, current: g.current, rounds: [...g.rounds, finished].slice(-10) };
}
function localPause(g, seat, want, now = Date.now()) {
  const settled = localSettle(g, now);
  const s = settled.state;
  if (s.status !== "playing") return settled;
  const pauseX = seat === "X" ? want : s.pauseX;
  const pauseO = seat === "O" ? want : s.pauseO;
  const was = s.pauseX && s.pauseO;
  const both = pauseX && pauseO;
  let turnDeadline = s.turnDeadline;
  let pausedRemainingMs = s.pausedRemainingMs;
  if (both && !was) {
    pausedRemainingMs = turnDeadline == null ? s.moveLimitSec * 1e3 : Math.max(0, turnDeadline - now);
    turnDeadline = null;
  } else if (!both && was) {
    turnDeadline = now + (pausedRemainingMs ?? s.moveLimitSec * 1e3);
    pausedRemainingMs = null;
  }
  return __spreadProps(__spreadValues({}, settled), {
    state: __spreadProps(__spreadValues({}, s), { pauseX, pauseO, paused: both, turnDeadline, pausedRemainingMs, version: s.version + 1 })
  });
}
function localMove(g, i, now = Date.now()) {
  const s = g.state;
  if (s.status !== "playing" || s.pauseX && s.pauseO || i < 0 || i >= s.board.length || s.board[i] !== ".") return null;
  if (s.turnDeadline != null && now >= s.turnDeadline) return null;
  const seat = s.turn;
  const r = Math.floor(i / s.cols), c = i % s.cols;
  const board = s.board.slice(0, i) + seat + s.board.slice(i + 1);
  const current = [...g.current, { r, c, p: seat, at: (/* @__PURE__ */ new Date()).toISOString() }];
  const line = findLine(board, s.rows, s.cols, s.winLength, r, c, seat);
  const next = __spreadProps(__spreadValues({}, s), { board, lastMove: { r, c }, moveCount: s.moveCount + 1, version: s.version + 1 });
  let rounds = g.rounds;
  if (line) {
    next.status = "won";
    next.winner = seat;
    next.winLine = line;
    next.score = __spreadProps(__spreadValues({}, s.score), { x: s.score.x + (seat === "X" ? 1 : 0), o: s.score.o + (seat === "O" ? 1 : 0) });
  } else if (!board.includes(".")) {
    next.status = "draw";
    next.winner = null;
    next.score = __spreadProps(__spreadValues({}, s.score), { draws: s.score.draws + 1 });
  } else {
    next.turn = seat === "X" ? "O" : "X";
    next.turnDeadline = s.moveLimitSec > 0 ? now + s.moveLimitSec * 1e3 : null;
    next.pausedRemainingMs = null;
  }
  if (next.status !== "playing") {
    next.turnDeadline = null;
    next.pausedRemainingMs = null;
    next.pauseX = false;
    next.pauseO = false;
    next.paused = false;
    next.endReason = null;
    next.roundsPlayed = s.roundsPlayed + 1;
    rounds = [...rounds, {
      round: s.round,
      winner: next.winner,
      starter: starterOf(s.round),
      moves: [],
      moveCount: current.length,
      endedAt: (/* @__PURE__ */ new Date()).toISOString()
    }].slice(-10);
  }
  next.you = next.turn;
  return { state: next, current, rounds };
}
function localRematch(g) {
  const s = g.state;
  const round = s.round + 1;
  const turn = starterOf(round);
  return {
    current: [],
    rounds: g.rounds,
    state: __spreadProps(__spreadValues({}, s), {
      round,
      turn,
      you: turn,
      board: ".".repeat(s.rows * s.cols),
      status: "playing",
      winner: null,
      winLine: [],
      lastMove: null,
      moveCount: 0,
      version: s.version + 1,
      endReason: null,
      pauseX: false,
      pauseO: false,
      paused: false,
      pausedRemainingMs: null,
      turnDeadline: s.moveLimitSec > 0 ? Date.now() + s.moveLimitSec * 1e3 : null
    })
  };
}
function starterOf(round) {
  return round % 2 === 1 ? "X" : "O";
}
function findLine(board, rows, cols, need, r, c, p) {
  for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
    const run = [[r, c]];
    for (const sgn of [1, -1]) {
      let rr = r + dr * sgn, cc = c + dc * sgn;
      while (rr >= 0 && rr < rows && cc >= 0 && cc < cols && board[rr * cols + cc] === p) {
        run.push([rr, cc]);
        rr += dr * sgn;
        cc += dc * sgn;
      }
    }
    if (run.length >= need) return run.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  }
  return null;
}
function loadLocal() {
  try {
    const g = JSON.parse(localStorage.getItem(KEY) ?? "null");
    const s = g?.state;
    const side = (n) => Number.isInteger(n) && n >= 3 && n <= 25;
    const seat = (p) => p && typeof p.name === "string" && typeof p.shape === "string" && typeof p.color === "string";
    if (!s || s.id !== LOCAL_ID || !side(s.rows) || !side(s.cols) || typeof s.board !== "string" || s.board.length !== s.rows * s.cols || !/^[.XO]+$/.test(s.board) || !Number.isInteger(s.winLength) || s.winLength < 3 || s.winLength > 10 || s.turn !== "X" && s.turn !== "O" || !["playing", "won", "draw"].includes(s.status) || !seat(s.players?.x) || !seat(s.players?.o) || !s.score || !Number.isInteger(s.round)) return null;
    const knownClock = s.moveLimitSec === 60 || s.moveLimitSec === 120 || s.moveLimitSec === 180;
    s.moveLimitSec = knownClock ? s.moveLimitSec : 0;
    s.pauseX = !!s.pauseX;
    s.pauseO = !!s.pauseO;
    s.paused = s.status === "playing" && s.pauseX && s.pauseO;
    s.endReason = s.endReason === "timeout" ? "timeout" : null;
    if (!s.moveLimitSec) {
      s.turnDeadline = null;
      s.pausedRemainingMs = null;
    } else if (s.status === "playing" && s.paused && typeof s.pausedRemainingMs !== "number") {
      s.pausedRemainingMs = s.moveLimitSec * 1e3;
    } else if (s.status === "playing" && !s.paused && typeof s.turnDeadline !== "number") {
      s.turnDeadline = Date.now() + s.moveLimitSec * 1e3;
    }
    return { state: s, current: Array.isArray(g.current) ? g.current : [], rounds: Array.isArray(g.rounds) ? g.rounds : [] };
  } catch {
    return null;
  }
}
function saveLocal(g) {
  try {
    localStorage.setItem(KEY, JSON.stringify(g));
  } catch {
  }
}

// src/app/game/xo-chat.component.ts
var _c02 = ["list"];
var _c12 = ["box"];
var _forTrack02 = ($index, $item) => $item.seq;
function XoChatComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 15);
    \u0275\u0275domListener("pointerdown", function XoChatComponent_Conditional_0_Conditional_1_Template_div_pointerdown_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startResize($event));
    })("keydown", function XoChatComponent_Conditional_0_Conditional_1_Template_div_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.resizeKey($event));
    });
    \u0275\u0275domElement(1, "i");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-valuenow", ctx_r1.width())("aria-valuemin", ctx_r1.minW)("aria-valuemax", ctx_r1.maxW);
  }
}
function XoChatComponent_Conditional_0_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 16)(1, "span", 17);
    \u0275\u0275domElement(2, "i", 18);
    \u0275\u0275text(3);
    \u0275\u0275domElementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "span", 19);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const m_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("me", m_r4.p === ctx_r1.you());
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", ctx_r1.seat(m_r4.p).color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.seat(m_r4.p).name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.time(m_r4.at));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r4.text);
  }
}
function XoChatComponent_Conditional_0_ForEmpty_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 9);
    \u0275\u0275text(1, "Say hi \u{1F44B} ");
    \u0275\u0275domElementStart(2, "small");
    \u0275\u0275text(3, "Tip: type :) or <3 and a space");
    \u0275\u0275domElementEnd()();
  }
}
function XoChatComponent_Conditional_0_Conditional_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 21);
    \u0275\u0275domListener("click", function XoChatComponent_Conditional_0_Conditional_12_For_2_Template_button_click_0_listener() {
      const e_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.insert(e_r6));
    });
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const e_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(e_r6);
  }
}
function XoChatComponent_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 10);
    \u0275\u0275repeaterCreate(1, XoChatComponent_Conditional_0_Conditional_12_For_2_Template, 2, 1, "button", 20, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.emoji);
  }
}
function XoChatComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "aside", 3);
    \u0275\u0275domListener("keydown.escape", function XoChatComponent_Conditional_0_Template_aside_keydown_escape_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.picker.set(false));
    });
    \u0275\u0275conditionalCreate(1, XoChatComponent_Conditional_0_Conditional_1_Template, 2, 3, "div", 4);
    \u0275\u0275domElementStart(2, "header", 5)(3, "b");
    \u0275\u0275text(4, "\u{1F4AC} Chat");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "button", 6);
    \u0275\u0275domListener("click", function XoChatComponent_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(7, "div", 7, 0);
    \u0275\u0275repeaterCreate(9, XoChatComponent_Conditional_0_For_10_Template, 8, 7, "div", 8, _forTrack02, false, XoChatComponent_Conditional_0_ForEmpty_11_Template, 4, 0, "p", 9);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(12, XoChatComponent_Conditional_0_Conditional_12_Template, 3, 0, "div", 10);
    \u0275\u0275domElementStart(13, "form", 11);
    \u0275\u0275domListener("submit", function XoChatComponent_Conditional_0_Template_form_submit_13_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.submit());
    });
    \u0275\u0275domElementStart(14, "button", 12);
    \u0275\u0275domListener("click", function XoChatComponent_Conditional_0_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.picker.set(!ctx_r1.picker()));
    });
    \u0275\u0275text(15, "\u{1F60A}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(16, "input", 13, 1);
    \u0275\u0275domListener("input", function XoChatComponent_Conditional_0_Template_input_input_16_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onInput($event));
    });
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "button", 14);
    \u0275\u0275text(19, "\u27A4");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("width", ctx_r1.wide() ? ctx_r1.width() : null, "px");
    \u0275\u0275classProp("side", ctx_r1.wide())("dock", !ctx_r1.wide())("resizing", ctx_r1.resizing());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.wide() ? 1 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275domProperty("title", ctx_r1.wide() ? "Collapse" : "Close");
    \u0275\u0275attribute("aria-label", ctx_r1.wide() ? "Collapse chat" : "Close chat");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.wide() ? "\u21E5" : "\u2715");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.lines());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.picker() ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("on", ctx_r1.picker());
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("value", ctx_r1.text());
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("disabled", ctx_r1.sending() || !ctx_r1.text().trim());
  }
}
var SMILEY_CODES = [
  [":'(", "\u{1F622}"],
  [":-)", "\u{1F603}"],
  [":)", "\u{1F603}"],
  [":-D", "\u{1F604}"],
  [":D", "\u{1F604}"],
  [";-)", "\u{1F609}"],
  [";)", "\u{1F609}"],
  [":-(", "\u{1F641}"],
  [":(", "\u{1F641}"],
  [":-P", "\u{1F61B}"],
  [":P", "\u{1F61B}"],
  [":p", "\u{1F61B}"],
  [":-O", "\u{1F62E}"],
  [":O", "\u{1F62E}"],
  [":o", "\u{1F62E}"],
  [":*", "\u{1F618}"],
  ["</3", "\u{1F494}"],
  ["<3", "\u2764\uFE0F"],
  ["xD", "\u{1F606}"],
  ["XD", "\u{1F606}"],
  [":|", "\u{1F610}"],
  [":/", "\u{1F615}"],
  ["^^", "\u{1F60A}"]
];
var escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var CODE_MAP = new Map(SMILEY_CODES);
var ALTS = [...SMILEY_CODES].sort((a, b) => b[0].length - a[0].length).map(([c]) => escape(c)).join("|");
var IN_TEXT = new RegExp(`(^|\\s)(${ALTS})(?=\\s)`, "g");
var AT_END = new RegExp(`(^|\\s)(${ALTS})$`);
function convertSmileys(before, atEnd) {
  let out = before.replace(IN_TEXT, (_, pre, code) => pre + (CODE_MAP.get(code) ?? code));
  if (atEnd)
    out = out.replace(AT_END, (_, pre, code) => pre + (CODE_MAP.get(code) ?? code));
  return out;
}
var EMOJI = [
  "\u{1F600}",
  "\u{1F603}",
  "\u{1F604}",
  "\u{1F601}",
  "\u{1F606}",
  "\u{1F605}",
  "\u{1F602}",
  "\u{1F923}",
  "\u{1F60A}",
  "\u{1F607}",
  "\u{1F642}",
  "\u{1F609}",
  "\u{1F60D}",
  "\u{1F970}",
  "\u{1F618}",
  "\u{1F60B}",
  "\u{1F61B}",
  "\u{1F61C}",
  "\u{1F92A}",
  "\u{1F60E}",
  "\u{1F929}",
  "\u{1F973}",
  "\u{1F60F}",
  "\u{1F62E}",
  "\u{1F632}",
  "\u{1F622}",
  "\u{1F62D}",
  "\u{1F624}",
  "\u{1F621}",
  "\u{1F92F}",
  "\u{1F631}",
  "\u{1F914}",
  "\u{1F917}",
  "\u{1F644}",
  "\u{1F634}",
  "\u{1F97A}",
  "\u{1F44D}",
  "\u{1F44E}",
  "\u{1F44F}",
  "\u{1F64C}",
  "\u{1F64F}",
  "\u{1F4AA}",
  "\u270C\uFE0F",
  "\u{1F44B}",
  "\u2764\uFE0F",
  "\u{1F9E1}",
  "\u{1F49B}",
  "\u{1F49A}",
  "\u{1F499}",
  "\u{1F49C}",
  "\u{1F494}",
  "\u2728",
  "\u{1F525}",
  "\u{1F389}",
  "\u{1F388}",
  "\u2B50",
  "\u{1F319}",
  "\u{1F987}",
  "\u{1F340}",
  "\u{1F355}",
  "\u2615",
  "\u{1F3C6}",
  "\u{1F3AE}",
  "\u{1F91D}"
];
var CHAT_MIN_W = 260;
var CHAT_MAX_W = 560;
var XoChatComponent = class _XoChatComponent {
  lines = input.required(...ngDevMode ? [{ debugName: "lines" }] : (
    /* istanbul ignore next */
    []
  ));
  you = input.required(...ngDevMode ? [{ debugName: "you" }] : (
    /* istanbul ignore next */
    []
  ));
  seats = input.required(...ngDevMode ? [{ debugName: "seats" }] : (
    /* istanbul ignore next */
    []
  ));
  sending = input(false, ...ngDevMode ? [{ debugName: "sending" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Wide layout (side panel) or narrow (floating messenger window). */
  wide = input(true, ...ngDevMode ? [{ debugName: "wide" }] : (
    /* istanbul ignore next */
    []
  ));
  open = model(false, ...ngDevMode ? [{ debugName: "open" }] : (
    /* istanbul ignore next */
    []
  ));
  width = model(340, ...ngDevMode ? [{ debugName: "width" }] : (
    /* istanbul ignore next */
    []
  ));
  text = model("", ...ngDevMode ? [{ debugName: "text" }] : (
    /* istanbul ignore next */
    []
  ));
  send = output();
  picker = signal(false, ...ngDevMode ? [{ debugName: "picker" }] : (
    /* istanbul ignore next */
    []
  ));
  resizing = signal(false, ...ngDevMode ? [{ debugName: "resizing" }] : (
    /* istanbul ignore next */
    []
  ));
  emoji = EMOJI;
  minW = CHAT_MIN_W;
  maxW = CHAT_MAX_W;
  list = viewChild("list", ...ngDevMode ? [{ debugName: "list" }] : (
    /* istanbul ignore next */
    []
  ));
  box = viewChild("box", ...ngDevMode ? [{ debugName: "box" }] : (
    /* istanbul ignore next */
    []
  ));
  lastCount = 0;
  constructor() {
    effect(() => {
      const n = this.lines().length;
      const isOpen = this.open();
      const el = this.list()?.nativeElement;
      if (!el || !isOpen) {
        this.lastCount = n;
        return;
      }
      const grew = n !== this.lastCount;
      this.lastCount = n;
      queueMicrotask(() => el.scrollTo({ top: el.scrollHeight, behavior: grew ? "smooth" : "auto" }));
    });
    const onResize = () => this.width.set(this.clampW(this.width()));
    window.addEventListener("resize", onResize, { passive: true });
    queueMicrotask(onResize);
    inject(DestroyRef).onDestroy(() => {
      this.stopResize?.();
      window.removeEventListener("resize", onResize);
    });
  }
  stopResize = null;
  /** Drag the handle: the panel grows as the pointer moves left. Listeners live only while the drag lasts. */
  startResize(e) {
    if (e.button !== 0)
      return;
    e.preventDefault();
    this.stopResize?.();
    const startX = e.clientX;
    const startW = this.width();
    const onMove = (ev) => this.width.set(this.clampW(startW + (startX - ev.clientX)));
    const onUp = () => this.stopResize?.();
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    this.resizing.set(true);
    this.stopResize = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      this.resizing.set(false);
      this.stopResize = null;
    };
  }
  resizeKey(e) {
    const step = e.shiftKey ? 40 : 16;
    if (e.key === "ArrowLeft")
      this.width.set(this.clampW(this.width() + step));
    else if (e.key === "ArrowRight")
      this.width.set(this.clampW(this.width() - step));
    else
      return;
    e.preventDefault();
  }
  clampW(w) {
    const max = Math.min(CHAT_MAX_W, Math.max(CHAT_MIN_W, Math.floor(window.innerWidth * 0.5)));
    return Math.round(Math.max(CHAT_MIN_W, Math.min(max, w)));
  }
  /** Converts a smiley code the moment it is complete, keeping the caret where it was. */
  onInput(e) {
    const el = e.target;
    const caret = el.selectionStart ?? el.value.length;
    const before = el.value.slice(0, caret);
    const after = el.value.slice(caret);
    const conv = convertSmileys(before, false);
    if (conv !== before) {
      el.value = conv + after;
      el.setSelectionRange(conv.length, conv.length);
    }
    this.text.set(el.value);
  }
  insert(emo) {
    const el = this.box()?.nativeElement;
    const v = this.text();
    const at = el?.selectionStart ?? v.length;
    const end = el?.selectionEnd ?? at;
    const next = (v.slice(0, at) + emo + v.slice(end)).slice(0, 200);
    this.text.set(next);
    if (el) {
      el.value = next;
      const c = Math.min(next.length, at + emo.length);
      el.focus();
      el.setSelectionRange(c, c);
    }
  }
  submit() {
    const t = convertSmileys(this.text(), true).trim();
    if (!t || this.sending())
      return;
    this.picker.set(false);
    this.send.emit(t);
  }
  close() {
    this.picker.set(false);
    this.open.set(false);
  }
  seat(p) {
    return this.seats()[p];
  }
  time(at) {
    const d = new Date(at);
    return Number.isNaN(d.getTime()) ? "" : d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  static \u0275fac = function XoChatComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _XoChatComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _XoChatComponent, selectors: [["app-xo-chat"]], viewQuery: function XoChatComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.list, _c02, 5)(ctx.box, _c12, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(2);
    }
  }, inputs: { lines: [1, "lines"], you: [1, "you"], seats: [1, "seats"], sending: [1, "sending"], wide: [1, "wide"], open: [1, "open"], width: [1, "width"], text: [1, "text"] }, outputs: { open: "openChange", width: "widthChange", text: "textChange", send: "send" }, decls: 1, vars: 1, consts: [["list", ""], ["box", ""], ["data-xo-nofly", "", "aria-label", "Chat", 1, "panel", "pop", 3, "side", "dock", "resizing", "width"], ["data-xo-nofly", "", "aria-label", "Chat", 1, "panel", "pop", 3, "keydown.escape"], ["role", "separator", "aria-orientation", "vertical", "aria-label", "Chat width", "tabindex", "0", 1, "grip"], [1, "head"], ["type", "button", 1, "icon", 3, "click", "title"], ["role", "log", "aria-live", "polite", 1, "list"], [1, "msg", 3, "me"], [1, "empty"], ["role", "listbox", "aria-label", "Emoji", 1, "emoji"], [1, "form", 3, "submit"], ["type", "button", "aria-label", "Emoji", "title", "Emoji", 1, "icon", "emo", 3, "click"], ["type", "text", "maxlength", "200", "placeholder", "Message\u2026", "autocomplete", "off", "aria-label", "Chat message", 3, "input", "value"], ["type", "submit", "aria-label", "Send", 1, "send", 3, "disabled"], ["role", "separator", "aria-orientation", "vertical", "aria-label", "Chat width", "tabindex", "0", 1, "grip", 3, "pointerdown", "keydown"], [1, "msg"], [1, "who"], [1, "dot"], [1, "txt"], ["type", "button", "role", "option", "aria-selected", "false"], ["type", "button", "role", "option", "aria-selected", "false", 3, "click"]], template: function XoChatComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, XoChatComponent_Conditional_0_Template, 20, 18, "aside", 2);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.open() ? 0 : -1);
    }
  }, styles: ["\n[_nghost-%COMP%] {\n  position: relative;\n  z-index: 7;\n}\n.panel[_ngcontent-%COMP%] {\n  position: fixed;\n  display: grid;\n  grid-template-rows: auto 1fr auto auto;\n  box-sizing: border-box;\n  background: var(--panel-solid, #1a2046);\n  color: var(--ink, #e6e9f2);\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  box-shadow: 0 14px 40px rgba(4, 8, 30, 0.5);\n}\n.panel.side[_ngcontent-%COMP%] {\n  top: 0;\n  right: 0;\n  bottom: 0;\n  border-width: 0 0 0 1px;\n  padding-left: 8px;\n}\n.panel.dock[_ngcontent-%COMP%] {\n  right: 8px;\n  bottom: calc(var(--dock-h, 64px) + 12px);\n  width: min(380px, calc(100vw - 16px));\n  height: min(calc(100dvh - var(--dock-h, 64px) - 24px), 520px);\n  border-radius: 20px;\n  overflow: hidden;\n}\n.panel.resizing[_ngcontent-%COMP%] {\n  -webkit-user-select: none;\n  user-select: none;\n}\n.grip[_ngcontent-%COMP%] {\n  position: absolute;\n  left: -6px;\n  top: 0;\n  bottom: 0;\n  width: 14px;\n  cursor: ew-resize;\n  display: grid;\n  place-items: center;\n  touch-action: none;\n  outline: none;\n}\n.grip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 4px;\n  height: 44px;\n  border-radius: 2px;\n  background: var(--line, rgba(150, 160, 225, 0.3));\n  transition: background 0.3s;\n}\n.grip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%], \n.grip[_ngcontent-%COMP%]:focus-visible   i[_ngcontent-%COMP%], \n.resizing[_ngcontent-%COMP%]   .grip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  background: var(--accent, #8b7cf6);\n}\n.head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 12px 8px;\n  border-bottom: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n}\n.head[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.icon[_ngcontent-%COMP%] {\n  font: inherit;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  background: var(--panel-2, #232a58);\n  color: var(--ink, #e6e9f2);\n  cursor: pointer;\n  display: grid;\n  place-items: center;\n  font-size: 15px;\n}\n.icon.on[_ngcontent-%COMP%] {\n  border-color: var(--accent, #8b7cf6);\n}\n.list[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  display: grid;\n  gap: 6px;\n  align-content: start;\n  padding: 10px 12px;\n  overscroll-behavior: contain;\n  min-height: 0;\n}\n.msg[_ngcontent-%COMP%] {\n  justify-self: start;\n  max-width: 85%;\n  display: grid;\n  gap: 2px;\n  padding: 7px 11px;\n  border-radius: 14px 14px 14px 4px;\n  background: var(--panel-2, #232a58);\n  animation: _ngcontent-%COMP%_msg-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n.msg.me[_ngcontent-%COMP%] {\n  justify-self: end;\n  border-radius: 14px 14px 4px 14px;\n  background: rgba(109, 95, 214, 0.35);\n}\n.who[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--muted, #9aa3c2);\n}\n.who[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-weight: 600;\n  opacity: 0.8;\n}\n.dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.txt[_ngcontent-%COMP%] {\n  font-size: 15px;\n  line-height: 1.35;\n  overflow-wrap: anywhere;\n  white-space: pre-wrap;\n}\n.empty[_ngcontent-%COMP%] {\n  margin: 16px 0;\n  text-align: center;\n  color: var(--muted, #9aa3c2);\n  display: grid;\n  gap: 4px;\n}\n@keyframes _ngcontent-%COMP%_msg-in {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.emoji[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));\n  gap: 2px;\n  padding: 8px 10px;\n  max-height: min(168px, 30dvh);\n  overflow-y: auto;\n  border-top: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n}\n.emoji[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font-size: 21px;\n  height: 38px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  cursor: pointer;\n  line-height: 1;\n  transition: background 0.2s, transform 0.2s;\n}\n.emoji[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, \n.emoji[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible {\n  background: var(--panel-2, #232a58);\n  transform: scale(1.12);\n  outline: none;\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  padding: 10px;\n  border-top: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n}\n.form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  font: inherit;\n  font-size: 16px;\n  padding: 9px 12px;\n  border-radius: 12px;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  background: var(--panel, rgba(20, 25, 54, 0.8));\n  color: var(--ink, #e6e9f2);\n  outline: none;\n}\n.form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--accent, #8b7cf6);\n}\n.send[_ngcontent-%COMP%] {\n  width: 42px;\n  border: 0;\n  border-radius: 12px;\n  cursor: pointer;\n  color: #f4eefc;\n  font-size: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #6d5fd6,\n      #b06d8e);\n}\n.send[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.pop[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_pop 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n@keyframes _ngcontent-%COMP%_pop {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .pop[_ngcontent-%COMP%], \n   .msg[_ngcontent-%COMP%] {\n    animation: none;\n  }\n  .emoji[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(XoChatComponent, [{
    type: Component,
    args: [{ selector: "app-xo-chat", changeDetection: ChangeDetectionStrategy.OnPush, template: `<!-- PLAY-TTT chat: side panel (wide) or messenger window (narrow). Closed, the page's dock button shows +N new. -->
@if (open()) {
  <aside class="panel pop" [class.side]="wide()" [class.dock]="!wide()" [class.resizing]="resizing()"
         [style.width.px]="wide() ? width() : null" data-xo-nofly aria-label="Chat" (keydown.escape)="picker.set(false)">
    @if (wide()) {
      <div class="grip" role="separator" aria-orientation="vertical" aria-label="Chat width" tabindex="0"
           [attr.aria-valuenow]="width()" [attr.aria-valuemin]="minW" [attr.aria-valuemax]="maxW"
           (pointerdown)="startResize($event)" (keydown)="resizeKey($event)"><i></i></div>
    }
    <header class="head">
      <b>\u{1F4AC} Chat</b>
      <button type="button" class="icon" (click)="close()" [attr.aria-label]="wide() ? 'Collapse chat' : 'Close chat'"
              [title]="wide() ? 'Collapse' : 'Close'">{{ wide() ? '\u21E5' : '\u2715' }}</button>
    </header>

    <div class="list" #list role="log" aria-live="polite">
      @for (m of lines(); track m.seq) {
        <div class="msg" [class.me]="m.p === you()">
          <span class="who"><i class="dot" [style.background]="seat(m.p).color"></i>{{ seat(m.p).name }}
            <small>{{ time(m.at) }}</small></span>
          <span class="txt">{{ m.text }}</span>
        </div>
      } @empty {
        <p class="empty">Say hi \u{1F44B} <small>Tip: type :) or &lt;3 and a space</small></p>
      }
    </div>

    @if (picker()) {
      <div class="emoji" role="listbox" aria-label="Emoji">
        @for (e of emoji; track e) {
          <button type="button" role="option" aria-selected="false" (click)="insert(e)">{{ e }}</button>
        }
      </div>
    }

    <form class="form" (submit)="$event.preventDefault(); submit()">
      <button type="button" class="icon emo" [class.on]="picker()" (click)="picker.set(!picker())"
              aria-label="Emoji" title="Emoji">\u{1F60A}</button>
      <input #box type="text" maxlength="200" placeholder="Message\u2026" autocomplete="off" [value]="text()"
             (input)="onInput($event)" aria-label="Chat message" />
      <button type="submit" class="send" [disabled]="sending() || !text().trim()" aria-label="Send">\u27A4</button>
    </form>
  </aside>
}
`, styles: ["/* src/app/game/xo-chat.component.css */\n:host {\n  position: relative;\n  z-index: 7;\n}\n.panel {\n  position: fixed;\n  display: grid;\n  grid-template-rows: auto 1fr auto auto;\n  box-sizing: border-box;\n  background: var(--panel-solid, #1a2046);\n  color: var(--ink, #e6e9f2);\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  box-shadow: 0 14px 40px rgba(4, 8, 30, 0.5);\n}\n.panel.side {\n  top: 0;\n  right: 0;\n  bottom: 0;\n  border-width: 0 0 0 1px;\n  padding-left: 8px;\n}\n.panel.dock {\n  right: 8px;\n  bottom: calc(var(--dock-h, 64px) + 12px);\n  width: min(380px, calc(100vw - 16px));\n  height: min(calc(100dvh - var(--dock-h, 64px) - 24px), 520px);\n  border-radius: 20px;\n  overflow: hidden;\n}\n.panel.resizing {\n  -webkit-user-select: none;\n  user-select: none;\n}\n.grip {\n  position: absolute;\n  left: -6px;\n  top: 0;\n  bottom: 0;\n  width: 14px;\n  cursor: ew-resize;\n  display: grid;\n  place-items: center;\n  touch-action: none;\n  outline: none;\n}\n.grip i {\n  width: 4px;\n  height: 44px;\n  border-radius: 2px;\n  background: var(--line, rgba(150, 160, 225, 0.3));\n  transition: background 0.3s;\n}\n.grip:hover i,\n.grip:focus-visible i,\n.resizing .grip i {\n  background: var(--accent, #8b7cf6);\n}\n.head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 12px 8px;\n  border-bottom: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n}\n.head b {\n  font-size: 15px;\n}\n.icon {\n  font: inherit;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  background: var(--panel-2, #232a58);\n  color: var(--ink, #e6e9f2);\n  cursor: pointer;\n  display: grid;\n  place-items: center;\n  font-size: 15px;\n}\n.icon.on {\n  border-color: var(--accent, #8b7cf6);\n}\n.list {\n  overflow-y: auto;\n  display: grid;\n  gap: 6px;\n  align-content: start;\n  padding: 10px 12px;\n  overscroll-behavior: contain;\n  min-height: 0;\n}\n.msg {\n  justify-self: start;\n  max-width: 85%;\n  display: grid;\n  gap: 2px;\n  padding: 7px 11px;\n  border-radius: 14px 14px 14px 4px;\n  background: var(--panel-2, #232a58);\n  animation: msg-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n.msg.me {\n  justify-self: end;\n  border-radius: 14px 14px 4px 14px;\n  background: rgba(109, 95, 214, 0.35);\n}\n.who {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--muted, #9aa3c2);\n}\n.who small {\n  font-weight: 600;\n  opacity: 0.8;\n}\n.dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.txt {\n  font-size: 15px;\n  line-height: 1.35;\n  overflow-wrap: anywhere;\n  white-space: pre-wrap;\n}\n.empty {\n  margin: 16px 0;\n  text-align: center;\n  color: var(--muted, #9aa3c2);\n  display: grid;\n  gap: 4px;\n}\n@keyframes msg-in {\n  from {\n    opacity: 0;\n    transform: translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.emoji {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));\n  gap: 2px;\n  padding: 8px 10px;\n  max-height: min(168px, 30dvh);\n  overflow-y: auto;\n  border-top: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n}\n.emoji button {\n  font-size: 21px;\n  height: 38px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  cursor: pointer;\n  line-height: 1;\n  transition: background 0.2s, transform 0.2s;\n}\n.emoji button:hover,\n.emoji button:focus-visible {\n  background: var(--panel-2, #232a58);\n  transform: scale(1.12);\n  outline: none;\n}\n.form {\n  display: flex;\n  gap: 6px;\n  padding: 10px;\n  border-top: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n}\n.form input {\n  flex: 1;\n  min-width: 0;\n  font: inherit;\n  font-size: 16px;\n  padding: 9px 12px;\n  border-radius: 12px;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  background: var(--panel, rgba(20, 25, 54, 0.8));\n  color: var(--ink, #e6e9f2);\n  outline: none;\n}\n.form input:focus {\n  border-color: var(--accent, #8b7cf6);\n}\n.send {\n  width: 42px;\n  border: 0;\n  border-radius: 12px;\n  cursor: pointer;\n  color: #f4eefc;\n  font-size: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      #6d5fd6,\n      #b06d8e);\n}\n.send:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.pop {\n  animation: pop 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n@keyframes pop {\n  from {\n    opacity: 0;\n    transform: translateY(10px) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .pop,\n  .msg {\n    animation: none;\n  }\n  .emoji button {\n    transition: none;\n  }\n}\n"] }]
  }], () => [], { lines: [{ type: Input, args: [{ isSignal: true, alias: "lines", required: true }] }], you: [{ type: Input, args: [{ isSignal: true, alias: "you", required: true }] }], seats: [{ type: Input, args: [{ isSignal: true, alias: "seats", required: true }] }], sending: [{ type: Input, args: [{ isSignal: true, alias: "sending", required: false }] }], wide: [{ type: Input, args: [{ isSignal: true, alias: "wide", required: false }] }], open: [{ type: Input, args: [{ isSignal: true, alias: "open", required: false }] }, { type: Output, args: ["openChange"] }], width: [{ type: Input, args: [{ isSignal: true, alias: "width", required: false }] }, { type: Output, args: ["widthChange"] }], text: [{ type: Input, args: [{ isSignal: true, alias: "text", required: false }] }, { type: Output, args: ["textChange"] }], send: [{ type: Output, args: ["send"] }], list: [{ type: ViewChild, args: ["list", { isSignal: true }] }], box: [{ type: ViewChild, args: ["box", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(XoChatComponent, { className: "XoChatComponent", filePath: "src/app/game/xo-chat.component.ts", lineNumber: 51 });
})();

// src/app/game/xo-musicbox.ts
var XoMusicBox = class _XoMusicBox {
  ctx = null;
  master = null;
  filter = null;
  timer = null;
  nextAt = 0;
  step = 0;
  melodyIdx = 4;
  volume = 0.5;
  muted = false;
  /** 72 bpm, eighth notes. */
  static STEP_S = 60 / 72 / 2;
  /** Dm9 · G13 · Cmaj9 · Am9, two bars each (MIDI note numbers). */
  static CHORDS = [
    [50, 53, 57, 60, 64],
    [43, 53, 59, 64, 69],
    [48, 52, 55, 59, 62],
    [45, 52, 55, 60, 64]
  ];
  /** C major pentatonic across two octaves, for the melody. */
  static SCALE = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93];
  /** Called when the browser stops or restarts the audio on its own (iOS: screen lock, a call, another app). */
  onSilenced = null;
  /** Playing means sound is actually coming out: the scheduler runs AND the audio context is running. */
  get playing() {
    return this.timer !== null && this.ctx?.state === "running";
  }
  async play() {
    try {
      if (!this.ctx) {
        const Ctor = window.AudioContext ?? window.webkitAudioContext;
        if (!Ctor) return false;
        this.ctx = new Ctor();
        this.filter = this.ctx.createBiquadFilter();
        this.filter.type = "lowpass";
        this.filter.frequency.value = 2600;
        this.master = this.ctx.createGain();
        this.master.gain.value = 0;
        const comp = this.ctx.createDynamicsCompressor();
        this.filter.connect(this.master).connect(comp).connect(this.ctx.destination);
        const ctx = this.ctx;
        ctx.onstatechange = () => {
          if (this.timer) this.onSilenced?.(ctx.state !== "running");
        };
        try {
          navigator.audioSession.type = "playback";
        } catch {
        }
      }
      if (this.ctx.state !== "running") await this.ctx.resume();
      if (this.timer) return true;
      this.applyGain(1.2);
      this.nextAt = this.ctx.currentTime + 0.08;
      this.timer = setInterval(() => this.schedule(), 90);
      this.schedule();
      return true;
    } catch {
      return false;
    }
  }
  pause() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
  }
  /** Wakes a context the browser suspended (call from a user gesture). */
  resume() {
    if (this.timer && this.ctx && this.ctx.state !== "running") void this.ctx.resume().catch(() => void 0);
  }
  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    this.applyGain(0.15);
  }
  setMuted(m) {
    this.muted = m;
    this.applyGain(0.15);
  }
  close() {
    this.pause();
    void this.ctx?.close().catch(() => void 0);
    this.ctx = null;
    this.master = null;
    this.filter = null;
  }
  applyGain(seconds) {
    if (!this.ctx || !this.master || !this.timer && seconds < 1) return;
    const target = this.muted ? 0 : this.volume * 0.32;
    this.master.gain.setTargetAtTime(target, this.ctx.currentTime, seconds / 3);
  }
  /** Look-ahead scheduler: books every eighth note that starts in the next 0.35 s. */
  schedule() {
    const ctx = this.ctx;
    if (!ctx) return;
    while (this.nextAt < ctx.currentTime + 0.35) {
      this.playStep(this.step, this.nextAt);
      this.nextAt += _XoMusicBox.STEP_S;
      this.step = (this.step + 1) % 64;
    }
  }
  playStep(step, t) {
    const chord = _XoMusicBox.CHORDS[Math.floor(step / 16)];
    const inBar = step % 8;
    if (step % 16 === 0) for (const n of chord.slice(1)) this.pad(n, t, _XoMusicBox.STEP_S * 16);
    if (inBar === 0 || inBar === 5) this.bass(chord[0] - 12, t, inBar === 0 ? 0.9 : 0.45);
    const onBeat = inBar % 2 === 0;
    if (Math.random() < (onBeat ? 0.62 : 0.28)) {
      const walk = [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
      this.melodyIdx = Math.max(0, Math.min(_XoMusicBox.SCALE.length - 1, this.melodyIdx + walk));
      this.bell(_XoMusicBox.SCALE[this.melodyIdx], t + (onBeat ? 0 : 0.03), onBeat ? 0.11 : 0.07);
    }
  }
  pad(midi, t, dur) {
    const ctx = this.ctx;
    for (const detune of [-6, 6]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.value = hz(midi);
      o.detune.value = detune;
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(0.028, t + 1.2);
      g.gain.setValueAtTime(0.028, t + dur - 1);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur + 0.8);
      o.connect(g).connect(this.filter);
      o.start(t);
      o.stop(t + dur + 0.9);
    }
  }
  bass(midi, t, len) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = hz(midi);
    g.gain.setValueAtTime(1e-4, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.04);
    g.gain.exponentialRampToValueAtTime(1e-4, t + len);
    o.connect(g).connect(this.filter);
    o.start(t);
    o.stop(t + len + 0.05);
  }
  /** A music-box tine: a sine with a quiet octave partial and a quick, soft decay. */
  bell(midi, t, level) {
    const ctx = this.ctx;
    for (const [mult, lvl, decay] of [[1, level, 1.1], [2, level * 0.25, 0.5]]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = hz(midi) * mult;
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(lvl, t + 8e-3);
      g.gain.exponentialRampToValueAtTime(1e-4, t + decay);
      o.connect(g).connect(this.filter);
      o.start(t);
      o.stop(t + decay + 0.05);
    }
  }
};
function hz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// src/app/game/xo-music.component.ts
var _c03 = ["frame"];
function XoMusicComponent_Conditional_0_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 17);
    \u0275\u0275text(1, "YouTube shows its small player while it plays (its rules). For music with nothing to see, pick Music box.");
    \u0275\u0275domElementEnd();
  }
}
function XoMusicComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 1)(1, "header", 3)(2, "b");
    \u0275\u0275text(3, "\u{1F3B5} Music");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "button", 4);
    \u0275\u0275domListener("click", function XoMusicComponent_Conditional_0_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closePanel.emit());
    });
    \u0275\u0275text(5, "\u2715");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "div", 5)(7, "button", 6);
    \u0275\u0275domListener("click", function XoMusicComponent_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pick("box"));
    });
    \u0275\u0275domElementStart(8, "span", 7);
    \u0275\u0275text(9, "\u{1F3BC}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "b");
    \u0275\u0275text(11, "Music box");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(12, "small");
    \u0275\u0275text(13, "soft lo-fi, just sound");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(14, "button", 6);
    \u0275\u0275domListener("click", function XoMusicComponent_Conditional_0_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pick("yt"));
    });
    \u0275\u0275domElementStart(15, "span", 7);
    \u0275\u0275text(16, "\u{1F4FB}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "b");
    \u0275\u0275text(18, "Lofi radio");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(19, "small");
    \u0275\u0275text(20, "YouTube, small player");
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(21, "div", 8)(22, "button", 9);
    \u0275\u0275domListener("click", function XoMusicComponent_Conditional_0_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.playPause());
    });
    \u0275\u0275text(23);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(24, "div", 10)(25, "span", 11);
    \u0275\u0275domElement(26, "i")(27, "i")(28, "i")(29, "i")(30, "i");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(31, "span", 12);
    \u0275\u0275text(32);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(33, "div", 13)(34, "button", 14);
    \u0275\u0275domListener("click", function XoMusicComponent_Conditional_0_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleMute());
    });
    \u0275\u0275text(35);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(36, "input", 15);
    \u0275\u0275domListener("input", function XoMusicComponent_Conditional_0_Template_input_input_36_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setVol($event.target.valueAsNumber));
    });
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(37, "span", 16);
    \u0275\u0275text(38);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(39, XoMusicComponent_Conditional_0_Conditional_39_Template, 2, 0, "p", 17);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275classProp("on", ctx_r1.src() === "box");
    \u0275\u0275attribute("aria-checked", ctx_r1.src() === "box");
    \u0275\u0275advance(7);
    \u0275\u0275classProp("on", ctx_r1.src() === "yt");
    \u0275\u0275attribute("aria-checked", ctx_r1.src() === "yt");
    \u0275\u0275advance(7);
    \u0275\u0275classProp("live", ctx_r1.playing());
    \u0275\u0275advance();
    \u0275\u0275domProperty("disabled", ctx_r1.src() === "yt" && ctx_r1.yt() === "loading");
    \u0275\u0275attribute("aria-label", ctx_r1.playing() ? "Pause" : "Play");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.playing() ? "\u275A\u275A" : "\u25B6");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.status());
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", ctx_r1.muted() ? "Unmute" : "Mute")("aria-pressed", ctx_r1.muted());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.muted() || ctx_r1.vol() === 0 ? "\u{1F507}" : "\u{1F50A}");
    \u0275\u0275advance();
    \u0275\u0275domProperty("value", ctx_r1.vol());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.muted() ? 0 : ctx_r1.vol());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.src() === "yt" ? 39 : -1);
  }
}
function XoMusicComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "aside", 18);
    \u0275\u0275domElement(1, "span", 19);
    \u0275\u0275domElementStart(2, "div", 20)(3, "span", 11);
    \u0275\u0275domElement(4, "i")(5, "i")(6, "i")(7, "i")(8, "i");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(9, "b");
    \u0275\u0275text(10, "lofi radio");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "button", 21);
    \u0275\u0275domListener("click", function XoMusicComponent_Conditional_1_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.radioRight.set(!ctx_r1.radioRight()));
    });
    \u0275\u0275text(12, "\u21C6");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(13, "button", 22);
    \u0275\u0275domListener("click", function XoMusicComponent_Conditional_1_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.ytClose());
    });
    \u0275\u0275text(14, "\u2715");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(15, "iframe", 23, 0);
    \u0275\u0275domListener("load", function XoMusicComponent_Conditional_1_Template_iframe_load_15_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFrameLoad());
    });
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(17, "div", 24)(18, "button", 25);
    \u0275\u0275domListener("click", function XoMusicComponent_Conditional_1_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.playPause());
    });
    \u0275\u0275text(19);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(20, "button", 14);
    \u0275\u0275domListener("click", function XoMusicComponent_Conditional_1_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleMute());
    });
    \u0275\u0275text(21);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(22, "input", 26);
    \u0275\u0275domListener("input", function XoMusicComponent_Conditional_1_Template_input_input_22_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setVol($event.target.valueAsNumber));
    });
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("live", ctx_r1.yt() === "playing")("right", ctx_r1.radioRight());
    \u0275\u0275advance(15);
    \u0275\u0275domProperty("src", ctx, \u0275\u0275sanitizeResourceUrl);
    \u0275\u0275advance(3);
    \u0275\u0275domProperty("disabled", ctx_r1.yt() === "loading");
    \u0275\u0275attribute("aria-label", ctx_r1.yt() === "playing" ? "Pause" : "Play");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.yt() === "playing" ? "\u275A\u275A" : "\u25B6");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r1.muted() ? "Unmute" : "Mute");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.muted() ? "\u{1F507}" : "\u{1F50A}");
    \u0275\u0275advance();
    \u0275\u0275domProperty("value", ctx_r1.vol());
  }
}
var VIDEO_ID = "hQYPtE0BzD8";
var YT_ORIGIN = "https://www.youtube-nocookie.com";
var PREFS_KEY = "xo:music";
var READY_TIMEOUT_MS = 9e3;
var XoMusicComponent = class _XoMusicComponent {
  panelOpen = input(false, ...ngDevMode ? [{ debugName: "panelOpen" }] : (
    /* istanbul ignore next */
    []
  ));
  closePanel = output();
  sanitizer = inject(DomSanitizer);
  zone = inject(NgZone);
  browser = isPlatformBrowser(inject(PLATFORM_ID));
  frame = viewChild("frame", ...ngDevMode ? [{ debugName: "frame" }] : (
    /* istanbul ignore next */
    []
  ));
  box = new XoMusicBox();
  src = signal("box", ...ngDevMode ? [{ debugName: "src" }] : (
    /* istanbul ignore next */
    []
  ));
  vol = signal(50, ...ngDevMode ? [{ debugName: "vol" }] : (
    /* istanbul ignore next */
    []
  ));
  muted = signal(false, ...ngDevMode ? [{ debugName: "muted" }] : (
    /* istanbul ignore next */
    []
  ));
  boxOn = signal(false, ...ngDevMode ? [{ debugName: "boxOn" }] : (
    /* istanbul ignore next */
    []
  ));
  boxFailed = signal(false, ...ngDevMode ? [{ debugName: "boxFailed" }] : (
    /* istanbul ignore next */
    []
  ));
  yt = signal("off", ...ngDevMode ? [{ debugName: "yt" }] : (
    /* istanbul ignore next */
    []
  ));
  ytUrl = signal(null, ...ngDevMode ? [{ debugName: "ytUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Something is playing (either source): the page animates its music button. */
  playing = computed(() => this.boxOn() || this.yt() === "playing", ...ngDevMode ? [{ debugName: "playing" }] : (
    /* istanbul ignore next */
    []
  ));
  ytReady = false;
  handshake = null;
  timeout = null;
  constructor() {
    if (!this.browser)
      return;
    const p = this.loadPrefs();
    this.src.set(p.src);
    this.vol.set(p.vol);
    this.muted.set(p.muted);
    this.box.setVolume(p.vol / 100);
    this.box.setMuted(p.muted);
    this.box.onSilenced = (silent) => this.zone.run(() => this.boxOn.set(!silent));
    const wake = () => this.box.resume();
    document.addEventListener("pointerup", wake, true);
    const onMessage = (e) => {
      const win = this.frame()?.nativeElement.contentWindow;
      if (!win || e.source !== win || e.origin !== YT_ORIGIN && e.origin !== "https://www.youtube.com")
        return;
      let data;
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      this.zone.run(() => this.onPlayer(data));
    };
    const onCsp = (e) => {
      if (this.ytUrl() && /youtube/.test(e.blockedURI))
        this.zone.run(() => this.ytUnavailable());
    };
    window.addEventListener("message", onMessage);
    document.addEventListener("securitypolicyviolation", onCsp);
    inject(DestroyRef).onDestroy(() => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("securitypolicyviolation", onCsp);
      document.removeEventListener("pointerup", wake, true);
      this.box.onSilenced = null;
      this.clearTimers();
      this.box.close();
    });
  }
  // ── controls (panel) ──
  pick(s) {
    if (s === this.src())
      return;
    const wasPlaying = this.playing();
    this.stopAll();
    this.src.set(s);
    this.savePrefs();
    if (wasPlaying)
      this.playPause();
  }
  playPause() {
    if (this.src() === "box") {
      if (this.boxOn()) {
        this.box.pause();
        this.boxOn.set(false);
        return;
      }
      void this.box.play().then((ok) => this.zone.run(() => {
        if (this.src() !== "box") {
          this.box.pause();
          return;
        }
        this.boxOn.set(ok);
        this.boxFailed.set(!ok);
      }));
      return;
    }
    switch (this.yt()) {
      case "off":
        this.ytLoad();
        break;
      case "playing":
        this.ytCommand("pauseVideo");
        this.yt.set("paused");
        break;
      case "paused":
        this.ytCommand("playVideo");
        break;
      // "playing" only when the player reports it (phones may refuse)
      case "unavailable":
        this.ytLoad();
        break;
      // try again
      default:
        break;
    }
  }
  toggleMute() {
    this.muted.update((m) => !m);
    this.box.setMuted(this.muted());
    this.ytCommand(this.muted() ? "mute" : "unMute");
    this.savePrefs();
  }
  setVol(v) {
    if (!Number.isFinite(v))
      return;
    this.vol.set(Math.max(0, Math.min(100, Math.round(v))));
    this.box.setVolume(this.vol() / 100);
    this.ytCommand("setVolume", [this.vol()]);
    if (this.muted() && this.vol() > 0) {
      this.muted.set(false);
      this.box.setMuted(false);
      this.ytCommand("unMute");
    }
    this.savePrefs();
  }
  stopAll() {
    this.box.pause();
    this.boxOn.set(false);
    this.ytClose();
  }
  status() {
    if (this.src() === "box")
      return this.boxFailed() ? "Sound is not available here" : this.boxOn() ? "Playing \xB7 music box" : "Ready";
    switch (this.yt()) {
      case "playing":
        return "Playing \xB7 lofi radio";
      case "paused":
        return "Paused";
      case "loading":
        return "Tuning in\u2026";
      case "unavailable":
        return "music unavailable";
      default:
        return "Ready";
    }
  }
  // ── YouTube embed ──
  ytClose() {
    this.clearTimers();
    this.ytReady = false;
    this.ytUrl.set(null);
    this.yt.set("off");
  }
  /** The radio card can sit in either bottom corner, so it never has to cover the board's cells. */
  radioRight = signal(false, ...ngDevMode ? [{ debugName: "radioRight" }] : (
    /* istanbul ignore next */
    []
  ));
  onFrameLoad() {
    if (!this.ytUrl() || this.ytReady)
      return;
    const say = () => this.post({ event: "listening", id: "xo-music", channel: "widget" });
    say();
    if (this.handshake)
      clearInterval(this.handshake);
    this.handshake = setInterval(say, 300);
  }
  ytLoad() {
    const origin = encodeURIComponent(location.origin);
    const url = `${YT_ORIGIN}/embed/${VIDEO_ID}?enablejsapi=1&autoplay=1&loop=1&playlist=${VIDEO_ID}&playsinline=1&rel=0&modestbranding=1&origin=${origin}`;
    this.ytReady = false;
    this.yt.set("loading");
    this.ytUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(url));
    this.clearTimers();
    this.timeout = setTimeout(() => {
      if (!this.ytReady)
        this.zone.run(() => this.ytUnavailable());
    }, READY_TIMEOUT_MS);
  }
  onPlayer(data) {
    if (!data || typeof data.event !== "string")
      return;
    if (data.event === "onError") {
      this.ytUnavailable();
      return;
    }
    if (!this.ytReady && (data.event === "onReady" || data.event === "initialDelivery" || data.event === "infoDelivery")) {
      this.ytReady = true;
      this.clearTimers();
      this.ytCommand("setVolume", [this.vol()]);
      this.ytCommand(this.muted() ? "mute" : "unMute");
      this.ytCommand("playVideo");
      this.yt.set("paused");
    }
    const ps = data.info?.playerState ?? (data.event === "onStateChange" ? data.info : void 0);
    if (this.ytReady && ps === 1 && this.yt() !== "playing")
      this.yt.set("playing");
    if (this.ytReady && ps === 2 && this.yt() !== "paused")
      this.yt.set("paused");
  }
  ytUnavailable() {
    this.clearTimers();
    this.ytReady = false;
    this.ytUrl.set(null);
    this.yt.set("unavailable");
  }
  ytCommand(func, args = []) {
    if (this.ytReady)
      this.post({ event: "command", func, args, id: "xo-music", channel: "widget" });
  }
  post(msg) {
    this.frame()?.nativeElement.contentWindow?.postMessage(JSON.stringify(msg), YT_ORIGIN);
  }
  clearTimers() {
    if (this.handshake) {
      clearInterval(this.handshake);
      this.handshake = null;
    }
    if (this.timeout) {
      clearTimeout(this.timeout);
      this.timeout = null;
    }
  }
  loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS_KEY) ?? "null");
      return {
        src: p?.src === "yt" ? "yt" : "box",
        vol: Number.isFinite(p?.vol) ? Math.max(0, Math.min(100, p.vol)) : 50,
        muted: p?.muted === true
      };
    } catch {
      return { src: "box", vol: 50, muted: false };
    }
  }
  savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ src: this.src(), vol: this.vol(), muted: this.muted() }));
    } catch {
    }
  }
  static \u0275fac = function XoMusicComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _XoMusicComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _XoMusicComponent, selectors: [["app-xo-music"]], viewQuery: function XoMusicComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.frame, _c03, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { panelOpen: [1, "panelOpen"] }, outputs: { closePanel: "closePanel" }, decls: 2, vars: 2, consts: [["frame", ""], ["role", "dialog", "aria-label", "Music", 1, "xo-pop", "music-pop"], ["aria-label", "Lofi radio", 1, "radio", 3, "live", "right"], [1, "pop-head"], ["type", "button", "aria-label", "Close", 1, "x", 3, "click"], ["role", "radiogroup", "aria-label", "Music source", 1, "src"], ["type", "button", "role", "radio", 3, "click"], [1, "ico"], [1, "deck"], ["type", "button", 1, "big", 3, "click", "disabled"], [1, "meta"], ["aria-hidden", "true", 1, "eq"], [1, "st"], [1, "vol"], ["type", "button", 1, "mini", 3, "click"], ["type", "range", "min", "0", "max", "100", "step", "1", "aria-label", "Volume", 3, "input", "value"], [1, "num"], [1, "note"], ["aria-label", "Lofi radio", 1, "radio"], ["aria-hidden", "true", 1, "antenna"], [1, "radio-top"], ["type", "button", "aria-label", "Move the radio to the other corner", "title", "Move", 1, "x", 3, "click"], ["type", "button", "aria-label", "Stop the radio", "title", "Stop", 1, "x", 3, "click"], ["width", "200", "height", "200", "title", "Lofi radio (YouTube)", "allow", "autoplay; encrypted-media", "referrerpolicy", "strict-origin-when-cross-origin", 3, "load", "src"], [1, "radio-ctl"], ["type", "button", 1, "mini", 3, "click", "disabled"], ["type", "range", "min", "0", "max", "100", "step", "1", "aria-label", "Radio volume", 3, "input", "value"]], template: function XoMusicComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, XoMusicComponent_Conditional_0_Template, 40, 18, "div", 1);
      \u0275\u0275conditionalCreate(1, XoMusicComponent_Conditional_1_Template, 23, 11, "aside", 2);
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275conditional(ctx.panelOpen() ? 0 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_1_0 = ctx.ytUrl()) ? 1 : -1, tmp_1_0);
    }
  }, styles: ['\n[_nghost-%COMP%] {\n  display: contents;\n}\n.xo-pop[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 32;\n  left: calc((100vw - var(--chat-space, 0px)) / 2);\n  bottom: calc(var(--dock-h, 64px) + 10px);\n  transform: translateX(-50%);\n  width: min(360px, calc(100vw - 16px));\n  max-height: min(62dvh, 520px);\n  overflow: auto;\n  box-sizing: border-box;\n  padding: 14px;\n  border-radius: 20px;\n  background: var(--panel-solid, #1a2046);\n  color: var(--ink, #e6e9f2);\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  box-shadow: 0 18px 44px rgba(4, 8, 30, 0.55);\n  display: grid;\n  gap: 12px;\n  animation: _ngcontent-%COMP%_up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n@keyframes _ngcontent-%COMP%_up {\n  from {\n    opacity: 0;\n    transform: translate(-50%, 12px);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, 0);\n  }\n}\n.pop-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.x[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 9px;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  cursor: pointer;\n  background: var(--panel-2, #232a58);\n  color: var(--ink, #e6e9f2);\n  font: inherit;\n  font-size: 13px;\n}\n.src[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.src[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font: inherit;\n  display: grid;\n  justify-items: start;\n  gap: 1px;\n  padding: 10px 12px;\n  border-radius: 14px;\n  text-align: left;\n  cursor: pointer;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  background: var(--panel-2, #232a58);\n  color: var(--ink, #e6e9f2);\n}\n.src[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%] {\n  border-color: var(--accent, #8b7cf6);\n  box-shadow: inset 0 0 0 1px var(--accent, #8b7cf6);\n}\n.src[_ngcontent-%COMP%]   .ico[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.src[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted, #9aa3c2);\n  font-size: 11px;\n}\n.deck[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px;\n  border-radius: 16px;\n  background: rgba(35, 42, 88, 0.6);\n}\n.big[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  flex: none;\n  border-radius: 50%;\n  border: 0;\n  cursor: pointer;\n  font-size: 18px;\n  color: #f4eefc;\n  background:\n    linear-gradient(\n      135deg,\n      #6d5fd6,\n      #b06d8e);\n  box-shadow: 0 8px 20px rgba(109, 95, 214, 0.35);\n}\n.big[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.meta[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 6px;\n  min-width: 0;\n}\n.st[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 14px;\n}\n.eq[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: flex-end;\n  gap: 3px;\n  height: 16px;\n}\n.eq[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 4px;\n  height: 4px;\n  border-radius: 2px;\n  background: var(--gold, #f2d27a);\n  opacity: 0.5;\n}\n.live[_ngcontent-%COMP%]   .eq[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  opacity: 1;\n  animation: _ngcontent-%COMP%_eq 1.1s ease-in-out infinite;\n}\n.live[_ngcontent-%COMP%]   .eq[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: -0.3s;\n}\n.live[_ngcontent-%COMP%]   .eq[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: -0.7s;\n}\n.live[_ngcontent-%COMP%]   .eq[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(4) {\n  animation-delay: -0.15s;\n}\n.live[_ngcontent-%COMP%]   .eq[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(5) {\n  animation-delay: -0.5s;\n}\n@keyframes _ngcontent-%COMP%_eq {\n  0%, 100% {\n    height: 4px;\n  }\n  50% {\n    height: 16px;\n  }\n}\n.vol[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.vol[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  accent-color: var(--accent, #8b7cf6);\n}\n.num[_ngcontent-%COMP%] {\n  width: 28px;\n  text-align: right;\n  color: var(--muted, #9aa3c2);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n.mini[_ngcontent-%COMP%] {\n  font: inherit;\n  font-size: 13px;\n  width: 32px;\n  height: 30px;\n  flex: none;\n  border-radius: 9px;\n  cursor: pointer;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  background: var(--panel-2, #232a58);\n  color: var(--ink, #e6e9f2);\n}\n.mini[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.note[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--muted, #9aa3c2);\n}\n.radio[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 6;\n  left: 10px;\n  bottom: calc(var(--dock-h, 64px) + 10px);\n  width: 224px;\n  box-sizing: border-box;\n  padding: 10px 12px 12px;\n  border-radius: 22px;\n  display: grid;\n  gap: 8px;\n  justify-items: center;\n  background:\n    linear-gradient(\n      160deg,\n      #4a3a6e,\n      #2c2552 60%,\n      #241f45);\n  border: 2px solid rgba(242, 210, 122, 0.35);\n  box-shadow: 0 16px 36px rgba(4, 8, 30, 0.55), inset 0 2px 0 rgba(255, 255, 255, 0.08);\n  animation: _ngcontent-%COMP%_rise 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n@keyframes _ngcontent-%COMP%_rise {\n  from {\n    opacity: 0;\n    transform: translateY(14px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.antenna[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -26px;\n  right: 34px;\n  width: 3px;\n  height: 30px;\n  border-radius: 2px;\n  background: #9f8fc9;\n  transform: rotate(18deg);\n}\n.antenna[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: -5px;\n  left: -3.5px;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--gold, #f2d27a);\n}\n.radio-top[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.radio-top[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 12px;\n  letter-spacing: 1.5px;\n  text-transform: uppercase;\n  color: #e8dcf6;\n}\n.radio.right[_ngcontent-%COMP%] {\n  left: auto;\n  right: calc(var(--chat-space, 0px) + 10px);\n}\n.radio[_ngcontent-%COMP%]   iframe[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 200px;\n  border: 0;\n  border-radius: 14px;\n  display: block;\n  background: #0b0f2a;\n}\n.radio-ctl[_ngcontent-%COMP%] {\n  width: 200px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.radio-ctl[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  accent-color: var(--gold, #f2d27a);\n}\n@media (max-width: 900px) {\n  .radio[_ngcontent-%COMP%], \n   .radio.right[_ngcontent-%COMP%] {\n    left: 8px;\n    right: 8px;\n    width: auto;\n    max-width: 520px;\n    margin: 0 auto;\n    bottom: calc(var(--dock-h, 64px) + 8px);\n    padding: 8px;\n    grid-template-columns: 200px minmax(0, 1fr);\n    grid-template-rows: auto 1fr;\n    gap: 8px 10px;\n    justify-items: stretch;\n    align-items: start;\n    border-radius: 18px;\n  }\n  .radio[_ngcontent-%COMP%]   iframe[_ngcontent-%COMP%] {\n    grid-column: 1;\n    grid-row: 1 / span 2;\n  }\n  .radio-top[_ngcontent-%COMP%] {\n    grid-column: 2;\n    flex-wrap: wrap;\n    gap: 6px;\n  }\n  .radio-ctl[_ngcontent-%COMP%] {\n    grid-column: 2;\n    width: auto;\n    flex-wrap: wrap;\n  }\n  .radio-top[_ngcontent-%COMP%]   .x[_ngcontent-%COMP%]:first-of-type {\n    display: none;\n  }\n  .antenna[_ngcontent-%COMP%] {\n    right: 24px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .xo-pop[_ngcontent-%COMP%], \n   .radio[_ngcontent-%COMP%], \n   .live[_ngcontent-%COMP%]   .eq[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}'], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(XoMusicComponent, [{
    type: Component,
    args: [{ selector: "app-xo-music", changeDetection: ChangeDetectionStrategy.OnPush, template: `<!-- PLAY-TTT music: the drop-up panel (when the page opens it) and, for the YouTube source, the little radio. -->
@if (panelOpen()) {
  <div class="xo-pop music-pop" role="dialog" aria-label="Music">
    <header class="pop-head"><b>\u{1F3B5} Music</b><button type="button" class="x" (click)="closePanel.emit()" aria-label="Close">\u2715</button></header>

    <div class="src" role="radiogroup" aria-label="Music source">
      <button type="button" role="radio" [attr.aria-checked]="src() === 'box'" [class.on]="src() === 'box'" (click)="pick('box')">
        <span class="ico">\u{1F3BC}</span><b>Music box</b><small>soft lo-fi, just sound</small>
      </button>
      <button type="button" role="radio" [attr.aria-checked]="src() === 'yt'" [class.on]="src() === 'yt'" (click)="pick('yt')">
        <span class="ico">\u{1F4FB}</span><b>Lofi radio</b><small>YouTube, small player</small>
      </button>
    </div>

    <div class="deck" [class.live]="playing()">
      <button type="button" class="big" (click)="playPause()" [disabled]="src() === 'yt' && yt() === 'loading'"
              [attr.aria-label]="playing() ? 'Pause' : 'Play'">{{ playing() ? '\u275A\u275A' : '\u25B6' }}</button>
      <div class="meta">
        <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
        <span class="st">{{ status() }}</span>
      </div>
    </div>

    <div class="vol">
      <button type="button" class="mini" (click)="toggleMute()" [attr.aria-label]="muted() ? 'Unmute' : 'Mute'"
              [attr.aria-pressed]="muted()">{{ muted() || vol() === 0 ? '\u{1F507}' : '\u{1F50A}' }}</button>
      <input type="range" min="0" max="100" step="1" [value]="vol()" (input)="setVol($any($event.target).valueAsNumber)" aria-label="Volume" />
      <span class="num">{{ muted() ? 0 : vol() }}</span>
    </div>
    @if (src() === 'yt') {
      <p class="note">YouTube shows its small player while it plays (its rules). For music with nothing to see, pick Music box.</p>
    }
  </div>
}

@if (ytUrl(); as url) {
  <aside class="radio" [class.live]="yt() === 'playing'" [class.right]="radioRight()" aria-label="Lofi radio">
    <span class="antenna" aria-hidden="true"></span>
    <div class="radio-top">
      <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
      <b>lofi radio</b>
      <button type="button" class="x" (click)="radioRight.set(!radioRight())" aria-label="Move the radio to the other corner" title="Move">\u21C6</button>
      <button type="button" class="x" (click)="ytClose()" aria-label="Stop the radio" title="Stop">\u2715</button>
    </div>
    <iframe #frame [src]="url" width="200" height="200" title="Lofi radio (YouTube)"
            allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" (load)="onFrameLoad()"></iframe>
    <div class="radio-ctl">
      <button type="button" class="mini" (click)="playPause()" [disabled]="yt() === 'loading'"
              [attr.aria-label]="yt() === 'playing' ? 'Pause' : 'Play'">{{ yt() === 'playing' ? '\u275A\u275A' : '\u25B6' }}</button>
      <button type="button" class="mini" (click)="toggleMute()" [attr.aria-label]="muted() ? 'Unmute' : 'Mute'">{{ muted() ? '\u{1F507}' : '\u{1F50A}' }}</button>
      <input type="range" min="0" max="100" step="1" [value]="vol()" (input)="setVol($any($event.target).valueAsNumber)" aria-label="Radio volume" />
    </div>
  </aside>
}
`, styles: ['/* src/app/game/xo-music.component.css */\n:host {\n  display: contents;\n}\n.xo-pop {\n  position: fixed;\n  z-index: 32;\n  left: calc((100vw - var(--chat-space, 0px)) / 2);\n  bottom: calc(var(--dock-h, 64px) + 10px);\n  transform: translateX(-50%);\n  width: min(360px, calc(100vw - 16px));\n  max-height: min(62dvh, 520px);\n  overflow: auto;\n  box-sizing: border-box;\n  padding: 14px;\n  border-radius: 20px;\n  background: var(--panel-solid, #1a2046);\n  color: var(--ink, #e6e9f2);\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  box-shadow: 0 18px 44px rgba(4, 8, 30, 0.55);\n  display: grid;\n  gap: 12px;\n  animation: up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n@keyframes up {\n  from {\n    opacity: 0;\n    transform: translate(-50%, 12px);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, 0);\n  }\n}\n.pop-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.x {\n  width: 30px;\n  height: 30px;\n  border-radius: 9px;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  cursor: pointer;\n  background: var(--panel-2, #232a58);\n  color: var(--ink, #e6e9f2);\n  font: inherit;\n  font-size: 13px;\n}\n.src {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.src button {\n  font: inherit;\n  display: grid;\n  justify-items: start;\n  gap: 1px;\n  padding: 10px 12px;\n  border-radius: 14px;\n  text-align: left;\n  cursor: pointer;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  background: var(--panel-2, #232a58);\n  color: var(--ink, #e6e9f2);\n}\n.src button.on {\n  border-color: var(--accent, #8b7cf6);\n  box-shadow: inset 0 0 0 1px var(--accent, #8b7cf6);\n}\n.src .ico {\n  font-size: 20px;\n}\n.src small {\n  color: var(--muted, #9aa3c2);\n  font-size: 11px;\n}\n.deck {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px;\n  border-radius: 16px;\n  background: rgba(35, 42, 88, 0.6);\n}\n.big {\n  width: 52px;\n  height: 52px;\n  flex: none;\n  border-radius: 50%;\n  border: 0;\n  cursor: pointer;\n  font-size: 18px;\n  color: #f4eefc;\n  background:\n    linear-gradient(\n      135deg,\n      #6d5fd6,\n      #b06d8e);\n  box-shadow: 0 8px 20px rgba(109, 95, 214, 0.35);\n}\n.big:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.meta {\n  display: grid;\n  gap: 6px;\n  min-width: 0;\n}\n.st {\n  font-weight: 700;\n  font-size: 14px;\n}\n.eq {\n  display: inline-flex;\n  align-items: flex-end;\n  gap: 3px;\n  height: 16px;\n}\n.eq i {\n  width: 4px;\n  height: 4px;\n  border-radius: 2px;\n  background: var(--gold, #f2d27a);\n  opacity: 0.5;\n}\n.live .eq i {\n  opacity: 1;\n  animation: eq 1.1s ease-in-out infinite;\n}\n.live .eq i:nth-child(2) {\n  animation-delay: -0.3s;\n}\n.live .eq i:nth-child(3) {\n  animation-delay: -0.7s;\n}\n.live .eq i:nth-child(4) {\n  animation-delay: -0.15s;\n}\n.live .eq i:nth-child(5) {\n  animation-delay: -0.5s;\n}\n@keyframes eq {\n  0%, 100% {\n    height: 4px;\n  }\n  50% {\n    height: 16px;\n  }\n}\n.vol {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.vol input {\n  flex: 1;\n  min-width: 0;\n  accent-color: var(--accent, #8b7cf6);\n}\n.num {\n  width: 28px;\n  text-align: right;\n  color: var(--muted, #9aa3c2);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n.mini {\n  font: inherit;\n  font-size: 13px;\n  width: 32px;\n  height: 30px;\n  flex: none;\n  border-radius: 9px;\n  cursor: pointer;\n  border: 1px solid var(--line, rgba(150, 160, 225, 0.2));\n  background: var(--panel-2, #232a58);\n  color: var(--ink, #e6e9f2);\n}\n.mini:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.note {\n  margin: 0;\n  font-size: 12px;\n  color: var(--muted, #9aa3c2);\n}\n.radio {\n  position: fixed;\n  z-index: 6;\n  left: 10px;\n  bottom: calc(var(--dock-h, 64px) + 10px);\n  width: 224px;\n  box-sizing: border-box;\n  padding: 10px 12px 12px;\n  border-radius: 22px;\n  display: grid;\n  gap: 8px;\n  justify-items: center;\n  background:\n    linear-gradient(\n      160deg,\n      #4a3a6e,\n      #2c2552 60%,\n      #241f45);\n  border: 2px solid rgba(242, 210, 122, 0.35);\n  box-shadow: 0 16px 36px rgba(4, 8, 30, 0.55), inset 0 2px 0 rgba(255, 255, 255, 0.08);\n  animation: rise 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n@keyframes rise {\n  from {\n    opacity: 0;\n    transform: translateY(14px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.antenna {\n  position: absolute;\n  top: -26px;\n  right: 34px;\n  width: 3px;\n  height: 30px;\n  border-radius: 2px;\n  background: #9f8fc9;\n  transform: rotate(18deg);\n}\n.antenna::after {\n  content: "";\n  position: absolute;\n  top: -5px;\n  left: -3.5px;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--gold, #f2d27a);\n}\n.radio-top {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.radio-top b {\n  flex: 1;\n  font-size: 12px;\n  letter-spacing: 1.5px;\n  text-transform: uppercase;\n  color: #e8dcf6;\n}\n.radio.right {\n  left: auto;\n  right: calc(var(--chat-space, 0px) + 10px);\n}\n.radio iframe {\n  width: 200px;\n  height: 200px;\n  border: 0;\n  border-radius: 14px;\n  display: block;\n  background: #0b0f2a;\n}\n.radio-ctl {\n  width: 200px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.radio-ctl input {\n  flex: 1;\n  min-width: 0;\n  accent-color: var(--gold, #f2d27a);\n}\n@media (max-width: 900px) {\n  .radio,\n  .radio.right {\n    left: 8px;\n    right: 8px;\n    width: auto;\n    max-width: 520px;\n    margin: 0 auto;\n    bottom: calc(var(--dock-h, 64px) + 8px);\n    padding: 8px;\n    grid-template-columns: 200px minmax(0, 1fr);\n    grid-template-rows: auto 1fr;\n    gap: 8px 10px;\n    justify-items: stretch;\n    align-items: start;\n    border-radius: 18px;\n  }\n  .radio iframe {\n    grid-column: 1;\n    grid-row: 1 / span 2;\n  }\n  .radio-top {\n    grid-column: 2;\n    flex-wrap: wrap;\n    gap: 6px;\n  }\n  .radio-ctl {\n    grid-column: 2;\n    width: auto;\n    flex-wrap: wrap;\n  }\n  .radio-top .x:first-of-type {\n    display: none;\n  }\n  .antenna {\n    right: 24px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .xo-pop,\n  .radio,\n  .live .eq i {\n    animation: none;\n  }\n}\n'] }]
  }], () => [], { panelOpen: [{ type: Input, args: [{ isSignal: true, alias: "panelOpen", required: false }] }], closePanel: [{ type: Output, args: ["closePanel"] }], frame: [{ type: ViewChild, args: ["frame", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(XoMusicComponent, { className: "XoMusicComponent", filePath: "src/app/game/xo-music.component.ts", lineNumber: 32 });
})();

// src/app/game/xo-sound.ts
var XoSound = class {
  ctx = null;
  unlock() {
    try {
      const Ctor = window.AudioContext ?? window.webkitAudioContext;
      if (!Ctor) return;
      this.ctx ??= new Ctor();
      if (this.ctx.state !== "running") void this.ctx.resume().catch(() => void 0);
    } catch {
    }
  }
  /** Two quiet sine notes, ~0.25 s in all, gentle attack and release. */
  plip() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    for (const [freq, at] of [[660, 0], [880, 0.09]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t + at);
      gain.gain.setValueAtTime(1e-4, t + at);
      gain.gain.exponentialRampToValueAtTime(0.06, t + at + 0.015);
      gain.gain.exponentialRampToValueAtTime(1e-4, t + at + 0.16);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t + at);
      osc.stop(t + at + 0.18);
    }
  }
};
var xoSound = new XoSound();

// src/app/game/xo-game.page.ts
var _c04 = () => ({ shape: "x", color: "#ff5a6e" });
var _c13 = () => ({ shape: "balloon", color: "#4fc3f7" });
var _c22 = (a0, a1) => ({ shape: a0, color: a1, anim: true });
var _c32 = (a0, a1) => ({ shape: a0, color: a1 });
var _forTrack03 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.i;
var _forTrack3 = ($index, $item) => $item.round;
function XoGamePage_ng_template_0_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 54)(1, "path", 55)(2, "path", 56);
  }
}
function XoGamePage_ng_template_0_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle", 57)(1, "path", 58);
  }
}
function XoGamePage_ng_template_0_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle", 59)(1, "circle", 60)(2, "circle", 61)(3, "path", 62)(4, "ellipse", 63);
  }
}
function XoGamePage_ng_template_0_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle", 59)(1, "path", 64)(2, "path", 65)(3, "path", 66)(4, "ellipse", 63);
  }
}
function XoGamePage_ng_template_0_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 67)(1, "path", 68)(2, "path", 69)(3, "ellipse", 70);
  }
}
function XoGamePage_ng_template_0_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 71)(1, "ellipse", 72);
  }
}
function XoGamePage_ng_template_0_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 73)(1, "ellipse", 74);
  }
}
function XoGamePage_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 53);
    \u0275\u0275conditionalCreate(1, XoGamePage_ng_template_0_Case_1_Template, 3, 0)(2, XoGamePage_ng_template_0_Case_2_Template, 2, 0)(3, XoGamePage_ng_template_0_Case_3_Template, 5, 0)(4, XoGamePage_ng_template_0_Case_4_Template, 5, 0)(5, XoGamePage_ng_template_0_Case_5_Template, 4, 0)(6, XoGamePage_ng_template_0_Case_6_Template, 2, 0)(7, XoGamePage_ng_template_0_Case_7_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_9_0;
    const shape_r1 = ctx.shape;
    const color_r2 = ctx.color;
    const anim_r3 = ctx.anim;
    \u0275\u0275styleProp("--pc", color_r2);
    \u0275\u0275classProp("anim", anim_r3);
    \u0275\u0275attribute("data-shape", shape_r1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = shape_r1) === "x" ? 1 : tmp_9_0 === "o" ? 2 : tmp_9_0 === "smile" ? 3 : tmp_9_0 === "xsmile" ? 4 : tmp_9_0 === "balloon" ? 5 : tmp_9_0 === "star" ? 6 : tmp_9_0 === "heart" ? 7 : -1);
  }
}
function XoGamePage_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 75);
    \u0275\u0275listener("click", function XoGamePage_ng_template_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleBat());
    });
    \u0275\u0275element(1, "span", 76);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "\u{1F987} Bat ");
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5, "click it to wake or nap \xB7 drag it anywhere");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "button", 75);
    \u0275\u0275listener("click", function XoGamePage_ng_template_2_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleSound());
    });
    \u0275\u0275element(7, "span", 76);
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9, "\u{1F514} Move sound ");
    \u0275\u0275elementStart(10, "small");
    \u0275\u0275text(11, "a soft chime when your friend moves");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275classProp("on", ctx_r4.batMode());
    \u0275\u0275attribute("aria-checked", ctx_r4.batMode());
    \u0275\u0275advance(6);
    \u0275\u0275classProp("on", ctx_r4.soundOn());
    \u0275\u0275attribute("aria-checked", ctx_r4.soundOn());
  }
}
function XoGamePage_Conditional_53_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 85)(1, "span");
    \u0275\u0275text(2, "Your name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 97);
    \u0275\u0275listener("input", function XoGamePage_Conditional_53_Conditional_24_Template_input_input_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.name.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r4.name());
  }
}
function XoGamePage_Conditional_53_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 86)(1, "label", 85)(2, "span");
    \u0275\u0275text(3, "Player 1 ");
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5, "(goes first)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "input", 97);
    \u0275\u0275listener("input", function XoGamePage_Conditional_53_Conditional_25_Template_input_input_6_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.name.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "label", 85)(8, "span");
    \u0275\u0275text(9, "Player 2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 98);
    \u0275\u0275listener("input", function XoGamePage_Conditional_53_Conditional_25_Template_input_input_10_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.name2.set($event.target.value));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275property("value", ctx_r4.name());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r4.name2());
  }
}
function XoGamePage_Conditional_53_For_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 89);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_For_31_Template_button_click_0_listener() {
      const p_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.pickPreset(p_r10));
    });
    \u0275\u0275elementStart(1, "b");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "small");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r10 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("on", ctx_r4.isPreset(p_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r10.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", p_r10.rows, "\xD7", p_r10.cols, " \xB7 ", p_r10.win);
  }
}
function XoGamePage_Conditional_53_For_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 89);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_For_47_Template_button_click_0_listener() {
      const m_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.moveMinutes.set(m_r12));
    });
    \u0275\u0275elementStart(1, "b");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "small");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r12 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("on", ctx_r4.moveMinutes() === m_r12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", m_r12, " min");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r12 === 2 ? "default" : "per move");
  }
}
function XoGamePage_Conditional_53_Conditional_60_For_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 111);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Conditional_60_For_34_Template_button_click_0_listener() {
      const t_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.setLobbyTheme(t_r15.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r15 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("on", ctx_r4.lobbyTheme() === t_r15.id);
    \u0275\u0275attribute("data-t", t_r15.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r15.label);
  }
}
function XoGamePage_Conditional_53_Conditional_60_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 85)(1, "span");
    \u0275\u0275text(2, "Passcode ");
    \u0275\u0275elementStart(3, "small");
    \u0275\u0275text(4, "(optional, 6+ characters \u2014 we make one if empty)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "input", 112);
    \u0275\u0275listener("input", function XoGamePage_Conditional_53_Conditional_60_Conditional_37_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.passcode.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r4.passcode());
  }
}
function XoGamePage_Conditional_53_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 94)(1, "div", 99)(2, "div", 100)(3, "span");
    \u0275\u0275text(4, "Rows");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 101);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Conditional_60_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.step("rows", -1));
    });
    \u0275\u0275text(6, "\u2212");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "output");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 102);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Conditional_60_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.step("rows", 1));
    });
    \u0275\u0275text(10, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 100)(12, "span");
    \u0275\u0275text(13, "Columns");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 103);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Conditional_60_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.step("cols", -1));
    });
    \u0275\u0275text(15, "\u2212");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "output");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 104);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Conditional_60_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.step("cols", 1));
    });
    \u0275\u0275text(19, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 100)(21, "span");
    \u0275\u0275text(22, "To win");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 105);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Conditional_60_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.step("win", -1));
    });
    \u0275\u0275text(24, "\u2212");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "output");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 106);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Conditional_60_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.step("win", 1));
    });
    \u0275\u0275text(28, "+");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 85)(30, "span");
    \u0275\u0275text(31, "Background");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 107);
    \u0275\u0275repeaterCreate(33, XoGamePage_Conditional_53_Conditional_60_For_34_Template, 2, 4, "button", 108, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 109);
    \u0275\u0275elementContainer(36, 110);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(37, XoGamePage_Conditional_53_Conditional_60_Conditional_37_Template, 6, 1, "label", 85);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    const switchesTpl_r17 = \u0275\u0275reference(3);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r4.rows());
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r4.cols());
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r4.win());
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r4.themes);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngTemplateOutlet", switchesTpl_r17);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.mode() === "online" ? 37 : -1);
  }
}
function XoGamePage_Conditional_53_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 95);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.error());
  }
}
function XoGamePage_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "header", 77)(1, "span", 78)(2, "i");
    \u0275\u0275elementContainer(3, 79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "i", 80);
    \u0275\u0275elementContainer(5, 79);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "h1");
    \u0275\u0275text(7, "Gomoku");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "section", 81)(9, "div", 82)(10, "button", 83);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.setMode("online"));
    });
    \u0275\u0275elementStart(11, "span", 84);
    \u0275\u0275text(12, "\u{1F310}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "b");
    \u0275\u0275text(14, "Online");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "small");
    \u0275\u0275text(16, "with a friend far away");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 83);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.setMode("local"));
    });
    \u0275\u0275elementStart(18, "span", 84);
    \u0275\u0275text(19, "\u{1F4BB}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "b");
    \u0275\u0275text(21, "Same computer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "small");
    \u0275\u0275text(23, "take turns on this screen");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(24, XoGamePage_Conditional_53_Conditional_24_Template, 4, 1, "label", 85)(25, XoGamePage_Conditional_53_Conditional_25_Template, 11, 2, "div", 86);
    \u0275\u0275elementStart(26, "div", 85)(27, "span");
    \u0275\u0275text(28, "Board");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 87);
    \u0275\u0275repeaterCreate(30, XoGamePage_Conditional_53_For_31_Template, 5, 6, "button", 88, _forTrack03);
    \u0275\u0275elementStart(32, "button", 89);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      ctx_r4.custom.set(true);
      return \u0275\u0275resetView(ctx_r4.menu.set("options"));
    });
    \u0275\u0275elementStart(33, "b");
    \u0275\u0275text(34, "Custom");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "small");
    \u0275\u0275text(36, "your rules");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "p", 90);
    \u0275\u0275text(38);
    \u0275\u0275elementStart(39, "b");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275text(41, " in a row");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 85)(43, "span");
    \u0275\u0275text(44, "Time for one move");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 87);
    \u0275\u0275repeaterCreate(46, XoGamePage_Conditional_53_For_47_Template, 5, 4, "button", 88, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "p", 90);
    \u0275\u0275text(49, "Each player has their own clock. It runs on your turn. At ");
    \u0275\u0275elementStart(50, "b");
    \u0275\u0275text(51, "0:00");
    \u0275\u0275elementEnd();
    \u0275\u0275text(52, " you lose. Pause only if you both agree.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 91)(54, "button", 92);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleMenu("options"));
    });
    \u0275\u0275text(55, " \u2699\uFE0F Options ");
    \u0275\u0275elementStart(56, "small");
    \u0275\u0275text(57, "rules \xB7 background \xB7 bat \xB7 passcode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 93);
    \u0275\u0275text(59, "\u25BE");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(60, XoGamePage_Conditional_53_Conditional_60_Template, 38, 5, "div", 94);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(61, XoGamePage_Conditional_53_Conditional_61_Template, 2, 1, "p", 95);
    \u0275\u0275elementStart(62, "button", 96);
    \u0275\u0275listener("click", function XoGamePage_Conditional_53_Template_button_click_62_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.create());
    });
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    const pieceTpl_r18 = \u0275\u0275reference(1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngTemplateOutlet", pieceTpl_r18)("ngTemplateOutletContext", \u0275\u0275pureFunction0(24, _c04));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", pieceTpl_r18)("ngTemplateOutletContext", \u0275\u0275pureFunction0(25, _c13));
    \u0275\u0275advance(3);
    \u0275\u0275attribute("data-xo-perch", "");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("on", ctx_r4.mode() === "online");
    \u0275\u0275attribute("aria-checked", ctx_r4.mode() === "online");
    \u0275\u0275advance(7);
    \u0275\u0275classProp("on", ctx_r4.mode() === "local");
    \u0275\u0275attribute("aria-checked", ctx_r4.mode() === "local");
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r4.mode() === "online" ? 24 : 25);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r4.presets);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("on", ctx_r4.custom());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", ctx_r4.rows(), "\xD7", ctx_r4.cols(), " board \xB7 get ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r4.win());
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r4.moveChoices);
    \u0275\u0275advance(8);
    \u0275\u0275classProp("open", ctx_r4.menu() === "options");
    \u0275\u0275attribute("aria-expanded", ctx_r4.menu() === "options");
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r4.menu() === "options" ? 60 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.error() ? 61 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r4.busy());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.busy() ? "Creating\u2026" : ctx_r4.mode() === "local" ? "Start game \u{1F3AE}" : "Create game \u2728", " ");
  }
}
function XoGamePage_Conditional_54_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 95);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.error());
  }
}
function XoGamePage_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "header", 113)(1, "h1");
    \u0275\u0275text(2, "Gomoku");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "section", 114)(4, "h2");
    \u0275\u0275text(5, "Join the game");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 115);
    \u0275\u0275text(7, "Your friend sent you this link. Enter the passcode they gave you.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 85)(9, "span");
    \u0275\u0275text(10, "Your name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 98);
    \u0275\u0275listener("input", function XoGamePage_Conditional_54_Template_input_input_11_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.name.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "label", 85)(13, "span");
    \u0275\u0275text(14, "Passcode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 116);
    \u0275\u0275listener("input", function XoGamePage_Conditional_54_Template_input_input_15_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.joinCode.set($event.target.value));
    })("keyup.enter", function XoGamePage_Conditional_54_Template_input_keyup_enter_15_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.join());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(16, XoGamePage_Conditional_54_Conditional_16_Template, 2, 1, "p", 95);
    \u0275\u0275elementStart(17, "button", 96);
    \u0275\u0275listener("click", function XoGamePage_Conditional_54_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.join());
    });
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 117);
    \u0275\u0275listener("click", function XoGamePage_Conditional_54_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.newGame());
    });
    \u0275\u0275text(20, "Start my own game instead");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275attribute("data-xo-perch", "");
    \u0275\u0275advance(8);
    \u0275\u0275property("value", ctx_r4.name());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r4.joinCode());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.error() ? 16 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r4.busy() || !ctx_r4.joinCode().trim());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.busy() ? "Joining\u2026" : "Join \u{1F3AE}", " ");
  }
}
function XoGamePage_Conditional_55_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em");
    \u0275\u0275text(1, "you");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 157);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("run", ctx_r4.clocks().x.running)("hot", ctx_r4.clocks().x.hot)("dead", ctx_r4.clocks().x.dead);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.clocks().x.text);
  }
}
function XoGamePage_Conditional_55_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 158);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.togglePause("X"));
    });
    \u0275\u0275text(1, "\u23F8");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r22 = \u0275\u0275nextContext();
    \u0275\u0275classProp("on", s_r22.pauseX)("held", s_r22.paused);
    \u0275\u0275attribute("aria-pressed", s_r22.pauseX)("aria-label", s_r22.pauseX ? "Take back the pause request" : "Ask to pause");
  }
}
function XoGamePage_Conditional_55_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 125);
    \u0275\u0275text(1, "\u23F8");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 158);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.togglePause("O"));
    });
    \u0275\u0275text(1, "\u23F8");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r22 = \u0275\u0275nextContext();
    \u0275\u0275classProp("on", s_r22.pauseO)("held", s_r22.paused);
    \u0275\u0275attribute("aria-pressed", s_r22.pauseO)("aria-label", s_r22.pauseO ? "Take back the pause request" : "Ask to pause");
  }
}
function XoGamePage_Conditional_55_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 125);
    \u0275\u0275text(1, "\u23F8");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 157);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("run", ctx_r4.clocks().o.running)("hot", ctx_r4.clocks().o.hot)("dead", ctx_r4.clocks().o.dead);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.clocks().o.text);
  }
}
function XoGamePage_Conditional_55_Conditional_26_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em");
    \u0275\u0275text(1, "you");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 122);
    \u0275\u0275elementStart(1, "span", 121);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, XoGamePage_Conditional_55_Conditional_26_Conditional_3_Template, 2, 0, "em");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 120);
    \u0275\u0275elementContainer(5, 79);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r24 = ctx;
    const s_r22 = \u0275\u0275nextContext();
    const ctx_r4 = \u0275\u0275nextContext();
    const pieceTpl_r18 = \u0275\u0275reference(1);
    \u0275\u0275classProp("on", o_r24.online);
    \u0275\u0275property("title", o_r24.online ? "online" : "away");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(o_r24.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r22.you === "O" && !ctx_r4.local() ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", pieceTpl_r18)("ngTemplateOutletContext", ctx_r4.piece("O"));
  }
}
function XoGamePage_Conditional_55_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 131);
    \u0275\u0275text(1, "waiting\u2026");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 134);
    \u0275\u0275elementContainer(1, 79);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r22 = \u0275\u0275nextContext();
    const ctx_r4 = \u0275\u0275nextContext();
    const pieceTpl_r18 = \u0275\u0275reference(1);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", pieceTpl_r18)("ngTemplateOutletContext", ctx_r4.piece(s_r22.turn));
  }
}
function XoGamePage_Conditional_55_Conditional_33_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 161);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Conditional_33_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r25);
      const s_r22 = \u0275\u0275nextContext(2);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.togglePause(s_r22.you));
    });
    \u0275\u0275text(1, "Agree");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 159);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, XoGamePage_Conditional_55_Conditional_33_Conditional_2_Template, 2, 0, "button", 160);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.pauseNote());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.canAgree() ? 2 : -1);
  }
}
function XoGamePage_Conditional_55_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 135);
    \u0275\u0275text(1, "reconnecting\u2026");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_For_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const letter_r26 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(letter_r26);
  }
}
function XoGamePage_Conditional_55_For_41_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 139);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r28 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r28.r + 1);
  }
}
function XoGamePage_Conditional_55_For_41_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 79);
  }
  if (rf & 2) {
    const c_r28 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext(2);
    const pieceTpl_r18 = \u0275\u0275reference(1);
    \u0275\u0275property("ngTemplateOutlet", pieceTpl_r18)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c22, ctx_r4.piece(c_r28.mark).shape, ctx_r4.piece(c_r28.mark).color));
  }
}
function XoGamePage_Conditional_55_For_41_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 163);
    \u0275\u0275elementContainer(1, 79);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r22 = \u0275\u0275nextContext(2);
    const ctx_r4 = \u0275\u0275nextContext();
    const pieceTpl_r18 = \u0275\u0275reference(1);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", pieceTpl_r18)("ngTemplateOutletContext", ctx_r4.piece(s_r22.you));
  }
}
function XoGamePage_Conditional_55_For_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, XoGamePage_Conditional_55_For_41_Conditional_0_Template, 2, 1, "span", 139);
    \u0275\u0275elementStart(1, "button", 162);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_For_41_Template_button_click_1_listener() {
      const c_r28 = \u0275\u0275restoreView(_r27).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.play(c_r28.i));
    });
    \u0275\u0275conditionalCreate(2, XoGamePage_Conditional_55_For_41_Conditional_2_Template, 1, 5, "ng-container", 79)(3, XoGamePage_Conditional_55_For_41_Conditional_3_Template, 2, 2, "span", 163);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r28 = ctx.$implicit;
    const s_r22 = \u0275\u0275nextContext();
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275conditional(c_r28.c === 0 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("filled", !!c_r28.mark)("win", c_r28.win)("last", c_r28.last)("ghost", c_r28.ghost)("shake-it", ctx_r4.shake() === c_r28.i)("lose", s_r22.status === "won" && !c_r28.win && !!c_r28.mark);
    \u0275\u0275property("disabled", !!c_r28.mark || !ctx_r4.myTurn());
    \u0275\u0275attribute("aria-label", ctx_r4.coord(c_r28.r, c_r28.c) + (c_r28.mark ? " " + c_r28.mark : " empty"));
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r28.mark ? 2 : ctx_r4.myTurn() && s_r22.cols <= 15 ? 3 : -1);
  }
}
function XoGamePage_Conditional_55_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 140)(1, "div", 164);
    \u0275\u0275element(2, "i")(3, "i")(4, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p")(6, "b");
    \u0275\u0275text(7, "Waiting for your friend");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 115);
    \u0275\u0275text(9, "Send them the link and the passcode.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 165);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Conditional_42_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.menu.set("invite"));
    });
    \u0275\u0275text(11, "Invite \u{1F48C}");
    \u0275\u0275elementEnd()();
  }
}
function XoGamePage_Conditional_55_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 166)(1, "div", 167);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p")(4, "b");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 168);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Conditional_43_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.rematch());
    });
    \u0275\u0275text(7, "Play again \u21BB");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r22 = \u0275\u0275nextContext();
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275classProp("win", s_r22.status === "won" && s_r22.winner === s_r22.you);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r22.status === "draw" ? "\u{1F91D}" : s_r22.endReason === "timeout" ? "\u23F1\uFE0F" : s_r22.winner === s_r22.you ? "\u{1F3C6}" : "\u{1F327}\uFE0F");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r4.headline());
  }
}
function XoGamePage_Conditional_55_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 169);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Conditional_44_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.menu.set(null));
    });
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_Conditional_46_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 171);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r4.unread() > 99 ? 99 : ctx_r4.unread());
  }
}
function XoGamePage_Conditional_55_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 170);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Conditional_46_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.toggleChat());
    });
    \u0275\u0275elementStart(1, "span", 145);
    \u0275\u0275text(2, "\u{1F4AC}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 146);
    \u0275\u0275text(4, "Chat");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, XoGamePage_Conditional_55_Conditional_46_Conditional_5_Template, 2, 1, "span", 171);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 172);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Conditional_46_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r32);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.toggleMenu("invite"));
    });
    \u0275\u0275elementStart(7, "span", 145);
    \u0275\u0275text(8, "\u{1F517}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 146);
    \u0275\u0275text(10, "Invite");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("on", ctx_r4.chatOpen());
    \u0275\u0275attribute("aria-pressed", ctx_r4.chatOpen());
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r4.unread() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("on", ctx_r4.menu() === "invite");
  }
}
function XoGamePage_Conditional_55_Case_69_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 151)(1, "header", 173)(2, "b");
    \u0275\u0275text(3, "\u{1F517} Invite your friend");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 174);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_69_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.menu.set(null));
    });
    \u0275\u0275text(5, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 175)(7, "span");
    \u0275\u0275text(8, "Link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 176)(10, "code", 177);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 161);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_69_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.copy(ctx_r4.link(), "Link"));
    });
    \u0275\u0275text(13, "Copy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 175)(15, "span");
    \u0275\u0275text(16, "Passcode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 176)(18, "code", 178);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 161);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_69_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r33);
      const s_r22 = \u0275\u0275nextContext();
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.copy(s_r22.passcode, "Passcode"));
    });
    \u0275\u0275text(21, "Copy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "button", 165);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_69_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.share());
    });
    \u0275\u0275text(23, "Share link + passcode \u{1F48C}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "details", 179)(25, "summary");
    \u0275\u0275text(26, "Play on another device");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "p", 180);
    \u0275\u0275text(28, "Your seat stays with this browser. To move it, open this link on the other device. Anyone with it plays as you, so send it only to yourself.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 161);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_69_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.copy(ctx_r4.seatLink(), "Seat link"));
    });
    \u0275\u0275text(30, "Copy my seat link \u{1F511}");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r22 = \u0275\u0275nextContext();
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r4.link());
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(s_r22.passcode);
  }
}
function XoGamePage_Conditional_55_Case_70_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 181)(1, "button", 83);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_70_Conditional_6_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.styleSeat.set("X"));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 83);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_70_Conditional_6_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.styleSeat.set("O"));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r22 = \u0275\u0275nextContext(2);
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("on", ctx_r4.styleSeat() === "X");
    \u0275\u0275attribute("aria-checked", ctx_r4.styleSeat() === "X");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r22.players.x.name);
    \u0275\u0275advance();
    \u0275\u0275classProp("on", ctx_r4.styleSeat() === "O");
    \u0275\u0275attribute("aria-checked", ctx_r4.styleSeat() === "O");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((s_r22.players.o == null ? null : s_r22.players.o.name) ?? "Player 2");
  }
}
function XoGamePage_Conditional_55_Case_70_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 186);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_70_For_16_Template_button_click_0_listener() {
      const sh_r37 = \u0275\u0275restoreView(_r36).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.customize({ shape: sh_r37.id }));
    });
    \u0275\u0275elementContainer(1, 79);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_16_0;
    let tmp_19_0;
    const sh_r37 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext(3);
    const pieceTpl_r18 = \u0275\u0275reference(1);
    \u0275\u0275classProp("on", ((tmp_16_0 = ctx_r4.me()) == null ? null : tmp_16_0.shape) === sh_r37.id);
    \u0275\u0275attribute("aria-label", sh_r37.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", pieceTpl_r18)("ngTemplateOutletContext", \u0275\u0275pureFunction2(5, _c32, sh_r37.id, (tmp_19_0 = ctx_r4.me()) == null ? null : tmp_19_0.color));
  }
}
function XoGamePage_Conditional_55_Case_70_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 187);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_70_For_22_Template_button_click_0_listener() {
      const col_r39 = \u0275\u0275restoreView(_r38).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.customize({ color: col_r39 }));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_17_0;
    const col_r39 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("background", col_r39);
    \u0275\u0275classProp("on", ((tmp_17_0 = ctx_r4.me()) == null ? null : tmp_17_0.color) === col_r39);
    \u0275\u0275attribute("aria-label", "Colour " + col_r39);
  }
}
function XoGamePage_Conditional_55_Case_70_For_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 111);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_70_For_30_Template_button_click_0_listener() {
      const t_r41 = \u0275\u0275restoreView(_r40).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.customize({ theme: t_r41.id }));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r41 = ctx.$implicit;
    const s_r22 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("on", s_r22.theme === t_r41.id);
    \u0275\u0275attribute("data-t", t_r41.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r41.label);
  }
}
function XoGamePage_Conditional_55_Case_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 152)(1, "header", 173)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 174);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_70_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.menu.set(null));
    });
    \u0275\u0275text(5, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, XoGamePage_Conditional_55_Case_70_Conditional_6_Template, 5, 8, "div", 181);
    \u0275\u0275elementStart(7, "label", 85)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 182);
    \u0275\u0275listener("change", function XoGamePage_Conditional_55_Case_70_Template_input_change_10_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.customize({ name: $event.target.value }));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 85)(12, "span");
    \u0275\u0275text(13, "Your piece");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 183);
    \u0275\u0275repeaterCreate(15, XoGamePage_Conditional_55_Case_70_For_16_Template, 2, 8, "button", 184, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 85)(18, "span");
    \u0275\u0275text(19, "Colour");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 183);
    \u0275\u0275repeaterCreate(21, XoGamePage_Conditional_55_Case_70_For_22_Template, 1, 5, "button", 185, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 85)(24, "span");
    \u0275\u0275text(25, "Background ");
    \u0275\u0275elementStart(26, "small");
    \u0275\u0275text(27, "(only on your screen)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 107);
    \u0275\u0275repeaterCreate(29, XoGamePage_Conditional_55_Case_70_For_30_Template, 2, 4, "button", 108, _forTrack1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u{1F3A8} ", ctx_r4.local() ? "Players" : "Your style");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r4.local() ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r4.local() ? "Name" : "Your name");
    \u0275\u0275advance();
    \u0275\u0275property("value", ((tmp_9_0 = ctx_r4.me()) == null ? null : tmp_9_0.name) ?? "");
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r4.shapes);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r4.colors);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r4.themes);
  }
}
function XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "span", 120);
    \u0275\u0275elementContainer(2, 79);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r43 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext(5);
    const pieceTpl_r18 = \u0275\u0275reference(1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", pieceTpl_r18)("ngTemplateOutletContext", ctx_r4.piece(m_r43.p));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.coord(m_r43.r, m_r43.c));
  }
}
function XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ol", 188);
    \u0275\u0275repeaterCreate(1, XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_0_For_2_Template, 4, 3, "li", null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r44 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(h_r44.current);
  }
}
function XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 115);
    \u0275\u0275text(1, "No moves yet.");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_2_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "b");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "small");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r45 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", r_r45.round);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r45.winner ? ctx_r4.nameOf(r_r45.winner) + " won" : "Draw");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", r_r45.moveCount ?? r_r45.moves.length, " moves");
  }
}
function XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1, "Past rounds");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul", 189);
    \u0275\u0275repeaterCreate(3, XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_2_For_4_Template, 7, 3, "li", null, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r44 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(h_r44.rounds.slice().reverse());
  }
}
function XoGamePage_Conditional_55_Case_71_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_0_Template, 3, 0, "ol", 188)(1, XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_1_Template, 2, 0, "p", 115);
    \u0275\u0275conditionalCreate(2, XoGamePage_Conditional_55_Case_71_Conditional_6_Conditional_2_Template, 5, 0);
  }
  if (rf & 2) {
    const h_r44 = ctx;
    \u0275\u0275conditional(h_r44.current.length ? 0 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(h_r44.rounds.length ? 2 : -1);
  }
}
function XoGamePage_Conditional_55_Case_71_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 115);
    \u0275\u0275text(1, "Loading\u2026");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_55_Case_71_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 153)(1, "header", 173)(2, "b");
    \u0275\u0275text(3, "\u{1F4DC} This round");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 174);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_71_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r42);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.menu.set(null));
    });
    \u0275\u0275text(5, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, XoGamePage_Conditional_55_Case_71_Conditional_6_Template, 3, 2)(7, XoGamePage_Conditional_55_Case_71_Conditional_7_Template, 2, 0, "p", 115);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275conditional((tmp_6_0 = ctx_r4.history()) ? 6 : 7, tmp_6_0);
  }
}
function XoGamePage_Conditional_55_Case_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 154)(1, "header", 173)(2, "b");
    \u0275\u0275text(3, "\u22EF More");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 174);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_72_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r46);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.menu.set(null));
    });
    \u0275\u0275text(5, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainer(6, 110);
    \u0275\u0275elementStart(7, "button", 117);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_72_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r46);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.askNewGame());
    });
    \u0275\u0275text(8, "\u2795 New game");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const switchesTpl_r17 = \u0275\u0275reference(3);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngTemplateOutlet", switchesTpl_r17);
  }
}
function XoGamePage_Conditional_55_Case_73_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 155)(1, "p")(2, "b");
    \u0275\u0275text(3, "Leave this game?");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 180);
    \u0275\u0275text(5, "Your seat stays in this browser: open the game link again to come back.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 86)(7, "button", 117);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_73_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r47);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.menu.set(null));
    });
    \u0275\u0275text(8, "Stay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 165);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Case_73_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r47);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.newGame());
    });
    \u0275\u0275text(10, "Leave");
    \u0275\u0275elementEnd()()();
  }
}
function XoGamePage_Conditional_55_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-xo-chat", 190);
    \u0275\u0275twoWayListener("openChange", function XoGamePage_Conditional_55_Conditional_74_Template_app_xo_chat_openChange_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r4 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r4.chatOpen, $event) || (ctx_r4.chatOpen = $event);
      return \u0275\u0275resetView($event);
    })("widthChange", function XoGamePage_Conditional_55_Conditional_74_Template_app_xo_chat_widthChange_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r4 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r4.chatWidth, $event) || (ctx_r4.chatWidth = $event);
      return \u0275\u0275resetView($event);
    })("textChange", function XoGamePage_Conditional_55_Conditional_74_Template_app_xo_chat_textChange_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r4 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r4.chatText, $event) || (ctx_r4.chatText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("send", function XoGamePage_Conditional_55_Conditional_74_Template_app_xo_chat_send_0_listener($event) {
      \u0275\u0275restoreView(_r48);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.sendChat($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r22 = \u0275\u0275nextContext();
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("lines", ctx_r4.chat())("you", s_r22.you)("seats", ctx_r4.chatSeats())("sending", ctx_r4.sending())("wide", ctx_r4.wide());
    \u0275\u0275twoWayProperty("open", ctx_r4.chatOpen)("width", ctx_r4.chatWidth)("text", ctx_r4.chatText);
  }
}
function XoGamePage_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "header", 118)(1, "div", 119)(2, "span", 120);
    \u0275\u0275elementContainer(3, 79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 121);
    \u0275\u0275text(5);
    \u0275\u0275conditionalCreate(6, XoGamePage_Conditional_55_Conditional_6_Template, 2, 0, "em");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "span", 122);
    \u0275\u0275conditionalCreate(8, XoGamePage_Conditional_55_Conditional_8_Template, 2, 7, "span", 123);
    \u0275\u0275conditionalCreate(9, XoGamePage_Conditional_55_Conditional_9_Template, 2, 6, "button", 124)(10, XoGamePage_Conditional_55_Conditional_10_Template, 2, 0, "span", 125);
    \u0275\u0275elementStart(11, "strong", 126);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 127)(14, "small");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 128);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "small", 129);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 130)(21, "strong", 126);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, XoGamePage_Conditional_55_Conditional_23_Template, 2, 6, "button", 124)(24, XoGamePage_Conditional_55_Conditional_24_Template, 2, 0, "span", 125);
    \u0275\u0275conditionalCreate(25, XoGamePage_Conditional_55_Conditional_25_Template, 2, 7, "span", 123);
    \u0275\u0275conditionalCreate(26, XoGamePage_Conditional_55_Conditional_26_Template, 6, 7)(27, XoGamePage_Conditional_55_Conditional_27_Template, 2, 0, "span", 131);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 132)(29, "div", 133);
    \u0275\u0275conditionalCreate(30, XoGamePage_Conditional_55_Conditional_30_Template, 2, 2, "span", 134);
    \u0275\u0275elementStart(31, "span");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(33, XoGamePage_Conditional_55_Conditional_33_Template, 3, 2);
    \u0275\u0275conditionalCreate(34, XoGamePage_Conditional_55_Conditional_34_Template, 2, 0, "span", 135);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 136)(36, "div", 137);
    \u0275\u0275element(37, "span", 138);
    \u0275\u0275repeaterCreate(38, XoGamePage_Conditional_55_For_39_Template, 2, 1, "span", 139, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275repeaterCreate(40, XoGamePage_Conditional_55_For_41_Template, 4, 16, null, null, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(42, XoGamePage_Conditional_55_Conditional_42_Template, 12, 0, "div", 140);
    \u0275\u0275conditionalCreate(43, XoGamePage_Conditional_55_Conditional_43_Template, 8, 4, "div", 141);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(44, XoGamePage_Conditional_55_Conditional_44_Template, 1, 0, "div", 142);
    \u0275\u0275elementStart(45, "nav", 143);
    \u0275\u0275conditionalCreate(46, XoGamePage_Conditional_55_Conditional_46_Template, 11, 6);
    \u0275\u0275elementStart(47, "button", 144);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleMenu("style"));
    });
    \u0275\u0275elementStart(48, "span", 145);
    \u0275\u0275text(49, "\u{1F3A8}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "span", 146);
    \u0275\u0275text(51, "Style");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "button", 147);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Template_button_click_52_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleMoves());
    });
    \u0275\u0275elementStart(53, "span", 145);
    \u0275\u0275text(54, "\u{1F4DC}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span", 146);
    \u0275\u0275text(56, "Moves");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "button", 148);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Template_button_click_57_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleMenu("music"));
    });
    \u0275\u0275elementStart(58, "span", 145);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "span", 146);
    \u0275\u0275text(61, "Music");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "button", 149);
    \u0275\u0275listener("click", function XoGamePage_Conditional_55_Template_button_click_62_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleMenu("more"));
    });
    \u0275\u0275elementStart(63, "span", 145);
    \u0275\u0275text(64, "\u22EF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span", 146);
    \u0275\u0275text(66, "More");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(67, "app-xo-music", 150, 2);
    \u0275\u0275listener("closePanel", function XoGamePage_Conditional_55_Template_app_xo_music_closePanel_67_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.menu.set(null));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(69, XoGamePage_Conditional_55_Case_69_Template, 31, 2, "div", 151)(70, XoGamePage_Conditional_55_Case_70_Template, 31, 4, "div", 152)(71, XoGamePage_Conditional_55_Case_71_Template, 8, 1, "div", 153)(72, XoGamePage_Conditional_55_Case_72_Template, 9, 1, "div", 154)(73, XoGamePage_Conditional_55_Case_73_Template, 11, 0, "div", 155);
    \u0275\u0275conditionalCreate(74, XoGamePage_Conditional_55_Conditional_74_Template, 1, 8, "app-xo-chat", 156);
  }
  if (rf & 2) {
    let tmp_22_0;
    let tmp_50_0;
    const s_r22 = ctx;
    const music_r49 = \u0275\u0275reference(68);
    const ctx_r4 = \u0275\u0275nextContext();
    const pieceTpl_r18 = \u0275\u0275reference(1);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", s_r22.status === "playing" && s_r22.turn === "X");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", pieceTpl_r18)("ngTemplateOutletContext", ctx_r4.piece("X"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r22.players.x.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r22.you === "X" && !ctx_r4.local() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("on", s_r22.players.x.online);
    \u0275\u0275property("title", s_r22.players.x.online ? "online" : "away");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.clocks().show ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.canPressPause("X") ? 9 : s_r22.pauseX ? 10 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r22.score.x);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Round ", s_r22.round);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", s_r22.score.draws, " draw", s_r22.score.draws === 1 ? "" : "s");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", s_r22.rows, "\xD7", s_r22.cols, " \xB7 ", s_r22.winLength, " to win");
    \u0275\u0275advance();
    \u0275\u0275classProp("active", s_r22.status === "playing" && s_r22.turn === "O");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r22.score.o);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.canPressPause("O") ? 23 : s_r22.pauseO ? 24 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r4.clocks().show ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_22_0 = s_r22.players.o) ? 26 : 27, tmp_22_0);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("mine", ctx_r4.myTurn());
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r22.status === "playing" ? 30 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r4.headline());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.pauseNote() ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r4.netOk() ? 34 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275styleMap(ctx_r4.boardStyle());
    \u0275\u0275classProp("big", s_r22.cols > 6)("huge", s_r22.cols > 10)("giant", s_r22.cols > 15)("mine", ctx_r4.myTurn())("done", s_r22.status !== "playing")("paused", s_r22.paused);
    \u0275\u0275attribute("data-xo-perch", "")("aria-label", s_r22.rows + " by " + s_r22.cols + " board");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r4.colLabels());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r4.cells());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(s_r22.status === "waiting" ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(s_r22.status === "won" || s_r22.status === "draw" ? 43 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.menu() ? 44 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r4.local() ? 46 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("on", ctx_r4.menu() === "style");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("on", ctx_r4.menu() === "moves");
    \u0275\u0275advance(5);
    \u0275\u0275classProp("on", ctx_r4.menu() === "music")("live", music_r49.playing());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(music_r49.playing() ? "\u{1F3B6}" : "\u{1F3B5}");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("on", ctx_r4.menu() === "more" || ctx_r4.menu() === "leave");
    \u0275\u0275advance(5);
    \u0275\u0275property("panelOpen", ctx_r4.menu() === "music");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_50_0 = ctx_r4.menu()) === "invite" ? 69 : tmp_50_0 === "style" ? 70 : tmp_50_0 === "moves" ? 71 : tmp_50_0 === "more" ? 72 : tmp_50_0 === "leave" ? 73 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(!ctx_r4.local() ? 74 : -1);
  }
}
function XoGamePage_Conditional_56_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r50 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 192);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 165);
    \u0275\u0275listener("click", function XoGamePage_Conditional_56_Conditional_4_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r50);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.newGame());
    });
    \u0275\u0275text(3, "Start a new game");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.error());
  }
}
function XoGamePage_Conditional_56_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 164);
    \u0275\u0275element(1, "i")(2, "i")(3, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 115);
    \u0275\u0275text(5, "Loading game\u2026");
    \u0275\u0275elementEnd();
  }
}
function XoGamePage_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "header", 113)(1, "h1");
    \u0275\u0275text(2, "Gomoku");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "section", 191);
    \u0275\u0275conditionalCreate(4, XoGamePage_Conditional_56_Conditional_4_Template, 4, 1)(5, XoGamePage_Conditional_56_Conditional_5_Template, 6, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r4.error() ? 4 : 5);
  }
}
function XoGamePage_For_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 193);
  }
  if (rf & 2) {
    const p_r51 = ctx.$implicit;
    \u0275\u0275styleProp("left", p_r51.left, "%")("animation-delay", p_r51.delay, "s")("animation-duration", p_r51.dur, "s")("background", "hsl(" + p_r51.hue + " 70% 68%)")("rotate", p_r51.rot, "deg");
  }
}
function XoGamePage_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.toast());
  }
}
function XoGamePage_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-xo-bat", 52);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("day", ctx_r4.theme() === "day");
  }
}
var WIDE_QUERY = "(min-width: 900px)";
var SHAPES = [
  { id: "x", label: "Cross" },
  { id: "o", label: "Ring" },
  { id: "smile", label: "Smile" },
  { id: "xsmile", label: "Cross smile" },
  { id: "balloon", label: "Balloon" },
  { id: "star", label: "Star" },
  { id: "heart", label: "Heart" }
];
var COLORS = ["#ff5a6e", "#ff8fa3", "#ffb35c", "#f5d76e", "#7ed6a5", "#4fc3f7", "#7c9cff", "#b28dff", "#e6e9f2"];
var THEMES = [
  { id: "night", label: "Starry night" },
  { id: "dusk", label: "Soft dusk" },
  { id: "forest", label: "Forest" },
  { id: "ocean", label: "Ocean" },
  { id: "day", label: "Day" }
];
var PRESETS = [
  { label: "Classic", rows: 3, cols: 3, win: 3 },
  { label: "Cozy", rows: 5, cols: 5, win: 4 },
  { label: "Big", rows: 9, cols: 9, win: 5 },
  { label: "Grand", rows: 12, cols: 12, win: 7 },
  { label: "Gomoku", rows: 15, cols: 15, win: 5 },
  { label: "Huge", rows: 20, cols: 20, win: 5 },
  { label: "Giant", rows: 25, cols: 25, win: 5 }
];
var MAX_SIDE = 25;
var XoGamePage = class _XoGamePage {
  route = inject(ActivatedRoute);
  router = inject(Router);
  isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  api = "https://mp.playdesk.live/api/gomoku-bat/games";
  presets = PRESETS;
  winChoices = [3, 4, 5, 6, 7];
  // ── lobby ──
  name = signal("", ...ngDevMode ? [{ debugName: "name" }] : (
    /* istanbul ignore next */
    []
  ));
  /** How the game is played, chosen when creating it: online with a friend, or both on this computer. */
  mode = signal("online", ...ngDevMode ? [{ debugName: "mode" }] : (
    /* istanbul ignore next */
    []
  ));
  name2 = signal("", ...ngDevMode ? [{ debugName: "name2" }] : (
    /* istanbul ignore next */
    []
  ));
  rows = signal(3, ...ngDevMode ? [{ debugName: "rows" }] : (
    /* istanbul ignore next */
    []
  ));
  cols = signal(3, ...ngDevMode ? [{ debugName: "cols" }] : (
    /* istanbul ignore next */
    []
  ));
  win = signal(3, ...ngDevMode ? [{ debugName: "win" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Minutes allowed for one move: 1, 2 or 3. 2 is the default. */
  moveMinutes = signal(2, ...ngDevMode ? [{ debugName: "moveMinutes" }] : (
    /* istanbul ignore next */
    []
  ));
  moveChoices = [1, 2, 3];
  /** Ticks the on-screen clocks. */
  nowMs = signal(Date.now(), ...ngDevMode ? [{ debugName: "nowMs" }] : (
    /* istanbul ignore next */
    []
  ));
  passcode = signal("", ...ngDevMode ? [{ debugName: "passcode" }] : (
    /* istanbul ignore next */
    []
  ));
  custom = signal(false, ...ngDevMode ? [{ debugName: "custom" }] : (
    /* istanbul ignore next */
    []
  ));
  previewCells = computed(() => Array.from({ length: this.rows() * this.cols() }, (_, i) => i), ...ngDevMode ? [{ debugName: "previewCells" }] : (
    /* istanbul ignore next */
    []
  ));
  maxWin = computed(() => Math.min(10, Math.max(this.rows(), this.cols())), ...ngDevMode ? [{ debugName: "maxWin" }] : (
    /* istanbul ignore next */
    []
  ));
  // ── game ──
  gameId = signal(null, ...ngDevMode ? [{ debugName: "gameId" }] : (
    /* istanbul ignore next */
    []
  ));
  /** A "Same computer" game: no server, both players take turns here. */
  local = computed(() => this.gameId() === LOCAL_ID, ...ngDevMode ? [{ debugName: "local" }] : (
    /* istanbul ignore next */
    []
  ));
  localGame = null;
  /** Same computer: which player the Style panel edits. */
  styleSeat = signal("X", ...ngDevMode ? [{ debugName: "styleSeat" }] : (
    /* istanbul ignore next */
    []
  ));
  state = signal(null, ...ngDevMode ? [{ debugName: "state" }] : (
    /* istanbul ignore next */
    []
  ));
  token = signal(null, ...ngDevMode ? [{ debugName: "token" }] : (
    /* istanbul ignore next */
    []
  ));
  joinCode = signal("", ...ngDevMode ? [{ debugName: "joinCode" }] : (
    /* istanbul ignore next */
    []
  ));
  busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  toast = signal(null, ...ngDevMode ? [{ debugName: "toast" }] : (
    /* istanbul ignore next */
    []
  ));
  hover = signal(null, ...ngDevMode ? [{ debugName: "hover" }] : (
    /* istanbul ignore next */
    []
  ));
  pending = signal(null, ...ngDevMode ? [{ debugName: "pending" }] : (
    /* istanbul ignore next */
    []
  ));
  shake = signal(null, ...ngDevMode ? [{ debugName: "shake" }] : (
    /* istanbul ignore next */
    []
  ));
  history = signal(null, ...ngDevMode ? [{ debugName: "history" }] : (
    /* istanbul ignore next */
    []
  ));
  showMoves = computed(() => this.menu() === "moves", ...ngDevMode ? [{ debugName: "showMoves" }] : (
    /* istanbul ignore next */
    []
  ));
  netOk = signal(true, ...ngDevMode ? [{ debugName: "netOk" }] : (
    /* istanbul ignore next */
    []
  ));
  // ── chat ──
  chat = signal([], ...ngDevMode ? [{ debugName: "chat" }] : (
    /* istanbul ignore next */
    []
  ));
  chatText = signal("", ...ngDevMode ? [{ debugName: "chatText" }] : (
    /* istanbul ignore next */
    []
  ));
  chatOpen = signal(false, ...ngDevMode ? [{ debugName: "chatOpen" }] : (
    /* istanbul ignore next */
    []
  ));
  chatWidth = signal(340, ...ngDevMode ? [{ debugName: "chatWidth" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Wide screen: the chat is a side panel and the page makes room for it. */
  wide = signal(true, ...ngDevMode ? [{ debugName: "wide" }] : (
    /* istanbul ignore next */
    []
  ));
  unread = signal(0, ...ngDevMode ? [{ debugName: "unread" }] : (
    /* istanbul ignore next */
    []
  ));
  sending = signal(false, ...ngDevMode ? [{ debugName: "sending" }] : (
    /* istanbul ignore next */
    []
  ));
  /** The highest chat number this page has loaded from the server. */
  chatSeq = 0;
  chatLoading = false;
  chatPrimed = false;
  chatGen = 0;
  // ── customize ──
  shapes = SHAPES;
  colors = COLORS;
  themes = THEMES;
  lobbyTheme = signal("night", ...ngDevMode ? [{ debugName: "lobbyTheme" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Bat mode: a cute bat flies over the page. Cosmetic, this browser only (localStorage), ON by default. */
  batMode = signal(true, ...ngDevMode ? [{ debugName: "batMode" }] : (
    /* istanbul ignore next */
    []
  ));
  perchAttr = PERCH_ATTR;
  /** The one open drop-up (invite, style, moves, music, more, the leave confirm, the lobby's options). */
  menu = signal(null, ...ngDevMode ? [{ debugName: "menu" }] : (
    /* istanbul ignore next */
    []
  ));
  hidden = signal(false, ...ngDevMode ? [{ debugName: "hidden" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Soft sound for the other player's move (never for your own). On by default, kept in localStorage. */
  soundOn = signal(true, ...ngDevMode ? [{ debugName: "soundOn" }] : (
    /* istanbul ignore next */
    []
  ));
  sound = xoSound;
  theme = computed(() => this.state()?.theme ?? this.lobbyTheme(), ...ngDevMode ? [{ debugName: "theme" }] : (
    /* istanbul ignore next */
    []
  ));
  cells = computed(() => {
    const s = this.state();
    if (!s)
      return [];
    const win = new Set(s.winLine.map(([r, c]) => r * s.cols + c));
    const last = s.lastMove ? s.lastMove.r * s.cols + s.lastMove.c : -1;
    const pend = this.pending();
    return Array.from(s.board, (ch, i) => ({
      i,
      r: Math.floor(i / s.cols),
      c: i % s.cols,
      mark: ch === "." ? i === pend ? s.you : null : ch,
      win: win.has(i),
      last: i === last,
      ghost: i === pend
    }));
  }, ...ngDevMode ? [{ debugName: "cells" }] : (
    /* istanbul ignore next */
    []
  ));
  myTurn = computed(() => {
    const now = this.nowMs();
    const s = this.state();
    if (!s || s.status !== "playing" || s.pauseX && s.pauseO)
      return false;
    if (s.turn !== s.you || this.pending() !== null)
      return false;
    return !(s.moveLimitSec && s.turnDeadline != null && s.turnDeadline <= now);
  }, ...ngDevMode ? [{ debugName: "myTurn" }] : (
    /* istanbul ignore next */
    []
  ));
  clocks = computed(() => {
    const now = this.nowMs();
    const s = this.state();
    const one = (seat) => {
      const ms = this.remain(s, seat, now);
      const running = !!s && s.status === "playing" && !(s.pauseX && s.pauseO) && s.turn === seat && s.moveLimitSec > 0;
      return { text: this.formatClock(ms), hot: running && ms > 0 && ms <= 1e4, dead: running && ms <= 0, running };
    };
    return { x: one("X"), o: one("O"), show: (s?.moveLimitSec ?? 0) > 0 };
  }, ...ngDevMode ? [{ debugName: "clocks" }] : (
    /* istanbul ignore next */
    []
  ));
  colLabels = computed(() => {
    const n = this.state()?.cols ?? 0;
    return Array.from({ length: n }, (_, i) => String.fromCharCode(65 + i));
  }, ...ngDevMode ? [{ debugName: "colLabels" }] : (
    /* istanbul ignore next */
    []
  ));
  me = computed(() => {
    const s = this.state();
    const seat = this.local() ? this.styleSeat() : s?.you;
    return s ? seat === "X" ? s.players.x : s.players.o : null;
  }, ...ngDevMode ? [{ debugName: "me" }] : (
    /* istanbul ignore next */
    []
  ));
  them = computed(() => {
    const s = this.state();
    return s ? s.you === "X" ? s.players.o : s.players.x : null;
  }, ...ngDevMode ? [{ debugName: "them" }] : (
    /* istanbul ignore next */
    []
  ));
  chatSeats = computed(() => {
    const s = this.state();
    return {
      X: { name: s?.players.x.name ?? "Player X", color: s?.players.x.color ?? "#ff5a6e" },
      O: { name: s?.players.o?.name ?? "Player O", color: s?.players.o?.color ?? "#4fc3f7" }
    };
  }, ...ngDevMode ? [{ debugName: "chatSeats" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Room kept on the right for the open side panel (only in a game, only on wide screens). */
  musicCmp = viewChild(XoMusicComponent, ...ngDevMode ? [{ debugName: "musicCmp" }] : (
    /* istanbul ignore next */
    []
  ));
  /** The YouTube radio is on screen: on phones and tablets the page leaves room above the dock for it. */
  radioOn = computed(() => !!this.musicCmp()?.ytUrl(), ...ngDevMode ? [{ debugName: "radioOn" }] : (
    /* istanbul ignore next */
    []
  ));
  chatSpace = computed(() => this.wide() && this.chatOpen() && this.state() ? this.chatWidth() : 0, ...ngDevMode ? [{ debugName: "chatSpace" }] : (
    /* istanbul ignore next */
    []
  ));
  /** This browser's seat as a link, to carry it to another device (the token rides in the #fragment, which the
   *  browser never sends to any server). Opening it there stores the token and clears the fragment. */
  seatLink = computed(() => this.link() && this.token() ? `${this.link()}#seat=${this.token()}` : "", ...ngDevMode ? [{ debugName: "seatLink" }] : (
    /* istanbul ignore next */
    []
  ));
  link = computed(() => this.isBrowser && this.gameId() ? new URL(this.gameId(), document.baseURI).href : "", ...ngDevMode ? [{ debugName: "link" }] : (
    /* istanbul ignore next */
    []
  ));
  headline = computed(() => {
    const s = this.state();
    if (!s)
      return "";
    if (s.status === "waiting")
      return "Waiting for your friend\u2026";
    if (s.status === "playing" && s.pauseX && s.pauseO)
      return "Paused";
    if (s.status === "draw")
      return "It's a draw!";
    if (s.status === "won" && s.endReason === "timeout") {
      const loser = s.winner === "X" ? "O" : "X";
      if (this.local())
        return `${this.nameOf(loser)} ran out of time`;
      return s.winner === s.you ? "Time! You win \u{1F389}" : "Time's up \u2014 you lose";
    }
    if (this.local())
      return s.status === "won" ? `${this.nameOf(s.winner)} wins! \u{1F389}` : `${this.nameOf(s.turn)}'s turn`;
    if (s.status === "won")
      return s.winner === s.you ? "You win! \u{1F389}" : `${this.them()?.name ?? "Friend"} wins`;
    return s.turn === s.you ? "Your turn" : `${this.them()?.name ?? "Friend"}'s turn`;
  }, ...ngDevMode ? [{ debugName: "headline" }] : (
    /* istanbul ignore next */
    []
  ));
  confetti = computed(() => {
    const s = this.state();
    if (!s || s.status !== "won" || s.winner !== s.you && !this.local())
      return [];
    return Array.from({ length: 36 }, (_, k) => ({
      left: k * 37 % 100,
      delay: k % 9 * 0.25,
      dur: 3.6 + k % 5 * 0.5,
      hue: k * 47 % 360,
      rot: k * 83 % 360
    }));
  }, ...ngDevMode ? [{ debugName: "confetti" }] : (
    /* istanbul ignore next */
    []
  ));
  timer = null;
  clockTimer = null;
  nextDeadlinePull = 0;
  lastVersion = 0;
  failures = 0;
  stopped = false;
  constructor() {
    const meta = inject(Meta);
    inject(Title).setTitle("Gomoku");
    meta.updateTag({ name: "robots", content: "noindex, nofollow" });
    inject(DestroyRef).onDestroy(() => {
      this.stopped = true;
      if (this.timer)
        clearTimeout(this.timer);
      if (this.clockTimer)
        clearInterval(this.clockTimer);
    });
    this.route.paramMap.subscribe((pm) => {
      const id = pm.get("id");
      this.gameId.set(id);
      this.state.set(null);
      this.history.set(null);
      this.error.set(null);
      this.chat.set([]);
      this.chatSeq = 0;
      this.chatPrimed = false;
      this.chatGen++;
      this.lastVersion = 0;
      this.unread.set(0);
      if (!id || !this.isBrowser)
        return;
      this.name.set(localStorage.getItem("xo:name") ?? "");
      if (id === LOCAL_ID) {
        if (this.timer)
          clearTimeout(this.timer);
        this.localGame = this.localGame ?? loadLocal();
        if (!this.localGame) {
          void this.router.navigate(["/"]);
          return;
        }
        const settled = localSettle(this.localGame, Date.now());
        if (settled !== this.localGame) {
          this.localGame = settled;
          saveLocal(settled);
        }
        this.token.set(LOCAL_ID);
        this.chatOpen.set(false);
        this.state.set(this.localGame.state);
        return;
      }
      this.takeSeatFromLink(id);
      const saved = this.loadSaved(id);
      this.token.set(saved?.token ?? null);
      if (saved)
        this.poll(true);
    });
    if (this.isBrowser) {
      this.name.set(localStorage.getItem("xo:name") ?? "");
      this.name2.set(localStorage.getItem("xo:name2") ?? "");
      this.mode.set(localStorage.getItem("xo:mode") === "local" ? "local" : "online");
      const t = localStorage.getItem("xo:theme");
      if (t && THEMES.some((x) => x.id === t))
        this.lobbyTheme.set(t);
      this.batMode.set(localStorage.getItem("xo:bat") !== "0");
      this.soundOn.set(localStorage.getItem("xo:sound") !== "0");
      const w = Number(localStorage.getItem("xo:chatw"));
      if (Number.isFinite(w) && w >= CHAT_MIN_W && w <= CHAT_MAX_W)
        this.chatWidth.set(w);
      const mq = window.matchMedia(WIDE_QUERY);
      this.wide.set(mq.matches);
      this.chatOpen.set(mq.matches && localStorage.getItem("xo:chatopen") !== "0");
      const onMq = (e) => {
        this.wide.set(e.matches);
        if (!e.matches)
          this.chatOpen.set(false);
      };
      mq.addEventListener("change", onMq);
      inject(DestroyRef).onDestroy(() => mq.removeEventListener("change", onMq));
      const onVis = () => this.hidden.set(document.visibilityState === "hidden");
      document.addEventListener("visibilitychange", onVis);
      const prevTitle = document.title;
      inject(DestroyRef).onDestroy(() => {
        document.removeEventListener("visibilitychange", onVis);
        document.title = prevTitle;
      });
      effect(() => {
        document.title = this.myTurn() && this.hidden() ? "\u25CF Your turn \xB7 Gomoku" : "Gomoku";
      });
      effect(() => localStorage.setItem("xo:chatw", String(this.chatWidth())));
      effect(() => {
        const open = this.chatOpen();
        if (open)
          this.unread.set(0);
        if (this.wide())
          localStorage.setItem("xo:chatopen", open ? "1" : "0");
      });
      this.clockTimer = setInterval(() => this.onClock(), 250);
    }
  }
  /** Milliseconds left on one seat's clock. The player who is waiting shows a full move. */
  remain(s, seat, now) {
    if (!s?.moveLimitSec)
      return 0;
    const full = s.moveLimitSec * 1e3;
    if (s.status !== "playing")
      return s.endReason === "timeout" && s.winner !== seat ? 0 : full;
    if (s.turn !== seat)
      return full;
    if (s.pauseX && s.pauseO)
      return Math.max(0, s.pausedRemainingMs ?? full);
    if (s.turnDeadline == null)
      return full;
    return Math.max(0, s.turnDeadline - now);
  }
  formatClock(ms) {
    const sec = Math.max(0, Math.ceil(ms / 1e3));
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  }
  onClock() {
    const now = Date.now();
    this.nowMs.set(now);
    const s = this.state();
    if (!s || s.status !== "playing" || !s.moveLimitSec || s.pauseX && s.pauseO)
      return;
    if (this.local() && this.localGame) {
      const next = localSettle(this.localGame, now);
      if (next !== this.localGame)
        this.setLocal(next);
      return;
    }
    if (s.turnDeadline != null && s.turnDeadline <= now && now >= this.nextDeadlinePull) {
      this.nextDeadlinePull = now + 1e3;
      this.poll(true);
    }
  }
  unlockAudio() {
    if (this.soundOn())
      this.sound.unlock();
  }
  toggleSound() {
    this.soundOn.update((v) => !v);
    localStorage.setItem("xo:sound", this.soundOn() ? "1" : "0");
    if (this.soundOn()) {
      this.sound.unlock();
      this.sound.plip();
    }
  }
  /** The piece a seat plays with (its own shape and colour). */
  piece(p) {
    const s = this.state();
    const seat = p === "X" ? s?.players.x : s?.players.o;
    return seat ? { shape: seat.shape, color: seat.color } : { shape: p === "X" ? "x" : "balloon", color: p === "X" ? "#ff5a6e" : "#4fc3f7" };
  }
  nameOf(p) {
    const s = this.state();
    return (p === "X" ? s?.players.x.name : s?.players.o?.name) ?? (p === "X" ? "Player X" : "Player O");
  }
  // ── customize ──
  async customize(patch) {
    if (patch.theme) {
      this.lobbyTheme.set(patch.theme);
      localStorage.setItem("xo:theme", patch.theme);
    }
    if (patch.name !== void 0) {
      localStorage.setItem(this.local() && this.styleSeat() === "O" ? "xo:name2" : "xo:name", patch.name.trim());
    }
    const s = this.state();
    if (!s)
      return;
    if (this.local() && this.localGame) {
      const seat = this.styleSeat() === "X" ? "x" : "o";
      const p = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, s.players[seat]), patch.name !== void 0 ? { name: patch.name.trim().slice(0, 20) || (seat === "x" ? "Player 1" : "Player 2") } : {}), patch.shape ? { shape: patch.shape } : {}), patch.color ? { color: patch.color } : {});
      this.setLocal(__spreadProps(__spreadValues({}, this.localGame), { state: __spreadProps(__spreadValues({}, s), { players: __spreadProps(__spreadValues({}, s.players), { [seat]: p }), theme: patch.theme ?? s.theme, version: s.version + 1 }) }));
      return;
    }
    try {
      this.applyState(await this.call("POST", `/${s.id}/customize`, patch));
    } catch (e) {
      this.flash(this.msg(e));
    }
  }
  toggleBat() {
    this.batMode.update((v) => !v);
    localStorage.setItem("xo:bat", this.batMode() ? "1" : "0");
  }
  setLobbyTheme(t) {
    this.lobbyTheme.set(t);
    localStorage.setItem("xo:theme", t);
  }
  // ── chat ──
  toggleChat() {
    this.chatOpen.update((v) => !v);
    this.menu.set(null);
  }
  toggleMenu(m) {
    this.menu.update((cur) => cur === m ? null : m);
  }
  /** "New game" from a game in play asks first (the game link still brings you back). */
  askNewGame() {
    const s = this.state();
    if (s && s.status === "playing" && s.moveCount > 0)
      this.menu.set("leave");
    else
      this.newGame();
  }
  async sendChat(typed) {
    const s = this.state();
    const text = typed.trim();
    if (!s || !text || this.sending())
      return;
    this.sending.set(true);
    try {
      const line = await this.call("POST", `/${s.id}/chat`, { text: text.slice(0, 200) });
      this.chatText.set("");
      this.mergeChat([line], false);
    } catch (e) {
      this.flash(this.msg(e));
    } finally {
      this.sending.set(false);
    }
  }
  /** Merges lines by their number; counts the other player's new lines as unread when asked and the chat is closed. */
  mergeChat(lines, countUnread) {
    const have = new Set(this.chat().map((l) => l.seq));
    const fresh = lines.filter((l) => !have.has(l.seq));
    if (!fresh.length)
      return;
    this.chat.update((old) => [...old, ...fresh].sort((a, b) => a.seq - b.seq).slice(-50));
    const mine = this.state()?.you;
    const theirs = fresh.filter((l) => l.p !== mine).length;
    if (countUnread && theirs && !this.chatOpen())
      this.unread.update((n) => n + theirs);
  }
  /** Fetches the whole (at most 50-line) chat when the poll says it moved past what we loaded. */
  async loadChat(target) {
    const id = this.gameId();
    if (!id || this.chatLoading)
      return;
    this.chatLoading = true;
    const gen = this.chatGen;
    try {
      const res = await this.call("GET", `/${id}/chat`);
      if (gen !== this.chatGen || id !== this.gameId())
        return;
      this.mergeChat(res.messages, this.chatPrimed);
      this.chatPrimed = true;
      this.chatSeq = Math.max(target, ...res.messages.map((m) => m.seq));
    } catch {
    } finally {
      this.chatLoading = false;
    }
  }
  // ── lobby actions ──
  pickPreset(p) {
    this.rows.set(p.rows);
    this.cols.set(p.cols);
    this.win.set(p.win);
    this.custom.set(false);
  }
  isPreset(p) {
    return !this.custom() && this.rows() === p.rows && this.cols() === p.cols && this.win() === p.win;
  }
  step(which, delta) {
    this.custom.set(true);
    const clamp2 = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    if (which === "rows")
      this.rows.set(clamp2(this.rows() + delta, 3, MAX_SIDE));
    if (which === "cols")
      this.cols.set(clamp2(this.cols() + delta, 3, MAX_SIDE));
    if (which === "win")
      this.win.set(clamp2(this.win() + delta, 3, this.maxWin()));
    if (this.win() > this.maxWin())
      this.win.set(this.maxWin());
  }
  setWin(w) {
    if (w > this.maxWin()) {
      this.rows.set(Math.max(this.rows(), w));
      this.cols.set(Math.max(this.cols(), w));
    }
    this.win.set(w);
    this.custom.set(true);
  }
  setMode(m) {
    this.mode.set(m);
    localStorage.setItem("xo:mode", m);
  }
  async create() {
    if (this.mode() === "local") {
      this.createLocal();
      return;
    }
    if (this.busy())
      return;
    this.busy.set(true);
    this.error.set(null);
    localStorage.setItem("xo:name", this.name().trim());
    try {
      const res = await this.call("POST", "", {
        rows: this.rows(),
        cols: this.cols(),
        winLength: this.win(),
        name: this.name(),
        passcode: this.passcode() || null,
        moveMinutes: this.moveMinutes()
      });
      this.save(res.gameId, { token: res.token, seat: "X" });
      this.token.set(res.token);
      this.applyState(res.state);
      await this.router.navigate(["/", res.gameId]);
    } catch (e) {
      this.error.set(this.msg(e));
    } finally {
      this.busy.set(false);
    }
  }
  /** Same computer: a new game in this browser, two names, the chosen board. */
  createLocal() {
    localStorage.setItem("xo:name", this.name().trim());
    localStorage.setItem("xo:name2", this.name2().trim());
    this.localGame = newLocal({
      rows: this.rows(),
      cols: this.cols(),
      win: this.win(),
      nameX: this.name().trim().slice(0, 20),
      nameO: this.name2().trim().slice(0, 20),
      theme: this.lobbyTheme(),
      moveLimitSec: this.moveMinutes() * 60
    });
    saveLocal(this.localGame);
    this.styleSeat.set("X");
    void this.router.navigate(["/", LOCAL_ID]);
  }
  setLocal(g) {
    this.localGame = g;
    saveLocal(g);
    this.state.set(g.state);
    if (this.showMoves())
      this.history.set({ rounds: g.rounds, current: g.current });
  }
  async join() {
    const id = this.gameId();
    if (!id || this.busy())
      return;
    this.busy.set(true);
    this.error.set(null);
    localStorage.setItem("xo:name", this.name().trim());
    try {
      const res = await this.call("POST", `/${id}/join`, { passcode: this.joinCode().trim(), name: this.name() });
      this.save(id, { token: res.token, seat: res.seat });
      this.token.set(res.token);
      this.applyState(res.state);
      this.poll(false);
    } catch (e) {
      this.error.set(this.msg(e));
    } finally {
      this.busy.set(false);
    }
  }
  // ── game actions ──
  async play(i) {
    const s = this.state();
    if (!s || !this.myTurn() || s.board[i] !== ".")
      return;
    if (this.local() && this.localGame) {
      const settled = localSettle(this.localGame, Date.now());
      if (settled !== this.localGame)
        this.setLocal(settled);
      if (settled.state.status !== "playing" || settled.state.pauseX && settled.state.pauseO)
        return;
      const g = localMove(settled, i);
      if (!g)
        return;
      this.setLocal(g);
      if (this.soundOn()) {
        this.sound.unlock();
        this.sound.plip();
      }
      return;
    }
    const r = Math.floor(i / s.cols), c = i % s.cols;
    this.pending.set(i);
    try {
      const st = await this.call("POST", `/${s.id}/move`, { row: r, col: c, version: s.version });
      this.pending.set(null);
      this.applyState(st);
    } catch (e) {
      this.pending.set(null);
      if (e?.body?.state)
        this.applyState(e.body.state);
      this.shake.set(i);
      setTimeout(() => this.shake.set(null), 450);
      this.flash(this.msg(e));
    }
  }
  async rematch() {
    const s = this.state();
    if (!s)
      return;
    if (this.local() && this.localGame) {
      this.setLocal(localRematch(this.localGame));
      return;
    }
    try {
      this.applyState(await this.call("POST", `/${s.id}/rematch`, { round: s.round }));
      this.history.set(null);
    } catch (e) {
      this.flash(this.msg(e));
    }
  }
  async toggleMoves() {
    this.toggleMenu("moves");
    if (this.showMoves())
      await this.loadHistory();
  }
  async copy(text, what) {
    try {
      await navigator.clipboard.writeText(text);
      this.flash(`${what} copied`);
    } catch {
      this.flash("Copy failed \u2014 select and copy by hand");
    }
  }
  async share() {
    const s = this.state();
    if (!s)
      return;
    const text = `Play tic-tac-toe with me! ${this.link()}  Passcode: ${s.passcode}`;
    const nav = navigator;
    if (nav.share) {
      try {
        await nav.share({ title: "Gomoku", text });
        return;
      } catch {
      }
    }
    await this.copy(text, "Invite");
  }
  newGame() {
    this.menu.set(null);
    void this.router.navigate(["/"]);
  }
  canPressPause(seat) {
    const s = this.state();
    return !!s && s.status === "playing" && (this.local() || s.you === seat);
  }
  /** The other player asked, and this one has not agreed yet. */
  canAgree() {
    const s = this.state();
    if (!s || this.local() || s.status !== "playing")
      return false;
    const mine = s.you === "X" ? s.pauseX : s.pauseO;
    const theirs = s.you === "X" ? s.pauseO : s.pauseX;
    return !!theirs && !mine;
  }
  pauseNote() {
    const s = this.state();
    if (!s || s.status !== "playing" || s.pauseX && s.pauseO)
      return "";
    const mine = !this.local() && (s.you === "X" && s.pauseX || s.you === "O" && s.pauseO);
    if (mine)
      return "Waiting for your friend to agree";
    if (s.pauseX)
      return `${s.players.x.name} wants to pause`;
    if (s.pauseO)
      return `${s.players.o?.name ?? "Player 2"} wants to pause`;
    return "";
  }
  async togglePause(seat) {
    const s = this.state();
    if (!s || s.status !== "playing")
      return;
    if (!this.local() && seat !== s.you)
      return;
    const want = !(seat === "X" ? s.pauseX : s.pauseO);
    if (this.local() && this.localGame) {
      this.setLocal(localPause(this.localGame, seat, want, Date.now()));
      return;
    }
    try {
      this.applyState(await this.call("POST", `/${s.id}/pause`, { want }));
    } catch (e) {
      if (e?.body?.state)
        this.applyState(e.body.state);
      this.flash(this.msg(e));
    }
  }
  coord(r, c) {
    return `${String.fromCharCode(65 + c)}${r + 1}`;
  }
  boardStyle() {
    const s = this.state();
    if (!s)
      return {};
    const gap = s.cols > 15 ? 2 : s.cols > 10 ? 3 : s.cols > 6 ? 5 : 8;
    const lab = s.rows > 9 ? 20 : s.cols > 10 ? 16 : 22;
    const extra = (n) => lab + (n + 1) * gap + 8;
    const cell = `max(2px, min(calc((100cqw - ${extra(s.cols)}px) / ${s.cols}), calc((100cqh - ${extra(s.rows)}px) / ${s.rows}), 110px))`;
    return {
      "grid-template-columns": `${lab}px repeat(${s.cols}, ${cell})`,
      "grid-template-rows": `${lab}px repeat(${s.rows}, ${cell})`,
      "--cell": cell,
      "--gap": `${gap}px`
    };
  }
  trackCell = (_, c) => c.i;
  // ── plumbing ──
  poll(immediate) {
    if (this.timer)
      clearTimeout(this.timer);
    const run = async () => {
      if (this.stopped)
        return;
      const id = this.gameId();
      if (!id || !this.token() || id === LOCAL_ID)
        return;
      let delay = 900;
      try {
        const st = await this.call("GET", `/${id}`);
        if (this.stopped || id !== this.gameId())
          return;
        this.netOk.set(true);
        this.failures = 0;
        if (this.pending() === null)
          this.applyState(st);
        const kept = this.loadSaved(id);
        if (kept?.prev) {
          if (st.you === kept.seat)
            this.save(id, { token: kept.token, seat: st.you });
          else {
            this.save(id, { token: kept.prev, seat: kept.seat });
            this.token.set(kept.prev);
            this.flash("That link is for the other player; you stay in your own seat");
            this.timer = setTimeout(run, 300);
            return;
          }
        }
      } catch (e) {
        this.netOk.set(e?.status ? true : false);
        if (e?.status === 401 && e?.body?.error === "Join this game with its passcode first.") {
          const kept = this.loadSaved(id);
          if (kept?.prev) {
            this.save(id, { token: kept.prev, seat: kept.seat });
            this.token.set(kept.prev);
            this.flash("That seat link did not work; you are back in your own seat");
            this.timer = setTimeout(run, 300);
            return;
          }
          this.forget(id);
          this.token.set(null);
          return;
        }
        if (e?.status === 404 && typeof e?.body?.error === "string") {
          this.error.set(this.msg(e));
          return;
        }
        this.failures++;
        delay = e?.status === 429 ? 1e4 : Math.min(1e4, 1e3 * 2 ** this.failures);
      }
      const hidden = typeof document !== "undefined" && document.visibilityState === "hidden";
      this.timer = setTimeout(run, hidden ? Math.max(delay, 4e3) : delay);
    };
    this.timer = setTimeout(run, immediate ? 0 : 900);
  }
  applyState(st) {
    const prev = this.state();
    if (prev && prev.id === st.id && st.version < prev.version)
      return;
    this.state.set(this.anchorClock(st));
    const seq = st.chatSeq ?? 0;
    if (seq < this.chatSeq) {
      this.chatSeq = 0;
      this.chat.set([]);
    }
    if (seq === 0)
      this.chatPrimed = true;
    if (seq > this.chatSeq)
      void this.loadChat(seq);
    if (prev && st.round !== prev.round)
      this.history.set(null);
    if (prev && prev.id === st.id && st.round === prev.round && st.moveCount > prev.moveCount && st.lastMove && st.board[st.lastMove.r * st.cols + st.lastMove.c] !== st.you && this.soundOn()) {
      this.sound.plip();
    }
    if (st.version !== this.lastVersion) {
      this.lastVersion = st.version;
      if (this.showMoves())
        void this.loadHistory();
    }
  }
  /** Turns the server's remaining milliseconds into a deadline on this device's clock. */
  anchorClock(st) {
    const moveLimitSec = st.moveLimitSec ?? 0;
    const pauseX = !!st.pauseX;
    const pauseO = !!st.pauseO;
    const paused = st.status === "playing" && (st.paused || pauseX && pauseO);
    const base = __spreadProps(__spreadValues({}, st), { moveLimitSec, pauseX, pauseO, paused, endReason: st.endReason === "timeout" ? "timeout" : null });
    if (typeof st.clockXMs !== "number" && typeof st.clockOMs !== "number")
      return base;
    const remain = (st.turn === "X" ? st.clockXMs : st.clockOMs) ?? moveLimitSec * 1e3;
    if (st.status === "playing" && paused)
      return __spreadProps(__spreadValues({}, base), { turnDeadline: null, pausedRemainingMs: remain });
    if (st.status === "playing")
      return __spreadProps(__spreadValues({}, base), { pausedRemainingMs: null, turnDeadline: Date.now() + remain });
    return __spreadProps(__spreadValues({}, base), { turnDeadline: null });
  }
  async loadHistory() {
    const id = this.gameId();
    if (!id)
      return;
    if (this.local()) {
      if (this.localGame)
        this.history.set({ rounds: this.localGame.rounds, current: this.localGame.current });
      return;
    }
    try {
      const h = await this.call("GET", `/${id}/history`);
      if (id === this.gameId())
        this.history.set(h);
    } catch {
    }
  }
  async call(method, path, body) {
    const headers = { "X-Requested-With": "XMLHttpRequest" };
    if (body !== void 0)
      headers["Content-Type"] = "application/json";
    const t = this.token();
    if (t)
      headers["X-Play-Token"] = t;
    const res = await fetch(this.api + path, {
      method,
      headers,
      body: body === void 0 ? void 0 : JSON.stringify(body),
      cache: "no-store",
      credentials: "omit"
    });
    const data = res.status === 204 ? null : await res.json().catch(() => null);
    if (!res.ok)
      throw { status: res.status, body: data };
    return data;
  }
  msg(e) {
    if (e?.status === 429)
      return "Slow down a little \u{1F642}";
    return e?.body?.error ?? (e?.status ? `Something went wrong (${e.status})` : "Connection problem \u2014 retrying");
  }
  flash(text) {
    this.toast.set(text);
    setTimeout(() => {
      if (this.toast() === text)
        this.toast.set(null);
    }, 2200);
  }
  takeSeatFromLink(id) {
    const m = /(?:^#|&)seat=([0-9a-f]{16,128})(?:&|$)/.exec(location.hash);
    if (!m)
      return;
    const old = this.loadSaved(id);
    const keep = old?.prev ?? old?.token;
    this.save(id, __spreadValues({ token: m[1], seat: old?.seat ?? "X" }, keep && keep !== m[1] ? { prev: keep } : {}));
    history.replaceState(history.state, "", location.pathname + location.search);
  }
  loadSaved(id) {
    try {
      return JSON.parse(localStorage.getItem(`xo:game:${id}`) ?? "null");
    } catch {
      return null;
    }
  }
  save(id, s) {
    localStorage.setItem(`xo:game:${id}`, JSON.stringify(s.prev ? { token: s.token, seat: s.seat, prev: s.prev } : { token: s.token, seat: s.seat }));
  }
  forget(id) {
    localStorage.removeItem(`xo:game:${id}`);
  }
  static \u0275fac = function XoGamePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _XoGamePage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _XoGamePage, selectors: [["app-xo-game"]], viewQuery: function XoGamePage_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.musicCmp, XoMusicComponent, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, hostVars: 4, hostBindings: function XoGamePage_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("pointerup", function XoGamePage_pointerup_HostBindingHandler() {
        return ctx.unlockAudio();
      })("click", function XoGamePage_click_HostBindingHandler() {
        return ctx.unlockAudio();
      })("keydown.escape", function XoGamePage_keydown_escape_HostBindingHandler() {
        return ctx.menu.set(null);
      }, \u0275\u0275resolveDocument);
    }
    if (rf & 2) {
      \u0275\u0275styleProp("padding-right", ctx.chatSpace(), "px")("--chat-space", ctx.chatSpace(), "px");
    }
  }, decls: 61, vars: 8, consts: [["pieceTpl", ""], ["switchesTpl", ""], ["music", ""], [1, "xo-root"], ["aria-hidden", "true", 1, "sky"], ["viewBox", "0 0 1200 800", "preserveAspectRatio", "xMidYMid slice"], ["id", "xoSky", "x1", "0", "y1", "0", "x2", "0", "y2", "1"], ["offset", "0", 1, "ga"], ["offset", ".55", 1, "gb"], ["offset", "1", 1, "gc"], ["id", "xoHalo"], ["offset", "0", 1, "h0"], ["offset", ".35", 1, "h1"], ["offset", "1", 1, "h2"], ["width", "1200", "height", "800", "fill", "url(#xoSky)"], ["fill", "none", "stroke-linecap", "round", 1, "strokes"], ["d", "M-50 120 C150 60 300 180 480 120 S800 40 1000 110 S1250 160 1300 120", "stroke-width", "14", "stroke-dasharray", "40 18", 1, "k1"], ["d", "M-50 160 C140 110 320 220 500 160 S820 80 1020 150 S1250 200 1300 170", "stroke-width", "8", "stroke-dasharray", "26 14", 1, "k2"], ["d", "M-50 260 C200 200 380 330 600 260 S900 180 1100 250 S1260 300 1300 270", "stroke-width", "16", "stroke-dasharray", "50 20", 1, "k3"], ["d", "M-50 300 C210 250 390 370 610 300 S910 220 1110 290", "stroke-width", "6", "stroke-dasharray", "18 12", 1, "k4"], ["d", "M-50 420 C220 360 400 480 640 420 S940 340 1150 410 S1260 450 1300 430", "stroke-width", "12", "stroke-dasharray", "34 16", 1, "k1"], ["d", "M-50 470 C230 420 410 530 650 470 S950 390 1160 460", "stroke-width", "5", "stroke-dasharray", "14 12", 1, "k5"], ["d", "M620 300 c-60 -70 60 -140 130 -80 c90 80 -10 200 -120 150 c-150 -70 -40 -280 120 -260 c180 30 210 260 40 330", "stroke-width", "10", "stroke-dasharray", "30 14", 1, "spin", "k5"], ["d", "M620 300 c-40 -40 40 -90 90 -50 c60 50 -10 130 -80 100", "stroke-width", "7", "stroke-dasharray", "20 10", 1, "spin", "k6"], [1, "stars"], ["transform", "translate(140 90)"], ["r", "46", "fill", "url(#xoHalo)"], ["r", "12", 1, "core"], ["transform", "translate(360 220)"], ["r", "34", "fill", "url(#xoHalo)"], ["r", "9", 1, "core"], ["transform", "translate(880 70)"], ["r", "40", "fill", "url(#xoHalo)"], ["r", "10", 1, "core"], ["transform", "translate(980 330)"], ["r", "30", "fill", "url(#xoHalo)"], ["r", "8", 1, "core"], ["transform", "translate(250 400)"], ["r", "28", "fill", "url(#xoHalo)"], ["r", "7", 1, "core"], ["transform", "translate(560 90)"], ["r", "26", "fill", "url(#xoHalo)"], ["transform", "translate(1080 120)", 1, "moon"], ["r", "90", "fill", "url(#xoHalo)"], ["r", "44", 1, "moon-face"], ["cx", "18", "cy", "-10", "r", "40", 1, "moon-cut"], ["d", "M0 640 C200 590 350 660 520 620 S860 580 1200 630 L1200 800 L0 800 Z", 1, "hill1"], ["d", "M0 700 C260 660 480 730 760 690 S1050 670 1200 700 L1200 800 L0 800 Z", 1, "hill2"], ["d", "M150 800 C120 700 150 640 140 560 C135 480 170 420 165 330 C185 420 215 470 205 560 C200 640 235 700 210 800 Z", 1, "tree"], ["d", "M170 360 C160 450 190 520 175 640", "stroke-width", "5", "fill", "none", "stroke-dasharray", "16 10", 1, "tree-line"], ["aria-hidden", "true", 1, "confetti", 3, "left", "animation-delay", "animation-duration", "background", "rotate"], ["role", "status", 1, "toast", "pop-in"], [3, "day"], ["viewBox", "0 0 100 100", "aria-hidden", "true", 1, "piece"], ["d", "M27 27 L73 73", 1, "stroke", "s1"], ["d", "M73 27 L27 73", 1, "stroke", "s2"], ["d", "M31 25 L40 34", 1, "shine"], ["cx", "50", "cy", "50", "r", "27", 1, "stroke", "ring"], ["d", "M31 38 C33 32 37 28 43 26", 1, "shine"], ["cx", "50", "cy", "50", "r", "36", 1, "fill"], ["cx", "37", "cy", "44", "r", "4.5", 1, "eye"], ["cx", "63", "cy", "44", "r", "4.5", 1, "eye"], ["d", "M34 60 Q50 76 66 60", 1, "mouth"], ["cx", "36", "cy", "30", "rx", "5", "ry", "7", "transform", "rotate(-25 36 30)", 1, "shine-fill"], ["d", "M30 38 L40 48 M40 38 L30 48", 1, "mouth"], ["d", "M60 38 L70 48 M70 38 L60 48", 1, "mouth"], ["d", "M34 62 Q50 78 66 62", 1, "mouth"], ["d", "M50 79 C46 86 55 90 50 98", 1, "string"], ["d", "M50 8 C30 8 18 24 18 42 C18 60 34 74 50 76 C66 74 82 60 82 42 C82 24 70 8 50 8 Z", 1, "fill", "body"], ["d", "M45 80 L50 75 L55 80 Z", 1, "fill", "knot"], ["cx", "37", "cy", "28", "rx", "6", "ry", "10", "transform", "rotate(-25 37 28)", 1, "shine-fill"], ["d", "M50 10 L61 37 L90 39 L67 57 L75 86 L50 70 L25 86 L33 57 L10 39 L39 37 Z", 1, "fill"], ["cx", "42", "cy", "34", "rx", "4", "ry", "7", "transform", "rotate(-30 42 34)", 1, "shine-fill"], ["d", "M50 86 C20 66 10 48 14 33 C18 18 38 14 50 30 C62 14 82 18 86 33 C90 48 80 66 50 86 Z", 1, "fill"], ["cx", "30", "cy", "32", "rx", "5", "ry", "8", "transform", "rotate(-35 30 32)", 1, "shine-fill"], ["type", "button", "role", "switch", 1, "sw", 3, "click"], ["aria-hidden", "true", 1, "knob"], ["data-xo-seat", "sit", 1, "brand"], ["aria-hidden", "true", 1, "logo"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "lo"], ["data-xo-nofly", "", 1, "card", "lobby", "pop-in"], ["role", "radiogroup", "aria-label", "How do you play?", 1, "mode"], ["type", "button", "role", "radio", 3, "click"], [1, "ico"], [1, "field"], [1, "row2"], [1, "chips"], ["type", "button", 1, "chip", 3, "on"], ["type", "button", 1, "chip", 3, "click"], [1, "hint"], [1, "drop"], ["type", "button", 1, "drop-btn", 3, "click"], ["aria-hidden", "true", 1, "chev"], [1, "drop-body", "pop-in"], [1, "err", "shake-it"], ["type", "button", 1, "btn", "primary", "big", 3, "click", "disabled"], ["type", "text", "maxlength", "20", "placeholder", "e.g. Nino", 3, "input", "value"], ["type", "text", "maxlength", "20", "placeholder", "e.g. Anano", 3, "input", "value"], [1, "custom"], [1, "stepper"], ["type", "button", "aria-label", "Fewer rows", 3, "click"], ["type", "button", "aria-label", "More rows", 3, "click"], ["type", "button", "aria-label", "Fewer columns", 3, "click"], ["type", "button", "aria-label", "More columns", 3, "click"], ["type", "button", "aria-label", "Shorter line", 3, "click"], ["type", "button", "aria-label", "Longer line", 3, "click"], [1, "chips", "small"], ["type", "button", 1, "chip", "mini", "theme-chip", 3, "on"], [1, "sw2"], [3, "ngTemplateOutlet"], ["type", "button", 1, "chip", "mini", "theme-chip", 3, "click"], ["type", "text", "maxlength", "12", "inputmode", "numeric", "placeholder", "auto 6 digits", 3, "input", "value"], [1, "brand"], ["data-xo-nofly", "", 1, "card", "join", "pop-in"], [1, "muted"], ["type", "text", "maxlength", "12", "inputmode", "numeric", "autocomplete", "one-time-code", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022", 1, "code", 3, "input", "keyup.enter", "value"], ["type", "button", 1, "btn", "ghost", 3, "click"], ["data-xo-seat", "hang", 1, "topbar"], [1, "pl", "px"], [1, "mk"], [1, "nm"], [1, "dot", 3, "title"], [1, "clk", 3, "run", "hot", "dead"], ["type", "button", 1, "pbtn", 3, "on", "held"], ["title", "Asked to pause", 1, "pask"], [1, "pts"], [1, "mid"], [1, "draws"], [1, "rule"], [1, "pl", "po"], [1, "nm", "muted"], [1, "status-row"], [1, "status"], [1, "pill-mk"], [1, "net"], [1, "stage"], ["data-xo-nofly", "", "role", "grid", 1, "board"], ["aria-hidden", "true", 1, "axis", "corner"], ["aria-hidden", "true", 1, "axis"], [1, "overlay", "card", "pop-in"], [1, "overlay", "card", "result", "pop-in", 3, "win"], ["aria-hidden", "true", 1, "scrim"], ["aria-label", "Game tools", "data-xo-seat", "sit", 1, "dock"], ["type", "button", "aria-label", "Style", 1, "dk", 3, "click"], [1, "ic"], [1, "lb"], ["type", "button", "aria-label", "Moves", 1, "dk", 3, "click"], ["type", "button", "aria-label", "Music", 1, "dk", 3, "click"], ["type", "button", "aria-label", "More", 1, "dk", 3, "click"], [3, "closePanel", "panelOpen"], ["role", "dialog", "aria-label", "Invite", 1, "xo-pop"], ["role", "dialog", "aria-label", "Style", 1, "xo-pop"], ["role", "dialog", "aria-label", "Moves", 1, "xo-pop"], ["role", "dialog", "aria-label", "More", 1, "xo-pop"], ["role", "alertdialog", "aria-label", "Leave this game?", 1, "xo-pop"], [3, "lines", "you", "seats", "sending", "wide", "open", "width", "text"], [1, "clk"], ["type", "button", 1, "pbtn", 3, "click"], [1, "pause-note"], ["type", "button", 1, "btn", "small"], ["type", "button", 1, "btn", "small", 3, "click"], ["type", "button", "role", "gridcell", 1, "cell", 3, "click", "disabled"], [1, "hint-mk"], ["aria-hidden", "true", 1, "waiting-dots"], ["type", "button", 1, "btn", "primary", 3, "click"], [1, "overlay", "card", "result", "pop-in"], [1, "big-emoji"], ["type", "button", 1, "btn", "primary", "big", 3, "click"], ["aria-hidden", "true", 1, "scrim", 3, "click"], ["type", "button", "aria-label", "Chat", 1, "dk", 3, "click"], [1, "badge"], ["type", "button", "aria-label", "Invite", 1, "dk", 3, "click"], [1, "pop-head"], ["type", "button", "aria-label", "Close", 1, "x", 3, "click"], [1, "kv"], [1, "copyrow"], [1, "linkbox"], [1, "codebox"], [1, "more-info"], [1, "muted", "small-note"], ["role", "radiogroup", "aria-label", "Which player", 1, "seg2"], ["type", "text", "maxlength", "20", 3, "change", "value"], [1, "swatches"], ["type", "button", 1, "shape-btn", 3, "on"], ["type", "button", 1, "color-btn", 3, "on", "background"], ["type", "button", 1, "shape-btn", 3, "click"], ["type", "button", 1, "color-btn", 3, "click"], [1, "mlist"], [1, "rounds"], [3, "openChange", "widthChange", "textChange", "send", "lines", "you", "seats", "sending", "wide", "open", "width", "text"], [1, "card", "pop-in", "loading"], [1, "err"], ["aria-hidden", "true", 1, "confetti"]], template: function XoGamePage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, XoGamePage_ng_template_0_Template, 8, 6, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(2, XoGamePage_ng_template_2_Template, 12, 6, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementStart(4, "div", 3)(5, "div", 4);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(6, "svg", 5)(7, "defs")(8, "linearGradient", 6);
      \u0275\u0275element(9, "stop", 7)(10, "stop", 8)(11, "stop", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "radialGradient", 10);
      \u0275\u0275element(13, "stop", 11)(14, "stop", 12)(15, "stop", 13);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(16, "rect", 14);
      \u0275\u0275elementStart(17, "g", 15);
      \u0275\u0275element(18, "path", 16)(19, "path", 17)(20, "path", 18)(21, "path", 19)(22, "path", 20)(23, "path", 21)(24, "path", 22)(25, "path", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "g", 24)(27, "g", 25);
      \u0275\u0275element(28, "circle", 26)(29, "circle", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "g", 28);
      \u0275\u0275element(31, "circle", 29)(32, "circle", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "g", 31);
      \u0275\u0275element(34, "circle", 32)(35, "circle", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "g", 34);
      \u0275\u0275element(37, "circle", 35)(38, "circle", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "g", 37);
      \u0275\u0275element(40, "circle", 38)(41, "circle", 39);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "g", 40);
      \u0275\u0275element(43, "circle", 41)(44, "circle", 39);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "g", 42);
      \u0275\u0275element(46, "circle", 43)(47, "circle", 44)(48, "circle", 45);
      \u0275\u0275elementEnd();
      \u0275\u0275element(49, "path", 46)(50, "path", 47)(51, "path", 48)(52, "path", 49);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(53, XoGamePage_Conditional_53_Template, 64, 26)(54, XoGamePage_Conditional_54_Template, 21, 6)(55, XoGamePage_Conditional_55_Template, 75, 64)(56, XoGamePage_Conditional_56_Template, 6, 1);
      \u0275\u0275repeaterCreate(57, XoGamePage_For_58_Template, 1, 10, "i", 50, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275conditionalCreate(59, XoGamePage_Conditional_59_Template, 2, 1, "div", 51);
      \u0275\u0275conditionalCreate(60, XoGamePage_Conditional_60_Template, 1, 1, "app-xo-bat", 52);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_5_0;
      \u0275\u0275advance(4);
      \u0275\u0275classProp("in-game", !!ctx.state() && !!ctx.token())("radio-on", ctx.radioOn());
      \u0275\u0275attribute("data-theme", ctx.theme());
      \u0275\u0275advance(49);
      \u0275\u0275conditional(!ctx.gameId() ? 53 : !ctx.token() ? 54 : (tmp_5_0 = ctx.state()) ? 55 : 56, tmp_5_0);
      \u0275\u0275advance(4);
      \u0275\u0275repeater(ctx.confetti());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.toast() ? 59 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.batMode() ? 60 : -1);
    }
  }, dependencies: [NgTemplateOutlet, XoBatComponent, XoChatComponent, XoMusicComponent], styles: ['\n.xo-root[_ngcontent-%COMP%] {\n  --sky-a: #0d1f5c;\n  --sky-b: #1f4aa0;\n  --sky-c: #2f6cb8;\n  --k1: #4f7fc4;\n  --k2: #7fa6d8;\n  --k3: #3a69b0;\n  --k4: #93b7e0;\n  --k5: #b8cfea;\n  --k6: #e9cf7e;\n  --halo: #f2cf5b;\n  --core: #f7ecc0;\n  --moon: #efd06a;\n  --hill1: #1b2f66;\n  --hill2: #132350;\n  --tree: #0f2a22;\n  --tree-line: #2c5a3e;\n}\n.xo-root[data-theme=dusk][_ngcontent-%COMP%] {\n  --sky-a: #241b45;\n  --sky-b: #5b3a68;\n  --sky-c: #a8667a;\n  --k1: #7d5f9e;\n  --k2: #c493aa;\n  --k3: #6a4d88;\n  --k4: #d9b0bd;\n  --k5: #e8cbc6;\n  --k6: #f2c58e;\n  --halo: #f6c486;\n  --core: #f8e3c4;\n  --moon: #f5d19c;\n  --hill1: #33244a;\n  --hill2: #241a38;\n  --tree: #1a1230;\n  --tree-line: #4a3866;\n}\n.xo-root[data-theme=forest][_ngcontent-%COMP%] {\n  --sky-a: #0e2620;\n  --sky-b: #1d4538;\n  --sky-c: #356550;\n  --k1: #467e62;\n  --k2: #8bbd9a;\n  --k3: #346650;\n  --k4: #a8d0b2;\n  --k5: #c6e2cb;\n  --k6: #dfe59a;\n  --halo: #dfe78f;\n  --core: #eef2c8;\n  --moon: #e6eaa8;\n  --hill1: #163628;\n  --hill2: #0e271d;\n  --tree: #081a12;\n  --tree-line: #2b5a40;\n}\n.xo-root[data-theme=ocean][_ngcontent-%COMP%] {\n  --sky-a: #06243a;\n  --sky-b: #0d4565;\n  --sky-c: #17708e;\n  --k1: #2a7ca4;\n  --k2: #72b8d0;\n  --k3: #20678c;\n  --k4: #95cfe0;\n  --k5: #bfe3ee;\n  --k6: #a8ecf0;\n  --halo: #aee9f5;\n  --core: #e1f6fb;\n  --moon: #d6f1f8;\n  --hill1: #0a3650;\n  --hill2: #07283e;\n  --tree: #062033;\n  --tree-line: #165070;\n}\n.xo-root[data-theme=ocean][_ngcontent-%COMP%]   .tree[_ngcontent-%COMP%], \n.xo-root[data-theme=ocean][_ngcontent-%COMP%]   .tree-line[_ngcontent-%COMP%] {\n  display: none;\n}\n.xo-root[data-theme=day][_ngcontent-%COMP%] {\n  --sky-a: #5aa9e6;\n  --sky-b: #8cc8f0;\n  --sky-c: #cfe9f7;\n  --k1: #ffffff;\n  --k2: #eaf5fc;\n  --k3: #f6fbff;\n  --k4: #ffffff;\n  --k5: #ffffff;\n  --k6: #ffe39a;\n  --halo: #ffe08a;\n  --core: #fff6d6;\n  --moon: #ffd54f;\n  --hill1: #6fb36b;\n  --hill2: #4e9a55;\n  --tree: #2f6b3a;\n  --tree-line: #5c9e5f;\n}\n.xo-root[data-theme=day][_ngcontent-%COMP%]   .sky[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%], \n.xo-root[data-theme=day][_ngcontent-%COMP%]   .sky[_ngcontent-%COMP%]   .moon-cut[_ngcontent-%COMP%] {\n  display: none;\n}\n.xo-root[data-theme=day][_ngcontent-%COMP%]   .sky[_ngcontent-%COMP%]   .strokes[_ngcontent-%COMP%]   path[_ngcontent-%COMP%] {\n  opacity: 0.55;\n}\n.xo-root[data-theme=day][_ngcontent-%COMP%]   .sky[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  opacity: 0.25;\n}\n.xo-root[data-theme=day][_ngcontent-%COMP%]   .sky[_ngcontent-%COMP%]::after {\n  background:\n    radial-gradient(\n      ellipse at 50% 45%,\n      rgba(8, 12, 35, 0) 45%,\n      rgba(8, 12, 35, 0.18) 100%);\n}\n.xo-root[data-theme=day][_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: #1d2a5c;\n  text-shadow: 0 2px 12px rgba(255, 255, 255, 0.6);\n}\n.sky[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n.sky[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n.sky[_ngcontent-%COMP%]   .ga[_ngcontent-%COMP%] {\n  stop-color: var(--sky-a);\n  transition: stop-color 1.2s;\n}\n.sky[_ngcontent-%COMP%]   .gb[_ngcontent-%COMP%] {\n  stop-color: var(--sky-b);\n  transition: stop-color 1.2s;\n}\n.sky[_ngcontent-%COMP%]   .gc[_ngcontent-%COMP%] {\n  stop-color: var(--sky-c);\n  transition: stop-color 1.2s;\n}\n.sky[_ngcontent-%COMP%]   .h0[_ngcontent-%COMP%] {\n  stop-color: var(--core);\n}\n.sky[_ngcontent-%COMP%]   .h1[_ngcontent-%COMP%] {\n  stop-color: var(--halo);\n  stop-opacity: 0.75;\n}\n.sky[_ngcontent-%COMP%]   .h2[_ngcontent-%COMP%] {\n  stop-color: var(--halo);\n  stop-opacity: 0;\n}\n.sky[_ngcontent-%COMP%]   .k1[_ngcontent-%COMP%] {\n  stroke: var(--k1);\n}\n.sky[_ngcontent-%COMP%]   .k2[_ngcontent-%COMP%] {\n  stroke: var(--k2);\n}\n.sky[_ngcontent-%COMP%]   .k3[_ngcontent-%COMP%] {\n  stroke: var(--k3);\n}\n.sky[_ngcontent-%COMP%]   .k4[_ngcontent-%COMP%] {\n  stroke: var(--k4);\n}\n.sky[_ngcontent-%COMP%]   .k5[_ngcontent-%COMP%] {\n  stroke: var(--k5);\n}\n.sky[_ngcontent-%COMP%]   .k6[_ngcontent-%COMP%] {\n  stroke: var(--k6);\n}\n.sky[_ngcontent-%COMP%]   .core[_ngcontent-%COMP%] {\n  fill: var(--core);\n}\n.sky[_ngcontent-%COMP%]   .moon-face[_ngcontent-%COMP%] {\n  fill: var(--moon);\n}\n.sky[_ngcontent-%COMP%]   .moon-cut[_ngcontent-%COMP%] {\n  fill: var(--sky-a);\n}\n.sky[_ngcontent-%COMP%]   .hill1[_ngcontent-%COMP%] {\n  fill: var(--hill1);\n}\n.sky[_ngcontent-%COMP%]   .hill2[_ngcontent-%COMP%] {\n  fill: var(--hill2);\n}\n.sky[_ngcontent-%COMP%]   .tree[_ngcontent-%COMP%] {\n  fill: var(--tree);\n}\n.sky[_ngcontent-%COMP%]   .tree-line[_ngcontent-%COMP%] {\n  stroke: var(--tree-line);\n}\n.sky[_ngcontent-%COMP%]   .strokes[_ngcontent-%COMP%]   path[_ngcontent-%COMP%] {\n  opacity: 0.75;\n  animation: _ngcontent-%COMP%_drift 52s steps(1040) infinite;\n}\n.sky[_ngcontent-%COMP%]   .strokes[_ngcontent-%COMP%]   path[_ngcontent-%COMP%]:nth-child(even) {\n  animation-duration: 72s;\n  animation-timing-function: steps(1440);\n  animation-direction: reverse;\n}\n@keyframes _ngcontent-%COMP%_drift {\n  to {\n    stroke-dashoffset: -232;\n  }\n}\n.sky[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%] {\n  transform-origin: 650px 280px;\n  animation: _ngcontent-%COMP%_swirl 160s linear infinite !important;\n}\n@keyframes _ngcontent-%COMP%_swirl {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.sky[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%]   g[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_twinkle 10s steps(20) infinite;\n  transform-box: fill-box;\n  transform-origin: center;\n}\n.sky[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%]   g[_ngcontent-%COMP%]:nth-child(2n) {\n  animation-delay: -2s;\n}\n.sky[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%]   g[_ngcontent-%COMP%]:nth-child(3n) {\n  animation-delay: -3.5s;\n}\n@keyframes _ngcontent-%COMP%_twinkle {\n  0%, 100% {\n    opacity: 0.75;\n    scale: 1;\n  }\n  10%, 90% {\n    opacity: 0.766;\n    scale: 1.0065;\n  }\n  20%, 80% {\n    opacity: 0.816;\n    scale: 1.0266;\n  }\n  30%, 70% {\n    opacity: 0.884;\n    scale: 1.0534;\n  }\n  40%, 60% {\n    opacity: 0.934;\n    scale: 1.0735;\n  }\n  50% {\n    opacity: 0.95;\n    scale: 1.08;\n  }\n}\n.sky[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    radial-gradient(\n      ellipse at 50% 45%,\n      rgba(8, 12, 35, 0) 35%,\n      rgba(8, 12, 35, 0.45) 100%);\n}', '\n[_nghost-%COMP%] {\n  --ink: #e6e9f2;\n  --muted: #9aa3c2;\n  --panel: rgba(20, 25, 54, 0.8);\n  --panel-solid: #1a2046;\n  --panel-2: #232a58;\n  --line: rgba(150, 160, 225, 0.2);\n  --accent: #8b7cf6;\n  --accent-2: #c77d98;\n  --gold: #f2d27a;\n  --ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --dock-h: 64px;\n  --chat-space: 0px;\n  display: block;\n  height: calc(100dvh - var(--app-banner-h, 0px));\n  overflow: hidden;\n  box-sizing: border-box;\n  color: var(--ink);\n  font-family:\n    ui-rounded,\n    "SF Pro Rounded",\n    "Nunito",\n    "Quicksand",\n    "Segoe UI",\n    system-ui,\n    sans-serif;\n  background: #10173a;\n  scrollbar-color: rgba(139, 124, 246, 0.45) transparent;\n}\n[_nghost-%COMP%]   *[_ngcontent-%COMP%] {\n  scrollbar-width: thin;\n  scrollbar-color: rgba(139, 124, 246, 0.45) transparent;\n}\n[_nghost-%COMP%]   *[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n[_nghost-%COMP%]   *[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n[_nghost-%COMP%]   *[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: rgba(139, 124, 246, 0.45);\n  border-radius: 6px;\n}\n[_nghost-%COMP%]   *[_ngcontent-%COMP%]::-webkit-scrollbar-button {\n  display: none;\n  height: 0;\n}\n.xo-root[_ngcontent-%COMP%] {\n  position: relative;\n  height: 100%;\n  max-width: 760px;\n  margin: 0 auto;\n  padding: 16px 14px;\n  box-sizing: border-box;\n  display: grid;\n  grid-template-rows: auto minmax(0, 1fr);\n  align-content: start;\n  gap: 14px;\n  justify-items: center;\n}\n.xo-root.in-game[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  grid-template-rows: auto auto minmax(0, 1fr);\n  gap: 8px;\n  padding: 10px 12px calc(var(--dock-h) + 18px);\n}\n.brand[_ngcontent-%COMP%], \n.card[_ngcontent-%COMP%], \n.topbar[_ngcontent-%COMP%], \n.status-row[_ngcontent-%COMP%], \n.stage[_ngcontent-%COMP%], \n.toast[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n}\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.brand[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: clamp(22px, 5vw, 30px);\n  font-weight: 800;\n  letter-spacing: 0.5px;\n  color: #f1e9cf;\n  text-shadow: 0 2px 14px rgba(242, 210, 122, 0.35);\n}\n.logo[_ngcontent-%COMP%] {\n  display: inline-flex;\n  gap: 2px;\n}\n.logo[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 26px;\n  height: 26px;\n  animation: _ngcontent-%COMP%_bob 3.6s ease-in-out infinite;\n}\n.logo[_ngcontent-%COMP%]   .lo[_ngcontent-%COMP%] {\n  animation-delay: -1.8s;\n}\n@keyframes _ngcontent-%COMP%_bob {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-4px);\n  }\n}\n.card[_ngcontent-%COMP%] {\n  width: 100%;\n  background: var(--panel);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  border: 1px solid var(--line);\n  border-radius: 22px;\n  box-shadow: 0 14px 36px rgba(4, 8, 30, 0.45);\n  padding: 18px;\n  box-sizing: border-box;\n}\n.lobby[_ngcontent-%COMP%], \n.join[_ngcontent-%COMP%], \n.loading[_ngcontent-%COMP%] {\n  max-width: 520px;\n  display: grid;\n  gap: 10px;\n  align-content: start;\n  align-self: start;\n  max-height: 100%;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n}\nh2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--ink);\n}\nh3[_ngcontent-%COMP%] {\n  margin: 2px 0 8px;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--muted);\n  text-transform: uppercase;\n  letter-spacing: 0.8px;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--muted);\n  margin: 0;\n}\n.hint[_ngcontent-%COMP%] {\n  margin: -4px 0 0;\n  text-align: center;\n  color: var(--muted);\n  font-size: 14px;\n}\n.hint[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  color: var(--gold);\n}\n.field[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 6px;\n}\n.field[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 14px;\n  color: var(--ink);\n}\n.field[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-weight: 500;\n}\ninput[type=text][_ngcontent-%COMP%] {\n  font: inherit;\n  font-size: 16px;\n  padding: 12px 14px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  color: var(--ink);\n  outline: none;\n  transition: border-color 0.4s, box-shadow 0.4s;\n}\ninput[type=text][_ngcontent-%COMP%]::placeholder {\n  color: #6f789c;\n}\ninput[type=text][_ngcontent-%COMP%]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 4px rgba(139, 124, 246, 0.18);\n}\ninput.code[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 26px;\n  letter-spacing: 8px;\n  font-weight: 800;\n}\n.chips[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));\n  gap: 8px;\n}\n.chips.small[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));\n}\n.chip[_ngcontent-%COMP%] {\n  font: inherit;\n  cursor: pointer;\n  display: grid;\n  gap: 2px;\n  text-align: left;\n  padding: 10px 12px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  color: var(--ink);\n  transition:\n    transform 0.4s var(--ease),\n    border-color 0.4s,\n    background 0.4s;\n}\n.chip[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.chip[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 12px;\n}\n.chip[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  border-color: rgba(139, 124, 246, 0.5);\n}\n.chip.on[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n  background: #2a2f63;\n  box-shadow: inset 0 0 0 1px var(--accent);\n}\n.chip.mini[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 13px;\n  padding: 8px;\n}\n.theme-chip[data-t=night][_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #0d1f5c,\n      #2f6cb8);\n}\n.theme-chip[data-t=dusk][_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #241b45,\n      #a8667a);\n}\n.theme-chip[data-t=forest][_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #0e2620,\n      #356550);\n}\n.theme-chip[data-t=ocean][_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #06243a,\n      #17708e);\n}\n.theme-chip[data-t=day][_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #5aa9e6,\n      #cfe9f7);\n  color: #1d2a5c;\n}\n.theme-chip.on[_ngcontent-%COMP%] {\n  box-shadow: inset 0 0 0 2px var(--gold);\n  border-color: var(--gold);\n}\n.custom[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 10px;\n  padding: 12px;\n  border-radius: 16px;\n  background: rgba(35, 42, 88, 0.55);\n  border: 1px dashed var(--line);\n}\n.stepper[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 40px 48px 40px;\n  align-items: center;\n  gap: 6px;\n}\n.stepper[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 14px;\n}\n.stepper[_ngcontent-%COMP%]   output[_ngcontent-%COMP%] {\n  text-align: center;\n  font-weight: 800;\n  font-size: 18px;\n  color: var(--gold);\n}\n.stepper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font: inherit;\n  font-size: 20px;\n  font-weight: 800;\n  height: 40px;\n  border-radius: 12px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  color: var(--accent);\n  cursor: pointer;\n  transition: transform 0.3s var(--ease);\n}\n.stepper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:active {\n  transform: scale(0.92);\n}\n.btn[_ngcontent-%COMP%] {\n  font: inherit;\n  font-weight: 800;\n  font-size: 15px;\n  cursor: pointer;\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  padding: 11px 16px;\n  background: var(--panel-2);\n  color: var(--ink);\n  transition:\n    transform 0.35s var(--ease),\n    filter 0.4s,\n    background 0.4s;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  filter: brightness(1.1);\n  transform: translateY(-1px);\n}\n.btn[_ngcontent-%COMP%]:active {\n  transform: translateY(1px);\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n.btn.primary[_ngcontent-%COMP%] {\n  color: #f4eefc;\n  border-color: transparent;\n  background:\n    linear-gradient(\n      135deg,\n      #6d5fd6,\n      #b06d8e);\n  box-shadow: 0 8px 22px rgba(109, 95, 214, 0.3);\n}\n.btn.big[_ngcontent-%COMP%] {\n  font-size: 17px;\n  padding: 14px 18px;\n}\n.btn.small[_ngcontent-%COMP%] {\n  font-size: 13px;\n  padding: 8px 12px;\n}\n.btn.ghost[_ngcontent-%COMP%] {\n  background: var(--panel);\n  color: var(--ink);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.err[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #f08aa0;\n  font-weight: 700;\n  text-align: center;\n}\n.piece[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: block;\n  overflow: visible;\n  --pc: #e6e9f2;\n}\n.piece[_ngcontent-%COMP%]   .stroke[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: var(--pc);\n  stroke-width: 15;\n  stroke-linecap: round;\n}\n.piece[_ngcontent-%COMP%]   .fill[_ngcontent-%COMP%] {\n  fill: var(--pc);\n  stroke: rgba(10, 14, 40, 0.25);\n  stroke-width: 2;\n}\n.piece[_ngcontent-%COMP%]   .string[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: #8f99bd;\n  stroke-width: 2.5;\n  stroke-linecap: round;\n}\n.piece[_ngcontent-%COMP%]   .shine[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: #f3f1ea;\n  stroke-width: 5;\n  stroke-linecap: round;\n  opacity: 0.6;\n}\n.piece[_ngcontent-%COMP%]   .shine-fill[_ngcontent-%COMP%] {\n  fill: #f3f1ea;\n  opacity: 0.5;\n}\n.piece[_ngcontent-%COMP%]   .eye[_ngcontent-%COMP%] {\n  fill: #1b2144;\n}\n.piece[_ngcontent-%COMP%]   .mouth[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: #1b2144;\n  stroke-width: 5;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.piece[data-shape=x][_ngcontent-%COMP%]   .stroke[_ngcontent-%COMP%] {\n  filter: drop-shadow(0 3px 0 rgba(0, 0, 0, 0.25));\n}\n.piece.anim[_ngcontent-%COMP%]   .stroke[_ngcontent-%COMP%] {\n  stroke-dasharray: 180;\n  stroke-dashoffset: 180;\n  animation: _ngcontent-%COMP%_draw 0.75s var(--ease) forwards;\n}\n.piece.anim[_ngcontent-%COMP%]   .s2[_ngcontent-%COMP%] {\n  animation-delay: 0.3s;\n}\n.piece.anim[_ngcontent-%COMP%]   .shine[_ngcontent-%COMP%] {\n  opacity: 0;\n  animation: _ngcontent-%COMP%_fade-in 0.6s ease 0.9s forwards;\n}\n.piece.anim[data-shape=balloon][_ngcontent-%COMP%], \n.piece.anim[data-shape=star][_ngcontent-%COMP%], \n.piece.anim[data-shape=heart][_ngcontent-%COMP%], \n.piece.anim[data-shape=smile][_ngcontent-%COMP%], \n.piece.anim[data-shape=xsmile][_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_float-in 1.1s var(--ease) both;\n}\n.piece.anim[data-shape=balloon][_ngcontent-%COMP%]   .body[_ngcontent-%COMP%] {\n  transform-origin: 50% 90%;\n  animation: _ngcontent-%COMP%_sway 4.5s ease-in-out 1.1s infinite;\n}\n.piece.anim[data-shape=star][_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_float-in 1.1s var(--ease) both, _ngcontent-%COMP%_glimmer 4s ease-in-out 1.1s infinite;\n}\n.piece.anim[data-shape=heart][_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_float-in 1.1s var(--ease) both, _ngcontent-%COMP%_beat 3.2s ease-in-out 1.1s infinite;\n}\n@keyframes _ngcontent-%COMP%_draw {\n  to {\n    stroke-dashoffset: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_fade-in {\n  to {\n    opacity: 0.6;\n  }\n}\n@keyframes _ngcontent-%COMP%_float-in {\n  from {\n    transform: translateY(30%) scale(0.4);\n    opacity: 0;\n  }\n  to {\n    transform: none;\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_sway {\n  0%, 100% {\n    transform: rotate(-2.5deg);\n  }\n  50% {\n    transform: rotate(2.5deg) translateY(-1px);\n  }\n}\n@keyframes _ngcontent-%COMP%_glimmer {\n  0%, 100% {\n    filter: none;\n  }\n  50% {\n    filter: drop-shadow(0 0 5px var(--pc));\n  }\n}\n@keyframes _ngcontent-%COMP%_beat {\n  0%, 100% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.06);\n  }\n}\n.topbar[_ngcontent-%COMP%] {\n  width: 100%;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n  align-items: center;\n  gap: 8px;\n  padding: 6px 8px;\n  box-sizing: border-box;\n  border-radius: 18px;\n  background: var(--panel);\n  border: 1px solid var(--line);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n}\n.pl[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  padding: 6px 10px;\n  border-radius: 14px;\n  transition: background 0.8s var(--ease), box-shadow 0.8s var(--ease);\n}\n.po[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n}\n.pl.active[_ngcontent-%COMP%] {\n  background: rgba(139, 124, 246, 0.16);\n  box-shadow: inset 0 0 0 1px rgba(139, 124, 246, 0.55);\n}\n.pl[_ngcontent-%COMP%]   .mk[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  flex: none;\n}\n.nm[_ngcontent-%COMP%] {\n  font-weight: 800;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  min-width: 0;\n}\n.nm[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  font-size: 11px;\n  color: #f4eefc;\n  background: var(--accent);\n  border-radius: 8px;\n  padding: 1px 6px;\n  margin-left: 4px;\n  vertical-align: 2px;\n}\n.pts[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 900;\n  min-width: 24px;\n  text-align: center;\n  color: var(--gold);\n}\n.clk[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    "SF Mono",\n    Consolas,\n    monospace;\n  font-variant-numeric: tabular-nums;\n  font-weight: 800;\n  font-size: 13px;\n  min-width: 3.4em;\n  text-align: center;\n  padding: 2px 6px;\n  border-radius: 8px;\n  background: rgba(0, 0, 0, 0.22);\n  color: var(--muted);\n  flex: none;\n}\n.clk.run[_ngcontent-%COMP%] {\n  color: var(--gold);\n}\n.clk.hot[_ngcontent-%COMP%] {\n  color: #f08aa0;\n  animation: _ngcontent-%COMP%_hotblink 1s steps(2, end) infinite;\n}\n.clk.dead[_ngcontent-%COMP%] {\n  color: #f08aa0;\n}\n@keyframes _ngcontent-%COMP%_hotblink {\n  50% {\n    opacity: 0.35;\n  }\n}\n.pbtn[_ngcontent-%COMP%], \n.pask[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  flex: none;\n  display: grid;\n  place-items: center;\n  border-radius: 8px;\n  border: 1px solid var(--line);\n  background: transparent;\n  color: var(--muted);\n  font-size: 13px;\n  line-height: 1;\n  padding: 0;\n}\n.pbtn[_ngcontent-%COMP%] {\n  font: inherit;\n  cursor: pointer;\n}\n.pbtn.on[_ngcontent-%COMP%] {\n  color: var(--gold);\n  border-color: var(--gold);\n}\n.pbtn.held[_ngcontent-%COMP%] {\n  background: rgba(242, 210, 122, 0.22);\n}\n.pause-note[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--gold);\n}\n.dot[_ngcontent-%COMP%] {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: #4a5275;\n  flex: none;\n}\n.dot.on[_ngcontent-%COMP%] {\n  background: #6fd3a0;\n  animation: _ngcontent-%COMP%_ping 2.6s infinite;\n}\n@keyframes _ngcontent-%COMP%_ping {\n  0% {\n    box-shadow: 0 0 0 0 rgba(111, 211, 160, 0.5);\n  }\n  70%, 100% {\n    box-shadow: 0 0 0 8px rgba(111, 211, 160, 0);\n  }\n}\n.mid[_ngcontent-%COMP%] {\n  display: grid;\n  justify-items: center;\n  text-align: center;\n  gap: 1px;\n}\n.mid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 11px;\n  white-space: nowrap;\n}\n.draws[_ngcontent-%COMP%] {\n  font-weight: 800;\n  font-size: 13px;\n}\n.status-row[_ngcontent-%COMP%] {\n  min-height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 8px;\n  padding: 9px 18px;\n  border-radius: 999px;\n  background: var(--panel);\n  border: 1px solid var(--line);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  font-weight: 800;\n  font-size: 17px;\n  transition: transform 0.8s var(--ease), border-color 0.8s;\n}\n.status.mine[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n  border-color: rgba(242, 210, 122, 0.6);\n  animation: _ngcontent-%COMP%_glow 3s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_glow {\n  0%, 100% {\n    box-shadow: 0 4px 14px rgba(242, 210, 122, 0.1);\n  }\n  50% {\n    box-shadow: 0 4px 24px rgba(242, 210, 122, 0.35);\n  }\n}\n.pill-mk[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  display: inline-block;\n}\n.net[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #f08aa0;\n  font-weight: 700;\n}\n.copyrow[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.linkbox[_ngcontent-%COMP%], \n.codebox[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: var(--panel-solid);\n  border: 1px solid var(--line);\n  color: var(--ink);\n  font-family:\n    ui-monospace,\n    "SF Mono",\n    Consolas,\n    monospace;\n  font-size: 13px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.codebox[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: 6px;\n  text-align: center;\n  color: var(--gold);\n}\n.stage[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 0;\n  container-type: size;\n  display: grid;\n  place-items: center;\n  position: relative;\n}\n.board[_ngcontent-%COMP%] {\n  display: grid;\n  gap: var(--gap, 8px);\n  padding: calc(var(--gap, 8px) + 4px);\n  border-radius: 24px;\n  background: rgba(18, 22, 50, 0.82);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  box-shadow: 0 18px 50px rgba(4, 8, 30, 0.5), 0 0 0 2px rgba(242, 210, 122, 0.3);\n  animation: _ngcontent-%COMP%_pop 0.8s var(--ease) both;\n}\n.cell[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 10%;\n  border: 0;\n  border-radius: calc(var(--cell) * 0.22);\n  cursor: pointer;\n  background: #222a55;\n  box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.18);\n  transition: background 0.5s var(--ease), transform 0.5s var(--ease);\n  display: grid;\n  place-items: center;\n  -webkit-tap-highlight-color: transparent;\n  color: var(--ink);\n}\n.board.huge[_ngcontent-%COMP%]   .cell[_ngcontent-%COMP%] {\n  border-radius: 4px;\n  padding: 6%;\n}\n.board.giant[_ngcontent-%COMP%] {\n  border-radius: 14px;\n}\n.board.giant[_ngcontent-%COMP%]   .cell[_ngcontent-%COMP%] {\n  border-radius: 2px;\n  padding: 4%;\n  box-shadow: none;\n}\n.cell[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n}\n.board.mine[_ngcontent-%COMP%]   .cell[_ngcontent-%COMP%]:not(.filled):hover {\n  background: #2c3570;\n  transform: scale(1.04);\n}\n.cell.filled[_ngcontent-%COMP%] {\n  background: #283063;\n}\n.cell.last[_ngcontent-%COMP%] {\n  box-shadow: inset 0 0 0 max(2px, calc(var(--cell) * 0.04)) var(--gold), 0 0 12px rgba(242, 210, 122, 0.35);\n}\n.cell.last[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: max(3px, calc(var(--cell) * 0.08));\n  right: max(3px, calc(var(--cell) * 0.08));\n  width: max(5px, calc(var(--cell) * 0.12));\n  height: max(5px, calc(var(--cell) * 0.12));\n  border-radius: 50%;\n  background: var(--gold);\n  box-shadow: 0 0 6px rgba(242, 210, 122, 0.8);\n  animation: _ngcontent-%COMP%_lastping 1.2s ease-out 3;\n  pointer-events: none;\n}\n@keyframes _ngcontent-%COMP%_lastping {\n  0% {\n    transform: scale(1);\n    opacity: 1;\n  }\n  50% {\n    transform: scale(1.7);\n    opacity: 0.55;\n  }\n  100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.cell.ghost[_ngcontent-%COMP%] {\n  opacity: 0.55;\n}\n.cell.win[_ngcontent-%COMP%] {\n  background: #3a3566;\n  z-index: 1;\n  animation: _ngcontent-%COMP%_winpulse 2.2s ease-in-out infinite alternate;\n}\n.cell.lose[_ngcontent-%COMP%] {\n  opacity: 0.45;\n  transition: opacity 1.2s ease;\n}\n.board.done[_ngcontent-%COMP%]   .cell[_ngcontent-%COMP%]:not(.filled) {\n  opacity: 0.55;\n  transition: opacity 1.2s ease;\n}\n.board.paused[_ngcontent-%COMP%] {\n  box-shadow: 0 18px 50px rgba(4, 8, 30, 0.5), 0 0 0 2px rgba(242, 210, 122, 0.75);\n}\n.axis[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  color: var(--gold);\n  opacity: 0.8;\n  -webkit-user-select: none;\n  user-select: none;\n  pointer-events: none;\n  font-size: max(9px, min(13px, calc(var(--cell) * 0.28)));\n}\n@keyframes _ngcontent-%COMP%_winpulse {\n  from {\n    transform: scale(1);\n    box-shadow: 0 0 0 0 rgba(242, 210, 122, 0);\n  }\n  to {\n    transform: scale(1.06);\n    box-shadow: 0 0 16px 2px rgba(242, 210, 122, 0.45);\n  }\n}\n.hint-mk[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  opacity: 0;\n  transition: opacity 0.5s ease;\n}\n.cell[_ngcontent-%COMP%]:hover   .hint-mk[_ngcontent-%COMP%] {\n  opacity: 0.22;\n}\n@media (hover: none) {\n  .hint-mk[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  translate: -50% -50%;\n  width: min(340px, 92%);\n  z-index: 2;\n  display: grid;\n  justify-items: center;\n  gap: 8px;\n  text-align: center;\n  padding: 16px;\n}\n.overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.result[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-weight: 800;\n  font-size: 20px;\n}\n.result.win[_ngcontent-%COMP%] {\n  border-color: rgba(242, 210, 122, 0.45);\n}\n.big-emoji[_ngcontent-%COMP%] {\n  font-size: 46px;\n  animation: _ngcontent-%COMP%_bounce 2.4s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_bounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-6px);\n  }\n}\n.small-note[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.dock[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 30;\n  bottom: 10px;\n  left: calc((100vw - var(--chat-space)) / 2);\n  translate: -50% 0;\n  height: calc(var(--dock-h) - 6px);\n  display: flex;\n  gap: 4px;\n  padding: 5px;\n  box-sizing: border-box;\n  max-width: calc(100vw - var(--chat-space) - 16px);\n  border-radius: 20px;\n  background: rgba(20, 25, 54, 0.9);\n  border: 1px solid var(--line);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  box-shadow: 0 12px 30px rgba(4, 8, 30, 0.5);\n}\n.dk[_ngcontent-%COMP%] {\n  position: relative;\n  font: inherit;\n  color: var(--ink);\n  cursor: pointer;\n  border: 0;\n  border-radius: 14px;\n  background: transparent;\n  display: grid;\n  justify-items: center;\n  align-content: center;\n  gap: 1px;\n  min-width: 56px;\n  padding: 2px 8px;\n  transition: background 0.4s var(--ease), transform 0.35s var(--ease);\n  -webkit-tap-highlight-color: transparent;\n}\n.dk[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  font-size: 20px;\n  line-height: 1;\n}\n.dk[_ngcontent-%COMP%]   .lb[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--muted);\n}\n.dk[_ngcontent-%COMP%]:hover {\n  background: rgba(139, 124, 246, 0.14);\n  transform: translateY(-2px);\n}\n.dk.on[_ngcontent-%COMP%] {\n  background: rgba(139, 124, 246, 0.28);\n  box-shadow: inset 0 0 0 1px rgba(139, 124, 246, 0.6);\n}\n.dk.on[_ngcontent-%COMP%]   .lb[_ngcontent-%COMP%] {\n  color: var(--ink);\n}\n.dk.live[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_bob 1.8s ease-in-out infinite;\n}\n.dk[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--gold);\n  outline-offset: 1px;\n}\n.badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  right: 4px;\n  display: inline-grid;\n  place-items: center;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 9px;\n  background: var(--accent-2);\n  color: #f4eefc;\n  font-size: 11px;\n  font-weight: 800;\n  animation: _ngcontent-%COMP%_pop 0.6s var(--ease) both;\n}\n.scrim[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 31;\n  background: rgba(6, 10, 30, 0.28);\n}\n.xo-pop[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 32;\n  bottom: calc(var(--dock-h) + 10px);\n  left: calc((100vw - var(--chat-space)) / 2);\n  translate: -50% 0;\n  width: min(380px, calc(100vw - var(--chat-space) - 20px));\n  max-height: calc(100dvh - var(--dock-h) - 30px);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  box-sizing: border-box;\n  display: grid;\n  gap: 12px;\n  padding: 14px;\n  border-radius: 20px;\n  background: rgba(24, 30, 66, 0.97);\n  border: 1px solid var(--line);\n  box-shadow: 0 18px 44px rgba(4, 8, 30, 0.6);\n  animation: _ngcontent-%COMP%_rise 0.4s var(--ease) both;\n  scrollbar-width: thin;\n}\n.xo-pop[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.xo-pop[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%], \n.kv[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%], \n.copyrow[_ngcontent-%COMP%]    > code[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n@keyframes _ngcontent-%COMP%_rise {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.pop-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.pop-head[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.x[_ngcontent-%COMP%] {\n  font: inherit;\n  width: 30px;\n  height: 30px;\n  border-radius: 10px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  color: var(--muted);\n  cursor: pointer;\n  flex: none;\n}\n.x[_ngcontent-%COMP%]:hover {\n  color: var(--ink);\n}\n.kv[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 5px;\n}\n.kv[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 13px;\n  color: var(--muted);\n}\n.more-info[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  cursor: pointer;\n  color: var(--muted);\n  font-weight: 700;\n  font-size: 13px;\n}\n.more-info[open][_ngcontent-%COMP%] {\n  display: grid;\n  gap: 8px;\n}\n.more-info[open][_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  margin-bottom: 2px;\n}\n.row2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.mode[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.mode[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], \n.seg2[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  font: inherit;\n  color: var(--ink);\n  cursor: pointer;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  transition:\n    border-color 0.4s,\n    background 0.4s,\n    transform 0.4s var(--ease);\n}\n.mode[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto 1fr;\n  column-gap: 8px;\n  align-items: center;\n  text-align: left;\n  padding: 9px 12px;\n}\n.mode[_ngcontent-%COMP%]   .ico[_ngcontent-%COMP%] {\n  grid-row: span 2;\n  font-size: 22px;\n}\n.mode[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.mode[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-size: 11.5px;\n}\n.mode[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, \n.seg2[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  border-color: rgba(139, 124, 246, 0.5);\n}\n.mode[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%], \n.seg2[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n  background: #2a2f63;\n  box-shadow: inset 0 0 0 1px var(--accent);\n}\n.seg2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n}\n.seg2[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 8px;\n  font-weight: 800;\n  font-size: 14px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.drop[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 8px;\n}\n.drop-btn[_ngcontent-%COMP%] {\n  font: inherit;\n  font-weight: 800;\n  font-size: 15px;\n  color: var(--ink);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  text-align: left;\n  padding: 10px 14px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n}\n.drop-btn[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-weight: 600;\n  font-size: 12px;\n  flex: 1;\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.drop-btn[_ngcontent-%COMP%]   .chev[_ngcontent-%COMP%] {\n  transition: transform 0.4s var(--ease);\n  color: var(--muted);\n}\n.drop-btn.open[_ngcontent-%COMP%]   .chev[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.drop-btn.open[_ngcontent-%COMP%] {\n  border-color: var(--accent);\n}\n.drop-body[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n}\n.lobby[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n}\n.lobby[_ngcontent-%COMP%]   .chip[_ngcontent-%COMP%] {\n  padding: 7px 10px;\n}\n.lobby[_ngcontent-%COMP%]   .mode[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 7px 10px;\n}\n.lobby[_ngcontent-%COMP%]   input[type=text][_ngcontent-%COMP%] {\n  padding: 10px 12px;\n}\n.lobby[_ngcontent-%COMP%]   .sw[_ngcontent-%COMP%] {\n  padding: 7px 10px;\n}\n.drop-body[_ngcontent-%COMP%]   .custom[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  padding: 10px;\n}\n.drop-body[_ngcontent-%COMP%]   .stepper[_ngcontent-%COMP%] {\n  grid-template-columns: 30px minmax(0, 1fr) 30px;\n  gap: 4px;\n}\n.drop-body[_ngcontent-%COMP%]   .stepper[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n  text-align: center;\n  font-size: 12px;\n  color: var(--muted);\n}\n.drop-body[_ngcontent-%COMP%]   .stepper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  height: 32px;\n  font-size: 17px;\n  border-radius: 10px;\n}\n.drop-body[_ngcontent-%COMP%]   .stepper[_ngcontent-%COMP%]   output[_ngcontent-%COMP%] {\n  font-size: 17px;\n}\n.drop-body[_ngcontent-%COMP%]   .chips.small[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(auto-fit, minmax(74px, 1fr));\n  gap: 6px;\n}\n.drop-body[_ngcontent-%COMP%]   .chip.mini[_ngcontent-%COMP%] {\n  padding: 7px 4px;\n  font-size: 12px;\n}\n.sw2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\n  gap: 8px;\n}\n.sw[_ngcontent-%COMP%] {\n  font: inherit;\n  color: var(--ink);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  text-align: left;\n  width: 100%;\n  padding: 9px 12px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n}\n.sw[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:last-child {\n  display: grid;\n  gap: 1px;\n  font-weight: 800;\n  font-size: 14px;\n}\n.sw[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n  font-weight: 600;\n  font-size: 12px;\n}\n.sw[_ngcontent-%COMP%]   .knob[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 18px;\n  flex: none;\n  border-radius: 9px;\n  background: #3a4170;\n  position: relative;\n  transition: background 0.5s var(--ease);\n}\n.sw[_ngcontent-%COMP%]   .knob[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: var(--muted);\n  transition: transform 0.5s var(--ease), background 0.5s;\n}\n.sw.on[_ngcontent-%COMP%]   .knob[_ngcontent-%COMP%] {\n  background: var(--accent);\n}\n.sw.on[_ngcontent-%COMP%]   .knob[_ngcontent-%COMP%]::after {\n  transform: translateX(16px);\n  background: var(--ink);\n}\n.swatches[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.shape-btn[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  padding: 8px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  cursor: pointer;\n  transition: transform 0.4s var(--ease), border-color 0.4s;\n}\n.shape-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n.shape-btn.on[_ngcontent-%COMP%] {\n  border-color: var(--gold);\n  box-shadow: inset 0 0 0 1px var(--gold);\n}\n.color-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 2px solid rgba(10, 14, 40, 0.5);\n  cursor: pointer;\n  transition: transform 0.4s var(--ease), box-shadow 0.4s;\n}\n.color-btn[_ngcontent-%COMP%]:hover {\n  transform: scale(1.1);\n}\n.color-btn.on[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 3px var(--panel-solid), 0 0 0 5px var(--gold);\n}\n.mlist[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  padding: 0;\n  list-style: none;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  counter-reset: m;\n}\n.mlist[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  counter-increment: m;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 9px;\n  border-radius: 10px;\n  background: var(--panel-2);\n  font-weight: 700;\n  font-size: 13px;\n}\n.mlist[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  content: counter(m) ".";\n  color: var(--muted);\n  font-size: 11px;\n}\n.mlist[_ngcontent-%COMP%]   .mk[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  display: inline-block;\n}\n.rounds[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  display: grid;\n  gap: 6px;\n}\n.rounds[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 44px 1fr auto;\n  gap: 8px;\n  padding: 8px 10px;\n  border-radius: 12px;\n  background: var(--panel-2);\n  font-size: 14px;\n}\n.rounds[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--muted);\n}\n.waiting-dots[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 6px;\n  padding: 4px;\n}\n.waiting-dots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: var(--accent);\n  animation: _ngcontent-%COMP%_dots 1.8s infinite ease-in-out;\n}\n.waiting-dots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.25s;\n  background: var(--accent-2);\n}\n.waiting-dots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.5s;\n  background: var(--gold);\n}\n@keyframes _ngcontent-%COMP%_dots {\n  0%, 80%, 100% {\n    transform: scale(0.6);\n    opacity: 0.5;\n  }\n  40% {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.confetti[_ngcontent-%COMP%] {\n  position: fixed;\n  top: -14px;\n  width: 9px;\n  height: 14px;\n  border-radius: 3px;\n  z-index: 5;\n  pointer-events: none;\n  animation-name: _ngcontent-%COMP%_fall;\n  animation-timing-function: cubic-bezier(0.3, 0.6, 0.6, 1);\n  animation-fill-mode: forwards;\n}\n@keyframes _ngcontent-%COMP%_fall {\n  to {\n    transform: translateY(110vh) rotate(540deg);\n    opacity: 0.7;\n  }\n}\n.pop-in[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_pop 0.7s var(--ease) both;\n}\n@keyframes _ngcontent-%COMP%_pop {\n  from {\n    opacity: 0;\n    transform: scale(0.96) translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.shake-it[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_shake 0.5s;\n}\n@keyframes _ngcontent-%COMP%_shake {\n  20%, 60% {\n    transform: translateX(-5px);\n  }\n  40%, 80% {\n    transform: translateX(5px);\n  }\n}\n.toast[_ngcontent-%COMP%] {\n  position: fixed;\n  left: calc((100vw - var(--chat-space)) / 2);\n  bottom: calc(var(--dock-h) + 16px);\n  transform: translateX(-50%);\n  background: #2a2f5c;\n  color: var(--ink);\n  font-weight: 700;\n  border: 1px solid var(--line);\n  padding: 10px 16px;\n  border-radius: 14px;\n  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);\n  z-index: 40;\n  max-width: 90vw;\n  text-align: center;\n  pointer-events: none;\n}\n@media (max-width: 560px) {\n  .xo-root[_ngcontent-%COMP%] {\n    padding: 10px 8px;\n    gap: 10px;\n  }\n  .xo-root.in-game[_ngcontent-%COMP%] {\n    padding: 6px 6px calc(var(--dock-h) + 14px);\n    gap: 6px;\n  }\n  .card[_ngcontent-%COMP%] {\n    padding: 14px;\n    border-radius: 18px;\n  }\n  .topbar[_ngcontent-%COMP%] {\n    padding: 4px;\n    gap: 4px;\n    border-radius: 14px;\n  }\n  .pl[_ngcontent-%COMP%] {\n    padding: 4px 6px;\n    gap: 5px;\n  }\n  .pts[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .mid[_ngcontent-%COMP%]   small.rule[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .status[_ngcontent-%COMP%] {\n    font-size: 15px;\n    padding: 7px 14px;\n  }\n  .status-row[_ngcontent-%COMP%] {\n    min-height: 38px;\n  }\n  .dk[_ngcontent-%COMP%] {\n    min-width: 0;\n    flex: 1;\n    padding: 2px 4px;\n  }\n  .dock[_ngcontent-%COMP%] {\n    left: 8px;\n    right: 8px;\n    translate: none;\n    max-width: none;\n    justify-content: space-between;\n  }\n}\n@media (max-width: 900px) {\n  .xo-root.radio-on[_ngcontent-%COMP%], \n   .xo-root.in-game.radio-on[_ngcontent-%COMP%] {\n    padding-bottom: calc(var(--dock-h) + 236px);\n  }\n}\n@media (max-width: 360px) {\n  .dk[_ngcontent-%COMP%]   .lb[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .dk[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .nm[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n  .pl[_ngcontent-%COMP%]   .mk[_ngcontent-%COMP%] {\n    width: 18px;\n    height: 18px;\n  }\n}\n@media (max-height: 560px) {\n  [_nghost-%COMP%] {\n    --dock-h: 52px;\n  }\n  .dk[_ngcontent-%COMP%]   .lb[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .xo-root.in-game[_ngcontent-%COMP%] {\n    gap: 4px;\n    padding-top: 4px;\n  }\n  .status-row[_ngcontent-%COMP%] {\n    min-height: 34px;\n  }\n  .status[_ngcontent-%COMP%] {\n    font-size: 14px;\n    padding: 5px 12px;\n  }\n  .status.mine[_ngcontent-%COMP%] {\n    transform: none;\n  }\n  .pts[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .brand[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (max-height: 340px) {\n  .status-row[_ngcontent-%COMP%], \n   .mid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .xo-root.in-game[_ngcontent-%COMP%] {\n    grid-template-rows: auto minmax(0, 1fr);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], \n   *[_ngcontent-%COMP%]::before, \n   *[_ngcontent-%COMP%]::after {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition: none !important;\n  }\n  .piece.anim[_ngcontent-%COMP%]   .stroke[_ngcontent-%COMP%] {\n    stroke-dashoffset: 0;\n  }\n  .piece.anim[_ngcontent-%COMP%]   .shine[_ngcontent-%COMP%] {\n    opacity: 0.6;\n  }\n  .sky[_ngcontent-%COMP%]   .spin[_ngcontent-%COMP%], \n   .sky[_ngcontent-%COMP%]   .strokes[_ngcontent-%COMP%]   path[_ngcontent-%COMP%], \n   .sky[_ngcontent-%COMP%]   .stars[_ngcontent-%COMP%]   g[_ngcontent-%COMP%] {\n    animation: none !important;\n  }\n  .confetti[_ngcontent-%COMP%] {\n    display: none;\n  }\n}'], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(XoGamePage, [{
    type: Component,
    args: [{ selector: "app-xo-game", changeDetection: ChangeDetectionStrategy.OnPush, imports: [NgTemplateOutlet, XoBatComponent, XoChatComponent, XoMusicComponent], host: {
      "[style.padding-right.px]": "chatSpace()",
      "[style.--chat-space.px]": "chatSpace()",
      "(pointerup)": "unlockAudio()",
      "(click)": "unlockAudio()",
      "(document:keydown.escape)": "menu.set(null)"
    }, template: `<!-- PLAY-TTT. One reusable piece: shape + colour come from the seat that played it. -->
<ng-template #pieceTpl let-shape="shape" let-color="color" let-anim="anim">
  <svg viewBox="0 0 100 100" class="piece" [class.anim]="anim" [attr.data-shape]="shape" [style.--pc]="color" aria-hidden="true">
    @switch (shape) {
      @case ('x') {
        <path class="stroke s1" d="M27 27 L73 73" /><path class="stroke s2" d="M73 27 L27 73" />
        <path class="shine" d="M31 25 L40 34" />
      }
      @case ('o') {
        <circle class="stroke ring" cx="50" cy="50" r="27" />
        <path class="shine" d="M31 38 C33 32 37 28 43 26" />
      }
      @case ('smile') {
        <circle class="fill" cx="50" cy="50" r="36" />
        <circle class="eye" cx="37" cy="44" r="4.5" />
        <circle class="eye" cx="63" cy="44" r="4.5" />
        <path class="mouth" d="M34 60 Q50 76 66 60" />
        <ellipse class="shine-fill" cx="36" cy="30" rx="5" ry="7" transform="rotate(-25 36 30)" />
      }
      @case ('xsmile') {
        <circle class="fill" cx="50" cy="50" r="36" />
        <path class="mouth" d="M30 38 L40 48 M40 38 L30 48" />
        <path class="mouth" d="M60 38 L70 48 M70 38 L60 48" />
        <path class="mouth" d="M34 62 Q50 78 66 62" />
        <ellipse class="shine-fill" cx="36" cy="30" rx="5" ry="7" transform="rotate(-25 36 30)" />
      }
      @case ('balloon') {
        <path class="string" d="M50 79 C46 86 55 90 50 98" />
        <path class="fill body" d="M50 8 C30 8 18 24 18 42 C18 60 34 74 50 76 C66 74 82 60 82 42 C82 24 70 8 50 8 Z" />
        <path class="fill knot" d="M45 80 L50 75 L55 80 Z" />
        <ellipse class="shine-fill" cx="37" cy="28" rx="6" ry="10" transform="rotate(-25 37 28)" />
      }
      @case ('star') {
        <path class="fill" d="M50 10 L61 37 L90 39 L67 57 L75 86 L50 70 L25 86 L33 57 L10 39 L39 37 Z" />
        <ellipse class="shine-fill" cx="42" cy="34" rx="4" ry="7" transform="rotate(-30 42 34)" />
      }
      @case ('heart') {
        <path class="fill" d="M50 86 C20 66 10 48 14 33 C18 18 38 14 50 30 C62 14 82 18 86 33 C90 48 80 66 50 86 Z" />
        <ellipse class="shine-fill" cx="30" cy="32" rx="5" ry="8" transform="rotate(-35 30 32)" />
      }
    }
  </svg>
</ng-template>

<!-- Switch rows used in the lobby options and in the More drop-up. -->
<ng-template #switchesTpl>
  <button type="button" class="sw" role="switch" [attr.aria-checked]="batMode()" [class.on]="batMode()" (click)="toggleBat()">
    <span class="knob" aria-hidden="true"></span><span>\u{1F987} Bat <small>click it to wake or nap \xB7 drag it anywhere</small></span>
  </button>
  <button type="button" class="sw" role="switch" [attr.aria-checked]="soundOn()" [class.on]="soundOn()" (click)="toggleSound()">
    <span class="knob" aria-hidden="true"></span><span>\u{1F514} Move sound <small>a soft chime when your friend moves</small></span>
  </button>
</ng-template>

<div class="xo-root" [attr.data-theme]="theme()" [class.in-game]="!!state() && !!token()" [class.radio-on]="radioOn()">
  <div class="sky" aria-hidden="true">
    <!-- Original painted backdrop in the manner of Van Gogh; every colour comes from the theme's CSS variables. -->
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="xoSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" class="ga" /><stop offset=".55" class="gb" /><stop offset="1" class="gc" />
        </linearGradient>
        <radialGradient id="xoHalo"><stop offset="0" class="h0" /><stop offset=".35" class="h1" /><stop offset="1" class="h2" /></radialGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#xoSky)" />
      <g class="strokes" fill="none" stroke-linecap="round">
        <path class="k1" d="M-50 120 C150 60 300 180 480 120 S800 40 1000 110 S1250 160 1300 120" stroke-width="14" stroke-dasharray="40 18" />
        <path class="k2" d="M-50 160 C140 110 320 220 500 160 S820 80 1020 150 S1250 200 1300 170" stroke-width="8" stroke-dasharray="26 14" />
        <path class="k3" d="M-50 260 C200 200 380 330 600 260 S900 180 1100 250 S1260 300 1300 270" stroke-width="16" stroke-dasharray="50 20" />
        <path class="k4" d="M-50 300 C210 250 390 370 610 300 S910 220 1110 290" stroke-width="6" stroke-dasharray="18 12" />
        <path class="k1" d="M-50 420 C220 360 400 480 640 420 S940 340 1150 410 S1260 450 1300 430" stroke-width="12" stroke-dasharray="34 16" />
        <path class="k5" d="M-50 470 C230 420 410 530 650 470 S950 390 1160 460" stroke-width="5" stroke-dasharray="14 12" />
        <path class="spin k5" d="M620 300 c-60 -70 60 -140 130 -80 c90 80 -10 200 -120 150 c-150 -70 -40 -280 120 -260 c180 30 210 260 40 330" stroke-width="10" stroke-dasharray="30 14" />
        <path class="spin k6" d="M620 300 c-40 -40 40 -90 90 -50 c60 50 -10 130 -80 100" stroke-width="7" stroke-dasharray="20 10" />
      </g>
      <g class="stars">
        <g transform="translate(140 90)"><circle r="46" fill="url(#xoHalo)" /><circle class="core" r="12" /></g>
        <g transform="translate(360 220)"><circle r="34" fill="url(#xoHalo)" /><circle class="core" r="9" /></g>
        <g transform="translate(880 70)"><circle r="40" fill="url(#xoHalo)" /><circle class="core" r="10" /></g>
        <g transform="translate(980 330)"><circle r="30" fill="url(#xoHalo)" /><circle class="core" r="8" /></g>
        <g transform="translate(250 400)"><circle r="28" fill="url(#xoHalo)" /><circle class="core" r="7" /></g>
        <g transform="translate(560 90)"><circle r="26" fill="url(#xoHalo)" /><circle class="core" r="7" /></g>
      </g>
      <g class="moon" transform="translate(1080 120)">
        <circle r="90" fill="url(#xoHalo)" /><circle class="moon-face" r="44" /><circle class="moon-cut" cx="18" cy="-10" r="40" />
      </g>
      <path class="hill1" d="M0 640 C200 590 350 660 520 620 S860 580 1200 630 L1200 800 L0 800 Z" />
      <path class="hill2" d="M0 700 C260 660 480 730 760 690 S1050 670 1200 700 L1200 800 L0 800 Z" />
      <path class="tree" d="M150 800 C120 700 150 640 140 560 C135 480 170 420 165 330 C185 420 215 470 205 560 C200 640 235 700 210 800 Z" />
      <path class="tree-line" d="M170 360 C160 450 190 520 175 640" stroke-width="5" fill="none" stroke-dasharray="16 10" />
    </svg>
  </div>

  @if (!gameId()) {
    <!-- \u2500\u2500 Lobby: one screen; long options live in a drop-down \u2500\u2500 -->
    <header class="brand" data-xo-seat="sit">
      <span class="logo" aria-hidden="true">
        <i><ng-container [ngTemplateOutlet]="pieceTpl" [ngTemplateOutletContext]="{ shape: 'x', color: '#ff5a6e' }" /></i>
        <i class="lo"><ng-container [ngTemplateOutlet]="pieceTpl" [ngTemplateOutletContext]="{ shape: 'balloon', color: '#4fc3f7' }" /></i>
      </span>
      <h1>Gomoku</h1>
    </header>
    <section class="card lobby pop-in" data-xo-nofly [attr.data-xo-perch]="''">
      <div class="mode" role="radiogroup" aria-label="How do you play?">
        <button type="button" role="radio" [attr.aria-checked]="mode() === 'online'" [class.on]="mode() === 'online'" (click)="setMode('online')">
          <span class="ico">\u{1F310}</span><b>Online</b><small>with a friend far away</small>
        </button>
        <button type="button" role="radio" [attr.aria-checked]="mode() === 'local'" [class.on]="mode() === 'local'" (click)="setMode('local')">
          <span class="ico">\u{1F4BB}</span><b>Same computer</b><small>take turns on this screen</small>
        </button>
      </div>

      @if (mode() === 'online') {
        <label class="field">
          <span>Your name</span>
          <input type="text" maxlength="20" placeholder="e.g. Nino" [value]="name()" (input)="name.set($any($event.target).value)" />
        </label>
      } @else {
        <div class="row2">
          <label class="field">
            <span>Player 1 <small>(goes first)</small></span>
            <input type="text" maxlength="20" placeholder="e.g. Nino" [value]="name()" (input)="name.set($any($event.target).value)" />
          </label>
          <label class="field">
            <span>Player 2</span>
            <input type="text" maxlength="20" placeholder="e.g. Anano" [value]="name2()" (input)="name2.set($any($event.target).value)" />
          </label>
        </div>
      }

      <div class="field">
        <span>Board</span>
        <div class="chips">
          @for (p of presets; track p.label) {
            <button type="button" class="chip" [class.on]="isPreset(p)" (click)="pickPreset(p)">
              <b>{{ p.label }}</b><small>{{ p.rows }}\xD7{{ p.cols }} \xB7 {{ p.win }}</small>
            </button>
          }
          <button type="button" class="chip" [class.on]="custom()" (click)="custom.set(true); menu.set('options')">
            <b>Custom</b><small>your rules</small>
          </button>
        </div>
        <p class="hint">{{ rows() }}\xD7{{ cols() }} board \xB7 get <b>{{ win() }}</b> in a row</p>
      </div>

      <div class="field">
        <span>Time for one move</span>
        <div class="chips">
          @for (m of moveChoices; track m) {
            <button type="button" class="chip" [class.on]="moveMinutes() === m" (click)="moveMinutes.set(m)">
              <b>{{ m }} min</b><small>{{ m === 2 ? 'default' : 'per move' }}</small>
            </button>
          }
        </div>
        <p class="hint">Each player has their own clock. It runs on your turn. At <b>0:00</b> you lose. Pause only if you both agree.</p>
      </div>

      <div class="drop">
        <button type="button" class="drop-btn" [class.open]="menu() === 'options'" (click)="toggleMenu('options')"
                [attr.aria-expanded]="menu() === 'options'">
          \u2699\uFE0F Options <small>rules \xB7 background \xB7 bat \xB7 passcode</small><span class="chev" aria-hidden="true">\u25BE</span>
        </button>
        @if (menu() === 'options') {
          <div class="drop-body pop-in">
            <div class="custom">
              <div class="stepper"><span>Rows</span>
                <button type="button" (click)="step('rows', -1)" aria-label="Fewer rows">\u2212</button><output>{{ rows() }}</output>
                <button type="button" (click)="step('rows', 1)" aria-label="More rows">+</button></div>
              <div class="stepper"><span>Columns</span>
                <button type="button" (click)="step('cols', -1)" aria-label="Fewer columns">\u2212</button><output>{{ cols() }}</output>
                <button type="button" (click)="step('cols', 1)" aria-label="More columns">+</button></div>
              <div class="stepper"><span>To win</span>
                <button type="button" (click)="step('win', -1)" aria-label="Shorter line">\u2212</button><output>{{ win() }}</output>
                <button type="button" (click)="step('win', 1)" aria-label="Longer line">+</button></div>
            </div>
            <div class="field">
              <span>Background</span>
              <div class="chips small">
                @for (t of themes; track t.id) {
                  <button type="button" class="chip mini theme-chip" [attr.data-t]="t.id" [class.on]="lobbyTheme() === t.id" (click)="setLobbyTheme(t.id)">{{ t.label }}</button>
                }
              </div>
            </div>
            <div class="sw2"><ng-container [ngTemplateOutlet]="switchesTpl" /></div>
            @if (mode() === 'online') {
            <label class="field">
              <span>Passcode <small>(optional, 6+ characters \u2014 we make one if empty)</small></span>
              <input type="text" maxlength="12" inputmode="numeric" placeholder="auto 6 digits" [value]="passcode()"
                     (input)="passcode.set($any($event.target).value)" />
            </label>
            }
          </div>
        }
      </div>

      @if (error()) { <p class="err shake-it">{{ error() }}</p> }
      <button type="button" class="btn primary big" [disabled]="busy()" (click)="create()">
        {{ busy() ? 'Creating\u2026' : mode() === 'local' ? 'Start game \u{1F3AE}' : 'Create game \u2728' }}
      </button>
    </section>
  } @else if (!token()) {
    <!-- \u2500\u2500 Join \u2500\u2500 -->
    <header class="brand"><h1>Gomoku</h1></header>
    <section class="card join pop-in" data-xo-nofly [attr.data-xo-perch]="''">
      <h2>Join the game</h2>
      <p class="muted">Your friend sent you this link. Enter the passcode they gave you.</p>
      <label class="field">
        <span>Your name</span>
        <input type="text" maxlength="20" placeholder="e.g. Anano" [value]="name()" (input)="name.set($any($event.target).value)" />
      </label>
      <label class="field">
        <span>Passcode</span>
        <input class="code" type="text" maxlength="12" inputmode="numeric" autocomplete="one-time-code" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022"
               [value]="joinCode()" (input)="joinCode.set($any($event.target).value)" (keyup.enter)="join()" />
      </label>
      @if (error()) { <p class="err shake-it">{{ error() }}</p> }
      <button type="button" class="btn primary big" [disabled]="busy() || !joinCode().trim()" (click)="join()">
        {{ busy() ? 'Joining\u2026' : 'Join \u{1F3AE}' }}
      </button>
      <button type="button" class="btn ghost" (click)="newGame()">Start my own game instead</button>
    </section>
  } @else if (state(); as s) {
    <!-- \u2500\u2500 The game: top bar, status, the board filling the stage, the dock at the bottom \u2500\u2500 -->
    <header class="topbar" data-xo-seat="hang">
      <div class="pl px" [class.active]="s.status === 'playing' && s.turn === 'X'">
        <span class="mk"><ng-container [ngTemplateOutlet]="pieceTpl" [ngTemplateOutletContext]="piece('X')" /></span>
        <span class="nm">{{ s.players.x.name }}@if (s.you === 'X' && !local()) { <em>you</em> }</span>
        <span class="dot" [class.on]="s.players.x.online" [title]="s.players.x.online ? 'online' : 'away'"></span>
        @if (clocks().show) {
          <span class="clk" [class.run]="clocks().x.running" [class.hot]="clocks().x.hot" [class.dead]="clocks().x.dead">{{ clocks().x.text }}</span>
        }
        @if (canPressPause('X')) {
          <button type="button" class="pbtn" [class.on]="s.pauseX" [class.held]="s.paused" (click)="togglePause('X')"
                  [attr.aria-pressed]="s.pauseX" [attr.aria-label]="s.pauseX ? 'Take back the pause request' : 'Ask to pause'">\u23F8</button>
        } @else if (s.pauseX) {
          <span class="pask" title="Asked to pause">\u23F8</span>
        }
        <strong class="pts">{{ s.score.x }}</strong>
      </div>
      <div class="mid">
        <small>Round {{ s.round }}</small>
        <span class="draws">{{ s.score.draws }} draw{{ s.score.draws === 1 ? '' : 's' }}</span>
        <small class="rule">{{ s.rows }}\xD7{{ s.cols }} \xB7 {{ s.winLength }} to win</small>
      </div>
      <div class="pl po" [class.active]="s.status === 'playing' && s.turn === 'O'">
        <strong class="pts">{{ s.score.o }}</strong>
        @if (canPressPause('O')) {
          <button type="button" class="pbtn" [class.on]="s.pauseO" [class.held]="s.paused" (click)="togglePause('O')"
                  [attr.aria-pressed]="s.pauseO" [attr.aria-label]="s.pauseO ? 'Take back the pause request' : 'Ask to pause'">\u23F8</button>
        } @else if (s.pauseO) {
          <span class="pask" title="Asked to pause">\u23F8</span>
        }
        @if (clocks().show) {
          <span class="clk" [class.run]="clocks().o.running" [class.hot]="clocks().o.hot" [class.dead]="clocks().o.dead">{{ clocks().o.text }}</span>
        }
        @if (s.players.o; as o) {
          <span class="dot" [class.on]="o.online" [title]="o.online ? 'online' : 'away'"></span>
          <span class="nm">{{ o.name }}@if (s.you === 'O' && !local()) { <em>you</em> }</span>
          <span class="mk"><ng-container [ngTemplateOutlet]="pieceTpl" [ngTemplateOutletContext]="piece('O')" /></span>
        } @else {
          <span class="nm muted">waiting\u2026</span>
        }
      </div>
    </header>

    <div class="status-row">
      <div class="status" [class.mine]="myTurn()">
        @if (s.status === 'playing') {
          <span class="pill-mk"><ng-container [ngTemplateOutlet]="pieceTpl" [ngTemplateOutletContext]="piece(s.turn)" /></span>
        }
        <span>{{ headline() }}</span>
        @if (pauseNote()) {
          <span class="pause-note">{{ pauseNote() }}</span>
          @if (canAgree()) {
            <button type="button" class="btn small" (click)="togglePause(s.you)">Agree</button>
          }
        }
        @if (!netOk()) { <span class="net">reconnecting\u2026</span> }
      </div>
    </div>

    <div class="stage">
      <div class="board" [class.big]="s.cols > 6" [class.huge]="s.cols > 10" [class.giant]="s.cols > 15" [class.mine]="myTurn()"
           [class.done]="s.status !== 'playing'" [class.paused]="s.paused" data-xo-nofly [attr.data-xo-perch]="''"
           [style]="boardStyle()" role="grid" [attr.aria-label]="s.rows + ' by ' + s.cols + ' board'">
        <span class="axis corner" aria-hidden="true"></span>
        @for (letter of colLabels(); track letter) {
          <span class="axis" aria-hidden="true">{{ letter }}</span>
        }
        @for (c of cells(); track c.i) {
          @if (c.c === 0) { <span class="axis" aria-hidden="true">{{ c.r + 1 }}</span> }
          <button type="button" class="cell" role="gridcell"
                  [class.filled]="!!c.mark" [class.win]="c.win" [class.last]="c.last" [class.ghost]="c.ghost"
                  [class.shake-it]="shake() === c.i" [class.lose]="s.status === 'won' && !c.win && !!c.mark"
                  [disabled]="!!c.mark || !myTurn()" (click)="play(c.i)"
                  [attr.aria-label]="coord(c.r, c.c) + (c.mark ? ' ' + c.mark : ' empty')">
            @if (c.mark) {
              <ng-container [ngTemplateOutlet]="pieceTpl"
                            [ngTemplateOutletContext]="{ shape: piece(c.mark).shape, color: piece(c.mark).color, anim: true }" />
            } @else if (myTurn() && s.cols <= 15) {
              <span class="hint-mk"><ng-container [ngTemplateOutlet]="pieceTpl" [ngTemplateOutletContext]="piece(s.you)" /></span>
            }
          </button>
        }
      </div>

      @if (s.status === 'waiting') {
        <div class="overlay card pop-in">
          <div class="waiting-dots" aria-hidden="true"><i></i><i></i><i></i></div>
          <p><b>Waiting for your friend</b></p>
          <p class="muted">Send them the link and the passcode.</p>
          <button type="button" class="btn primary" (click)="menu.set('invite')">Invite \u{1F48C}</button>
        </div>
      }
      @if (s.status === 'won' || s.status === 'draw') {
        <div class="overlay card result pop-in" [class.win]="s.status === 'won' && s.winner === s.you">
          <div class="big-emoji">{{ s.status === 'draw' ? '\u{1F91D}' : s.endReason === 'timeout' ? '\u23F1\uFE0F' : s.winner === s.you ? '\u{1F3C6}' : '\u{1F327}\uFE0F' }}</div>
          <p><b>{{ headline() }}</b></p>
          <button type="button" class="btn primary big" (click)="rematch()">Play again \u21BB</button>
        </div>
      }
    </div>

    <!-- \u2500\u2500 dock: every tool is one button; its panel opens upwards \u2500\u2500 -->
    @if (menu()) { <div class="scrim" (click)="menu.set(null)" aria-hidden="true"></div> }
    <nav class="dock" aria-label="Game tools" data-xo-seat="sit">
      @if (!local()) {
        <button type="button" class="dk" [class.on]="chatOpen()" (click)="toggleChat()" [attr.aria-pressed]="chatOpen()" aria-label="Chat">
          <span class="ic">\u{1F4AC}</span><span class="lb">Chat</span>
          @if (unread()) { <span class="badge">+{{ unread() > 99 ? 99 : unread() }}</span> }
        </button>
        <button type="button" class="dk" [class.on]="menu() === 'invite'" (click)="toggleMenu('invite')" aria-label="Invite">
          <span class="ic">\u{1F517}</span><span class="lb">Invite</span>
        </button>
      }
      <button type="button" class="dk" [class.on]="menu() === 'style'" (click)="toggleMenu('style')" aria-label="Style">
        <span class="ic">\u{1F3A8}</span><span class="lb">Style</span>
      </button>
      <button type="button" class="dk" [class.on]="menu() === 'moves'" (click)="toggleMoves()" aria-label="Moves">
        <span class="ic">\u{1F4DC}</span><span class="lb">Moves</span>
      </button>
      <button type="button" class="dk" [class.on]="menu() === 'music'" [class.live]="music.playing()" (click)="toggleMenu('music')" aria-label="Music">
        <span class="ic">{{ music.playing() ? '\u{1F3B6}' : '\u{1F3B5}' }}</span><span class="lb">Music</span>
      </button>
      <button type="button" class="dk" [class.on]="menu() === 'more' || menu() === 'leave'" (click)="toggleMenu('more')" aria-label="More">
        <span class="ic">\u22EF</span><span class="lb">More</span>
      </button>
    </nav>

    <app-xo-music #music [panelOpen]="menu() === 'music'" (closePanel)="menu.set(null)" />

    @switch (menu()) {
      @case ('invite') {
        <div class="xo-pop" role="dialog" aria-label="Invite">
          <header class="pop-head"><b>\u{1F517} Invite your friend</b><button type="button" class="x" (click)="menu.set(null)" aria-label="Close">\u2715</button></header>
          <div class="kv">
            <span>Link</span>
            <div class="copyrow"><code class="linkbox">{{ link() }}</code>
              <button type="button" class="btn small" (click)="copy(link(), 'Link')">Copy</button></div>
          </div>
          <div class="kv">
            <span>Passcode</span>
            <div class="copyrow"><code class="codebox">{{ s.passcode }}</code>
              <button type="button" class="btn small" (click)="copy(s.passcode, 'Passcode')">Copy</button></div>
          </div>
          <button type="button" class="btn primary" (click)="share()">Share link + passcode \u{1F48C}</button>
          <details class="more-info">
            <summary>Play on another device</summary>
            <p class="muted small-note">Your seat stays with this browser. To move it, open this link on the other device.
              Anyone with it plays as you, so send it only to yourself.</p>
            <button type="button" class="btn small" (click)="copy(seatLink(), 'Seat link')">Copy my seat link \u{1F511}</button>
          </details>
        </div>
      }
      @case ('style') {
        <div class="xo-pop" role="dialog" aria-label="Style">
          <header class="pop-head"><b>\u{1F3A8} {{ local() ? 'Players' : 'Your style' }}</b><button type="button" class="x" (click)="menu.set(null)" aria-label="Close">\u2715</button></header>
          @if (local()) {
            <div class="seg2" role="radiogroup" aria-label="Which player">
              <button type="button" role="radio" [attr.aria-checked]="styleSeat() === 'X'" [class.on]="styleSeat() === 'X'" (click)="styleSeat.set('X')">{{ s.players.x.name }}</button>
              <button type="button" role="radio" [attr.aria-checked]="styleSeat() === 'O'" [class.on]="styleSeat() === 'O'" (click)="styleSeat.set('O')">{{ s.players.o?.name ?? 'Player 2' }}</button>
            </div>
          }
          <label class="field">
            <span>{{ local() ? 'Name' : 'Your name' }}</span>
            <input type="text" maxlength="20" [value]="me()?.name ?? ''" (change)="customize({ name: $any($event.target).value })" />
          </label>
          <div class="field">
            <span>Your piece</span>
            <div class="swatches">
              @for (sh of shapes; track sh.id) {
                <button type="button" class="shape-btn" [class.on]="me()?.shape === sh.id" (click)="customize({ shape: sh.id })" [attr.aria-label]="sh.label">
                  <ng-container [ngTemplateOutlet]="pieceTpl" [ngTemplateOutletContext]="{ shape: sh.id, color: me()?.color }" />
                </button>
              }
            </div>
          </div>
          <div class="field">
            <span>Colour</span>
            <div class="swatches">
              @for (col of colors; track col) {
                <button type="button" class="color-btn" [class.on]="me()?.color === col" [style.background]="col"
                        (click)="customize({ color: col })" [attr.aria-label]="'Colour ' + col"></button>
              }
            </div>
          </div>
          <div class="field">
            <span>Background <small>(only on your screen)</small></span>
            <div class="chips small">
              @for (t of themes; track t.id) {
                <button type="button" class="chip mini theme-chip" [attr.data-t]="t.id" [class.on]="s.theme === t.id" (click)="customize({ theme: t.id })">{{ t.label }}</button>
              }
            </div>
          </div>
        </div>
      }
      @case ('moves') {
        <div class="xo-pop" role="dialog" aria-label="Moves">
          <header class="pop-head"><b>\u{1F4DC} This round</b><button type="button" class="x" (click)="menu.set(null)" aria-label="Close">\u2715</button></header>
          @if (history(); as h) {
            @if (h.current.length) {
              <ol class="mlist">
                @for (m of h.current; track $index) {
                  <li><span class="mk"><ng-container [ngTemplateOutlet]="pieceTpl" [ngTemplateOutletContext]="piece(m.p)" /></span>{{ coord(m.r, m.c) }}</li>
                }
              </ol>
            } @else { <p class="muted">No moves yet.</p> }
            @if (h.rounds.length) {
              <h3>Past rounds</h3>
              <ul class="rounds">
                @for (r of h.rounds.slice().reverse(); track r.round) {
                  <li><b>#{{ r.round }}</b><span>{{ r.winner ? nameOf(r.winner) + ' won' : 'Draw' }}</span><small>{{ r.moveCount ?? r.moves.length }} moves</small></li>
                }
              </ul>
            }
          } @else { <p class="muted">Loading\u2026</p> }
        </div>
      }
      @case ('more') {
        <div class="xo-pop" role="dialog" aria-label="More">
          <header class="pop-head"><b>\u22EF More</b><button type="button" class="x" (click)="menu.set(null)" aria-label="Close">\u2715</button></header>
          <ng-container [ngTemplateOutlet]="switchesTpl" />
          <button type="button" class="btn ghost" (click)="askNewGame()">\u2795 New game</button>
        </div>
      }
      @case ('leave') {
        <div class="xo-pop" role="alertdialog" aria-label="Leave this game?">
          <p><b>Leave this game?</b></p>
          <p class="muted small-note">Your seat stays in this browser: open the game link again to come back.</p>
          <div class="row2">
            <button type="button" class="btn ghost" (click)="menu.set(null)">Stay</button>
            <button type="button" class="btn primary" (click)="newGame()">Leave</button>
          </div>
        </div>
      }
    }

    @if (!local()) {
    <app-xo-chat [lines]="chat()" [you]="s.you" [seats]="chatSeats()" [sending]="sending()"
                 [wide]="wide()" [(open)]="chatOpen" [(width)]="chatWidth" [(text)]="chatText" (send)="sendChat($event)" />
    }
  } @else {
    <header class="brand"><h1>Gomoku</h1></header>
    <section class="card pop-in loading">
      @if (error()) {
        <p class="err">{{ error() }}</p>
        <button type="button" class="btn primary" (click)="newGame()">Start a new game</button>
      } @else {
        <div class="waiting-dots" aria-hidden="true"><i></i><i></i><i></i></div>
        <p class="muted">Loading game\u2026</p>
      }
    </section>
  }

  @for (p of confetti(); track $index) {
    <i class="confetti" aria-hidden="true"
       [style.left.%]="p.left" [style.animation-delay.s]="p.delay" [style.animation-duration.s]="p.dur"
       [style.background]="'hsl(' + p.hue + ' 70% 68%)'" [style.rotate.deg]="p.rot"></i>
  }

  @if (toast()) { <div class="toast pop-in" role="status">{{ toast() }}</div> }

  @if (batMode()) { <app-xo-bat [day]="theme() === 'day'" /> }
</div>
`, styles: ['/* src/app/game/xo-game.sky.css */\n.xo-root {\n  --sky-a: #0d1f5c;\n  --sky-b: #1f4aa0;\n  --sky-c: #2f6cb8;\n  --k1: #4f7fc4;\n  --k2: #7fa6d8;\n  --k3: #3a69b0;\n  --k4: #93b7e0;\n  --k5: #b8cfea;\n  --k6: #e9cf7e;\n  --halo: #f2cf5b;\n  --core: #f7ecc0;\n  --moon: #efd06a;\n  --hill1: #1b2f66;\n  --hill2: #132350;\n  --tree: #0f2a22;\n  --tree-line: #2c5a3e;\n}\n.xo-root[data-theme=dusk] {\n  --sky-a: #241b45;\n  --sky-b: #5b3a68;\n  --sky-c: #a8667a;\n  --k1: #7d5f9e;\n  --k2: #c493aa;\n  --k3: #6a4d88;\n  --k4: #d9b0bd;\n  --k5: #e8cbc6;\n  --k6: #f2c58e;\n  --halo: #f6c486;\n  --core: #f8e3c4;\n  --moon: #f5d19c;\n  --hill1: #33244a;\n  --hill2: #241a38;\n  --tree: #1a1230;\n  --tree-line: #4a3866;\n}\n.xo-root[data-theme=forest] {\n  --sky-a: #0e2620;\n  --sky-b: #1d4538;\n  --sky-c: #356550;\n  --k1: #467e62;\n  --k2: #8bbd9a;\n  --k3: #346650;\n  --k4: #a8d0b2;\n  --k5: #c6e2cb;\n  --k6: #dfe59a;\n  --halo: #dfe78f;\n  --core: #eef2c8;\n  --moon: #e6eaa8;\n  --hill1: #163628;\n  --hill2: #0e271d;\n  --tree: #081a12;\n  --tree-line: #2b5a40;\n}\n.xo-root[data-theme=ocean] {\n  --sky-a: #06243a;\n  --sky-b: #0d4565;\n  --sky-c: #17708e;\n  --k1: #2a7ca4;\n  --k2: #72b8d0;\n  --k3: #20678c;\n  --k4: #95cfe0;\n  --k5: #bfe3ee;\n  --k6: #a8ecf0;\n  --halo: #aee9f5;\n  --core: #e1f6fb;\n  --moon: #d6f1f8;\n  --hill1: #0a3650;\n  --hill2: #07283e;\n  --tree: #062033;\n  --tree-line: #165070;\n}\n.xo-root[data-theme=ocean] .tree,\n.xo-root[data-theme=ocean] .tree-line {\n  display: none;\n}\n.xo-root[data-theme=day] {\n  --sky-a: #5aa9e6;\n  --sky-b: #8cc8f0;\n  --sky-c: #cfe9f7;\n  --k1: #ffffff;\n  --k2: #eaf5fc;\n  --k3: #f6fbff;\n  --k4: #ffffff;\n  --k5: #ffffff;\n  --k6: #ffe39a;\n  --halo: #ffe08a;\n  --core: #fff6d6;\n  --moon: #ffd54f;\n  --hill1: #6fb36b;\n  --hill2: #4e9a55;\n  --tree: #2f6b3a;\n  --tree-line: #5c9e5f;\n}\n.xo-root[data-theme=day] .sky .stars,\n.xo-root[data-theme=day] .sky .moon-cut {\n  display: none;\n}\n.xo-root[data-theme=day] .sky .strokes path {\n  opacity: 0.55;\n}\n.xo-root[data-theme=day] .sky .spin {\n  opacity: 0.25;\n}\n.xo-root[data-theme=day] .sky::after {\n  background:\n    radial-gradient(\n      ellipse at 50% 45%,\n      rgba(8, 12, 35, 0) 45%,\n      rgba(8, 12, 35, 0.18) 100%);\n}\n.xo-root[data-theme=day] .brand h1 {\n  color: #1d2a5c;\n  text-shadow: 0 2px 12px rgba(255, 255, 255, 0.6);\n}\n.sky {\n  position: fixed;\n  inset: 0;\n  z-index: 0;\n  pointer-events: none;\n  overflow: hidden;\n}\n.sky svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n.sky .ga {\n  stop-color: var(--sky-a);\n  transition: stop-color 1.2s;\n}\n.sky .gb {\n  stop-color: var(--sky-b);\n  transition: stop-color 1.2s;\n}\n.sky .gc {\n  stop-color: var(--sky-c);\n  transition: stop-color 1.2s;\n}\n.sky .h0 {\n  stop-color: var(--core);\n}\n.sky .h1 {\n  stop-color: var(--halo);\n  stop-opacity: 0.75;\n}\n.sky .h2 {\n  stop-color: var(--halo);\n  stop-opacity: 0;\n}\n.sky .k1 {\n  stroke: var(--k1);\n}\n.sky .k2 {\n  stroke: var(--k2);\n}\n.sky .k3 {\n  stroke: var(--k3);\n}\n.sky .k4 {\n  stroke: var(--k4);\n}\n.sky .k5 {\n  stroke: var(--k5);\n}\n.sky .k6 {\n  stroke: var(--k6);\n}\n.sky .core {\n  fill: var(--core);\n}\n.sky .moon-face {\n  fill: var(--moon);\n}\n.sky .moon-cut {\n  fill: var(--sky-a);\n}\n.sky .hill1 {\n  fill: var(--hill1);\n}\n.sky .hill2 {\n  fill: var(--hill2);\n}\n.sky .tree {\n  fill: var(--tree);\n}\n.sky .tree-line {\n  stroke: var(--tree-line);\n}\n.sky .strokes path {\n  opacity: 0.75;\n  animation: drift 52s steps(1040) infinite;\n}\n.sky .strokes path:nth-child(even) {\n  animation-duration: 72s;\n  animation-timing-function: steps(1440);\n  animation-direction: reverse;\n}\n@keyframes drift {\n  to {\n    stroke-dashoffset: -232;\n  }\n}\n.sky .spin {\n  transform-origin: 650px 280px;\n  animation: swirl 160s linear infinite !important;\n}\n@keyframes swirl {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.sky .stars g {\n  animation: twinkle 10s steps(20) infinite;\n  transform-box: fill-box;\n  transform-origin: center;\n}\n.sky .stars g:nth-child(2n) {\n  animation-delay: -2s;\n}\n.sky .stars g:nth-child(3n) {\n  animation-delay: -3.5s;\n}\n@keyframes twinkle {\n  0%, 100% {\n    opacity: 0.75;\n    scale: 1;\n  }\n  10%, 90% {\n    opacity: 0.766;\n    scale: 1.0065;\n  }\n  20%, 80% {\n    opacity: 0.816;\n    scale: 1.0266;\n  }\n  30%, 70% {\n    opacity: 0.884;\n    scale: 1.0534;\n  }\n  40%, 60% {\n    opacity: 0.934;\n    scale: 1.0735;\n  }\n  50% {\n    opacity: 0.95;\n    scale: 1.08;\n  }\n}\n.sky::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    radial-gradient(\n      ellipse at 50% 45%,\n      rgba(8, 12, 35, 0) 35%,\n      rgba(8, 12, 35, 0.45) 100%);\n}\n', '/* src/app/game/xo-game.page.css */\n:host {\n  --ink: #e6e9f2;\n  --muted: #9aa3c2;\n  --panel: rgba(20, 25, 54, 0.8);\n  --panel-solid: #1a2046;\n  --panel-2: #232a58;\n  --line: rgba(150, 160, 225, 0.2);\n  --accent: #8b7cf6;\n  --accent-2: #c77d98;\n  --gold: #f2d27a;\n  --ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --dock-h: 64px;\n  --chat-space: 0px;\n  display: block;\n  height: calc(100dvh - var(--app-banner-h, 0px));\n  overflow: hidden;\n  box-sizing: border-box;\n  color: var(--ink);\n  font-family:\n    ui-rounded,\n    "SF Pro Rounded",\n    "Nunito",\n    "Quicksand",\n    "Segoe UI",\n    system-ui,\n    sans-serif;\n  background: #10173a;\n  scrollbar-color: rgba(139, 124, 246, 0.45) transparent;\n}\n:host * {\n  scrollbar-width: thin;\n  scrollbar-color: rgba(139, 124, 246, 0.45) transparent;\n}\n:host *::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n:host *::-webkit-scrollbar-track {\n  background: transparent;\n}\n:host *::-webkit-scrollbar-thumb {\n  background: rgba(139, 124, 246, 0.45);\n  border-radius: 6px;\n}\n:host *::-webkit-scrollbar-button {\n  display: none;\n  height: 0;\n}\n.xo-root {\n  position: relative;\n  height: 100%;\n  max-width: 760px;\n  margin: 0 auto;\n  padding: 16px 14px;\n  box-sizing: border-box;\n  display: grid;\n  grid-template-rows: auto minmax(0, 1fr);\n  align-content: start;\n  gap: 14px;\n  justify-items: center;\n}\n.xo-root.in-game {\n  max-width: 1100px;\n  grid-template-rows: auto auto minmax(0, 1fr);\n  gap: 8px;\n  padding: 10px 12px calc(var(--dock-h) + 18px);\n}\n.brand,\n.card,\n.topbar,\n.status-row,\n.stage,\n.toast {\n  position: relative;\n  z-index: 1;\n}\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.brand h1 {\n  margin: 0;\n  font-size: clamp(22px, 5vw, 30px);\n  font-weight: 800;\n  letter-spacing: 0.5px;\n  color: #f1e9cf;\n  text-shadow: 0 2px 14px rgba(242, 210, 122, 0.35);\n}\n.logo {\n  display: inline-flex;\n  gap: 2px;\n}\n.logo i {\n  display: inline-block;\n  width: 26px;\n  height: 26px;\n  animation: bob 3.6s ease-in-out infinite;\n}\n.logo .lo {\n  animation-delay: -1.8s;\n}\n@keyframes bob {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-4px);\n  }\n}\n.card {\n  width: 100%;\n  background: var(--panel);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  border: 1px solid var(--line);\n  border-radius: 22px;\n  box-shadow: 0 14px 36px rgba(4, 8, 30, 0.45);\n  padding: 18px;\n  box-sizing: border-box;\n}\n.lobby,\n.join,\n.loading {\n  max-width: 520px;\n  display: grid;\n  gap: 10px;\n  align-content: start;\n  align-self: start;\n  max-height: 100%;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n}\nh2 {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 800;\n  color: var(--ink);\n}\nh3 {\n  margin: 2px 0 8px;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--muted);\n  text-transform: uppercase;\n  letter-spacing: 0.8px;\n}\n.muted {\n  color: var(--muted);\n  margin: 0;\n}\n.hint {\n  margin: -4px 0 0;\n  text-align: center;\n  color: var(--muted);\n  font-size: 14px;\n}\n.hint b {\n  color: var(--gold);\n}\n.field {\n  display: grid;\n  gap: 6px;\n}\n.field > span {\n  font-weight: 700;\n  font-size: 14px;\n  color: var(--ink);\n}\n.field small {\n  color: var(--muted);\n  font-weight: 500;\n}\ninput[type=text] {\n  font: inherit;\n  font-size: 16px;\n  padding: 12px 14px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  color: var(--ink);\n  outline: none;\n  transition: border-color 0.4s, box-shadow 0.4s;\n}\ninput[type=text]::placeholder {\n  color: #6f789c;\n}\ninput[type=text]:focus {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 4px rgba(139, 124, 246, 0.18);\n}\ninput.code {\n  text-align: center;\n  font-size: 26px;\n  letter-spacing: 8px;\n  font-weight: 800;\n}\n.chips {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));\n  gap: 8px;\n}\n.chips.small {\n  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));\n}\n.chip {\n  font: inherit;\n  cursor: pointer;\n  display: grid;\n  gap: 2px;\n  text-align: left;\n  padding: 10px 12px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  color: var(--ink);\n  transition:\n    transform 0.4s var(--ease),\n    border-color 0.4s,\n    background 0.4s;\n}\n.chip b {\n  font-size: 15px;\n}\n.chip small {\n  color: var(--muted);\n  font-size: 12px;\n}\n.chip:hover {\n  transform: translateY(-2px);\n  border-color: rgba(139, 124, 246, 0.5);\n}\n.chip.on {\n  border-color: var(--accent);\n  background: #2a2f63;\n  box-shadow: inset 0 0 0 1px var(--accent);\n}\n.chip.mini {\n  text-align: center;\n  font-size: 13px;\n  padding: 8px;\n}\n.theme-chip[data-t=night] {\n  background:\n    linear-gradient(\n      135deg,\n      #0d1f5c,\n      #2f6cb8);\n}\n.theme-chip[data-t=dusk] {\n  background:\n    linear-gradient(\n      135deg,\n      #241b45,\n      #a8667a);\n}\n.theme-chip[data-t=forest] {\n  background:\n    linear-gradient(\n      135deg,\n      #0e2620,\n      #356550);\n}\n.theme-chip[data-t=ocean] {\n  background:\n    linear-gradient(\n      135deg,\n      #06243a,\n      #17708e);\n}\n.theme-chip[data-t=day] {\n  background:\n    linear-gradient(\n      135deg,\n      #5aa9e6,\n      #cfe9f7);\n  color: #1d2a5c;\n}\n.theme-chip.on {\n  box-shadow: inset 0 0 0 2px var(--gold);\n  border-color: var(--gold);\n}\n.custom {\n  display: grid;\n  gap: 10px;\n  padding: 12px;\n  border-radius: 16px;\n  background: rgba(35, 42, 88, 0.55);\n  border: 1px dashed var(--line);\n}\n.stepper {\n  display: grid;\n  grid-template-columns: 1fr 40px 48px 40px;\n  align-items: center;\n  gap: 6px;\n}\n.stepper span {\n  font-weight: 700;\n  font-size: 14px;\n}\n.stepper output {\n  text-align: center;\n  font-weight: 800;\n  font-size: 18px;\n  color: var(--gold);\n}\n.stepper button {\n  font: inherit;\n  font-size: 20px;\n  font-weight: 800;\n  height: 40px;\n  border-radius: 12px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  color: var(--accent);\n  cursor: pointer;\n  transition: transform 0.3s var(--ease);\n}\n.stepper button:active {\n  transform: scale(0.92);\n}\n.btn {\n  font: inherit;\n  font-weight: 800;\n  font-size: 15px;\n  cursor: pointer;\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  padding: 11px 16px;\n  background: var(--panel-2);\n  color: var(--ink);\n  transition:\n    transform 0.35s var(--ease),\n    filter 0.4s,\n    background 0.4s;\n}\n.btn:hover {\n  filter: brightness(1.1);\n  transform: translateY(-1px);\n}\n.btn:active {\n  transform: translateY(1px);\n}\n.btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n.btn.primary {\n  color: #f4eefc;\n  border-color: transparent;\n  background:\n    linear-gradient(\n      135deg,\n      #6d5fd6,\n      #b06d8e);\n  box-shadow: 0 8px 22px rgba(109, 95, 214, 0.3);\n}\n.btn.big {\n  font-size: 17px;\n  padding: 14px 18px;\n}\n.btn.small {\n  font-size: 13px;\n  padding: 8px 12px;\n}\n.btn.ghost {\n  background: var(--panel);\n  color: var(--ink);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.err {\n  margin: 0;\n  color: #f08aa0;\n  font-weight: 700;\n  text-align: center;\n}\n.piece {\n  width: 100%;\n  height: 100%;\n  display: block;\n  overflow: visible;\n  --pc: #e6e9f2;\n}\n.piece .stroke {\n  fill: none;\n  stroke: var(--pc);\n  stroke-width: 15;\n  stroke-linecap: round;\n}\n.piece .fill {\n  fill: var(--pc);\n  stroke: rgba(10, 14, 40, 0.25);\n  stroke-width: 2;\n}\n.piece .string {\n  fill: none;\n  stroke: #8f99bd;\n  stroke-width: 2.5;\n  stroke-linecap: round;\n}\n.piece .shine {\n  fill: none;\n  stroke: #f3f1ea;\n  stroke-width: 5;\n  stroke-linecap: round;\n  opacity: 0.6;\n}\n.piece .shine-fill {\n  fill: #f3f1ea;\n  opacity: 0.5;\n}\n.piece .eye {\n  fill: #1b2144;\n}\n.piece .mouth {\n  fill: none;\n  stroke: #1b2144;\n  stroke-width: 5;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.piece[data-shape=x] .stroke {\n  filter: drop-shadow(0 3px 0 rgba(0, 0, 0, 0.25));\n}\n.piece.anim .stroke {\n  stroke-dasharray: 180;\n  stroke-dashoffset: 180;\n  animation: draw 0.75s var(--ease) forwards;\n}\n.piece.anim .s2 {\n  animation-delay: 0.3s;\n}\n.piece.anim .shine {\n  opacity: 0;\n  animation: fade-in 0.6s ease 0.9s forwards;\n}\n.piece.anim[data-shape=balloon],\n.piece.anim[data-shape=star],\n.piece.anim[data-shape=heart],\n.piece.anim[data-shape=smile],\n.piece.anim[data-shape=xsmile] {\n  animation: float-in 1.1s var(--ease) both;\n}\n.piece.anim[data-shape=balloon] .body {\n  transform-origin: 50% 90%;\n  animation: sway 4.5s ease-in-out 1.1s infinite;\n}\n.piece.anim[data-shape=star] {\n  animation: float-in 1.1s var(--ease) both, glimmer 4s ease-in-out 1.1s infinite;\n}\n.piece.anim[data-shape=heart] {\n  animation: float-in 1.1s var(--ease) both, beat 3.2s ease-in-out 1.1s infinite;\n}\n@keyframes draw {\n  to {\n    stroke-dashoffset: 0;\n  }\n}\n@keyframes fade-in {\n  to {\n    opacity: 0.6;\n  }\n}\n@keyframes float-in {\n  from {\n    transform: translateY(30%) scale(0.4);\n    opacity: 0;\n  }\n  to {\n    transform: none;\n    opacity: 1;\n  }\n}\n@keyframes sway {\n  0%, 100% {\n    transform: rotate(-2.5deg);\n  }\n  50% {\n    transform: rotate(2.5deg) translateY(-1px);\n  }\n}\n@keyframes glimmer {\n  0%, 100% {\n    filter: none;\n  }\n  50% {\n    filter: drop-shadow(0 0 5px var(--pc));\n  }\n}\n@keyframes beat {\n  0%, 100% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.06);\n  }\n}\n.topbar {\n  width: 100%;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n  align-items: center;\n  gap: 8px;\n  padding: 6px 8px;\n  box-sizing: border-box;\n  border-radius: 18px;\n  background: var(--panel);\n  border: 1px solid var(--line);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n}\n.pl {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  padding: 6px 10px;\n  border-radius: 14px;\n  transition: background 0.8s var(--ease), box-shadow 0.8s var(--ease);\n}\n.po {\n  justify-content: flex-end;\n}\n.pl.active {\n  background: rgba(139, 124, 246, 0.16);\n  box-shadow: inset 0 0 0 1px rgba(139, 124, 246, 0.55);\n}\n.pl .mk {\n  width: 22px;\n  height: 22px;\n  flex: none;\n}\n.nm {\n  font-weight: 800;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  min-width: 0;\n}\n.nm em {\n  font-style: normal;\n  font-size: 11px;\n  color: #f4eefc;\n  background: var(--accent);\n  border-radius: 8px;\n  padding: 1px 6px;\n  margin-left: 4px;\n  vertical-align: 2px;\n}\n.pts {\n  font-size: 26px;\n  font-weight: 900;\n  min-width: 24px;\n  text-align: center;\n  color: var(--gold);\n}\n.clk {\n  font-family:\n    ui-monospace,\n    "SF Mono",\n    Consolas,\n    monospace;\n  font-variant-numeric: tabular-nums;\n  font-weight: 800;\n  font-size: 13px;\n  min-width: 3.4em;\n  text-align: center;\n  padding: 2px 6px;\n  border-radius: 8px;\n  background: rgba(0, 0, 0, 0.22);\n  color: var(--muted);\n  flex: none;\n}\n.clk.run {\n  color: var(--gold);\n}\n.clk.hot {\n  color: #f08aa0;\n  animation: hotblink 1s steps(2, end) infinite;\n}\n.clk.dead {\n  color: #f08aa0;\n}\n@keyframes hotblink {\n  50% {\n    opacity: 0.35;\n  }\n}\n.pbtn,\n.pask {\n  width: 26px;\n  height: 26px;\n  flex: none;\n  display: grid;\n  place-items: center;\n  border-radius: 8px;\n  border: 1px solid var(--line);\n  background: transparent;\n  color: var(--muted);\n  font-size: 13px;\n  line-height: 1;\n  padding: 0;\n}\n.pbtn {\n  font: inherit;\n  cursor: pointer;\n}\n.pbtn.on {\n  color: var(--gold);\n  border-color: var(--gold);\n}\n.pbtn.held {\n  background: rgba(242, 210, 122, 0.22);\n}\n.pause-note {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--gold);\n}\n.dot {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: #4a5275;\n  flex: none;\n}\n.dot.on {\n  background: #6fd3a0;\n  animation: ping 2.6s infinite;\n}\n@keyframes ping {\n  0% {\n    box-shadow: 0 0 0 0 rgba(111, 211, 160, 0.5);\n  }\n  70%, 100% {\n    box-shadow: 0 0 0 8px rgba(111, 211, 160, 0);\n  }\n}\n.mid {\n  display: grid;\n  justify-items: center;\n  text-align: center;\n  gap: 1px;\n}\n.mid small {\n  color: var(--muted);\n  font-size: 11px;\n  white-space: nowrap;\n}\n.draws {\n  font-weight: 800;\n  font-size: 13px;\n}\n.status-row {\n  min-height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.status {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 8px;\n  padding: 9px 18px;\n  border-radius: 999px;\n  background: var(--panel);\n  border: 1px solid var(--line);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  font-weight: 800;\n  font-size: 17px;\n  transition: transform 0.8s var(--ease), border-color 0.8s;\n}\n.status.mine {\n  transform: scale(1.04);\n  border-color: rgba(242, 210, 122, 0.6);\n  animation: glow 3s ease-in-out infinite;\n}\n@keyframes glow {\n  0%, 100% {\n    box-shadow: 0 4px 14px rgba(242, 210, 122, 0.1);\n  }\n  50% {\n    box-shadow: 0 4px 24px rgba(242, 210, 122, 0.35);\n  }\n}\n.pill-mk {\n  width: 20px;\n  height: 20px;\n  display: inline-block;\n}\n.net {\n  font-size: 12px;\n  color: #f08aa0;\n  font-weight: 700;\n}\n.copyrow {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.linkbox,\n.codebox {\n  flex: 1;\n  min-width: 0;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: var(--panel-solid);\n  border: 1px solid var(--line);\n  color: var(--ink);\n  font-family:\n    ui-monospace,\n    "SF Mono",\n    Consolas,\n    monospace;\n  font-size: 13px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.codebox {\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: 6px;\n  text-align: center;\n  color: var(--gold);\n}\n.stage {\n  width: 100%;\n  min-height: 0;\n  container-type: size;\n  display: grid;\n  place-items: center;\n  position: relative;\n}\n.board {\n  display: grid;\n  gap: var(--gap, 8px);\n  padding: calc(var(--gap, 8px) + 4px);\n  border-radius: 24px;\n  background: rgba(18, 22, 50, 0.82);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  box-shadow: 0 18px 50px rgba(4, 8, 30, 0.5), 0 0 0 2px rgba(242, 210, 122, 0.3);\n  animation: pop 0.8s var(--ease) both;\n}\n.cell {\n  position: relative;\n  padding: 10%;\n  border: 0;\n  border-radius: calc(var(--cell) * 0.22);\n  cursor: pointer;\n  background: #222a55;\n  box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.18);\n  transition: background 0.5s var(--ease), transform 0.5s var(--ease);\n  display: grid;\n  place-items: center;\n  -webkit-tap-highlight-color: transparent;\n  color: var(--ink);\n}\n.board.huge .cell {\n  border-radius: 4px;\n  padding: 6%;\n}\n.board.giant {\n  border-radius: 14px;\n}\n.board.giant .cell {\n  border-radius: 2px;\n  padding: 4%;\n  box-shadow: none;\n}\n.cell:disabled {\n  cursor: default;\n}\n.board.mine .cell:not(.filled):hover {\n  background: #2c3570;\n  transform: scale(1.04);\n}\n.cell.filled {\n  background: #283063;\n}\n.cell.last {\n  box-shadow: inset 0 0 0 max(2px, calc(var(--cell) * 0.04)) var(--gold), 0 0 12px rgba(242, 210, 122, 0.35);\n}\n.cell.last::after {\n  content: "";\n  position: absolute;\n  top: max(3px, calc(var(--cell) * 0.08));\n  right: max(3px, calc(var(--cell) * 0.08));\n  width: max(5px, calc(var(--cell) * 0.12));\n  height: max(5px, calc(var(--cell) * 0.12));\n  border-radius: 50%;\n  background: var(--gold);\n  box-shadow: 0 0 6px rgba(242, 210, 122, 0.8);\n  animation: lastping 1.2s ease-out 3;\n  pointer-events: none;\n}\n@keyframes lastping {\n  0% {\n    transform: scale(1);\n    opacity: 1;\n  }\n  50% {\n    transform: scale(1.7);\n    opacity: 0.55;\n  }\n  100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.cell.ghost {\n  opacity: 0.55;\n}\n.cell.win {\n  background: #3a3566;\n  z-index: 1;\n  animation: winpulse 2.2s ease-in-out infinite alternate;\n}\n.cell.lose {\n  opacity: 0.45;\n  transition: opacity 1.2s ease;\n}\n.board.done .cell:not(.filled) {\n  opacity: 0.55;\n  transition: opacity 1.2s ease;\n}\n.board.paused {\n  box-shadow: 0 18px 50px rgba(4, 8, 30, 0.5), 0 0 0 2px rgba(242, 210, 122, 0.75);\n}\n.axis {\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  color: var(--gold);\n  opacity: 0.8;\n  -webkit-user-select: none;\n  user-select: none;\n  pointer-events: none;\n  font-size: max(9px, min(13px, calc(var(--cell) * 0.28)));\n}\n@keyframes winpulse {\n  from {\n    transform: scale(1);\n    box-shadow: 0 0 0 0 rgba(242, 210, 122, 0);\n  }\n  to {\n    transform: scale(1.06);\n    box-shadow: 0 0 16px 2px rgba(242, 210, 122, 0.45);\n  }\n}\n.hint-mk {\n  width: 100%;\n  height: 100%;\n  opacity: 0;\n  transition: opacity 0.5s ease;\n}\n.cell:hover .hint-mk {\n  opacity: 0.22;\n}\n@media (hover: none) {\n  .hint-mk {\n    display: none;\n  }\n}\n.overlay {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  translate: -50% -50%;\n  width: min(340px, 92%);\n  z-index: 2;\n  display: grid;\n  justify-items: center;\n  gap: 8px;\n  text-align: center;\n  padding: 16px;\n}\n.overlay p {\n  margin: 0;\n}\n.result p {\n  font-weight: 800;\n  font-size: 20px;\n}\n.result.win {\n  border-color: rgba(242, 210, 122, 0.45);\n}\n.big-emoji {\n  font-size: 46px;\n  animation: bounce 2.4s ease-in-out infinite;\n}\n@keyframes bounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-6px);\n  }\n}\n.small-note {\n  font-size: 13px;\n}\n.dock {\n  position: fixed;\n  z-index: 30;\n  bottom: 10px;\n  left: calc((100vw - var(--chat-space)) / 2);\n  translate: -50% 0;\n  height: calc(var(--dock-h) - 6px);\n  display: flex;\n  gap: 4px;\n  padding: 5px;\n  box-sizing: border-box;\n  max-width: calc(100vw - var(--chat-space) - 16px);\n  border-radius: 20px;\n  background: rgba(20, 25, 54, 0.9);\n  border: 1px solid var(--line);\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n  box-shadow: 0 12px 30px rgba(4, 8, 30, 0.5);\n}\n.dk {\n  position: relative;\n  font: inherit;\n  color: var(--ink);\n  cursor: pointer;\n  border: 0;\n  border-radius: 14px;\n  background: transparent;\n  display: grid;\n  justify-items: center;\n  align-content: center;\n  gap: 1px;\n  min-width: 56px;\n  padding: 2px 8px;\n  transition: background 0.4s var(--ease), transform 0.35s var(--ease);\n  -webkit-tap-highlight-color: transparent;\n}\n.dk .ic {\n  font-size: 20px;\n  line-height: 1;\n}\n.dk .lb {\n  font-size: 11px;\n  font-weight: 800;\n  color: var(--muted);\n}\n.dk:hover {\n  background: rgba(139, 124, 246, 0.14);\n  transform: translateY(-2px);\n}\n.dk.on {\n  background: rgba(139, 124, 246, 0.28);\n  box-shadow: inset 0 0 0 1px rgba(139, 124, 246, 0.6);\n}\n.dk.on .lb {\n  color: var(--ink);\n}\n.dk.live .ic {\n  animation: bob 1.8s ease-in-out infinite;\n}\n.dk:focus-visible {\n  outline: 2px solid var(--gold);\n  outline-offset: 1px;\n}\n.badge {\n  position: absolute;\n  top: 0;\n  right: 4px;\n  display: inline-grid;\n  place-items: center;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 9px;\n  background: var(--accent-2);\n  color: #f4eefc;\n  font-size: 11px;\n  font-weight: 800;\n  animation: pop 0.6s var(--ease) both;\n}\n.scrim {\n  position: fixed;\n  inset: 0;\n  z-index: 31;\n  background: rgba(6, 10, 30, 0.28);\n}\n.xo-pop {\n  position: fixed;\n  z-index: 32;\n  bottom: calc(var(--dock-h) + 10px);\n  left: calc((100vw - var(--chat-space)) / 2);\n  translate: -50% 0;\n  width: min(380px, calc(100vw - var(--chat-space) - 20px));\n  max-height: calc(100dvh - var(--dock-h) - 30px);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  box-sizing: border-box;\n  display: grid;\n  gap: 12px;\n  padding: 14px;\n  border-radius: 20px;\n  background: rgba(24, 30, 66, 0.97);\n  border: 1px solid var(--line);\n  box-shadow: 0 18px 44px rgba(4, 8, 30, 0.6);\n  animation: rise 0.4s var(--ease) both;\n  scrollbar-width: thin;\n}\n.xo-pop > p {\n  margin: 0;\n}\n.xo-pop > *,\n.kv > *,\n.copyrow > code {\n  min-width: 0;\n}\n@keyframes rise {\n  from {\n    opacity: 0;\n    transform: translateY(12px) scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.pop-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.pop-head b {\n  font-size: 16px;\n}\n.x {\n  font: inherit;\n  width: 30px;\n  height: 30px;\n  border-radius: 10px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  color: var(--muted);\n  cursor: pointer;\n  flex: none;\n}\n.x:hover {\n  color: var(--ink);\n}\n.kv {\n  display: grid;\n  gap: 5px;\n}\n.kv > span {\n  font-weight: 700;\n  font-size: 13px;\n  color: var(--muted);\n}\n.more-info summary {\n  cursor: pointer;\n  color: var(--muted);\n  font-weight: 700;\n  font-size: 13px;\n}\n.more-info[open] {\n  display: grid;\n  gap: 8px;\n}\n.more-info[open] summary {\n  margin-bottom: 2px;\n}\n.row2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.mode {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.mode button,\n.seg2 button {\n  font: inherit;\n  color: var(--ink);\n  cursor: pointer;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  transition:\n    border-color 0.4s,\n    background 0.4s,\n    transform 0.4s var(--ease);\n}\n.mode button {\n  display: grid;\n  grid-template-columns: auto 1fr;\n  column-gap: 8px;\n  align-items: center;\n  text-align: left;\n  padding: 9px 12px;\n}\n.mode .ico {\n  grid-row: span 2;\n  font-size: 22px;\n}\n.mode b {\n  font-size: 14px;\n}\n.mode small {\n  color: var(--muted);\n  font-size: 11.5px;\n}\n.mode button:hover,\n.seg2 button:hover {\n  transform: translateY(-1px);\n  border-color: rgba(139, 124, 246, 0.5);\n}\n.mode button.on,\n.seg2 button.on {\n  border-color: var(--accent);\n  background: #2a2f63;\n  box-shadow: inset 0 0 0 1px var(--accent);\n}\n.seg2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n}\n.seg2 button {\n  padding: 8px;\n  font-weight: 800;\n  font-size: 14px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.drop {\n  display: grid;\n  gap: 8px;\n}\n.drop-btn {\n  font: inherit;\n  font-weight: 800;\n  font-size: 15px;\n  color: var(--ink);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  text-align: left;\n  padding: 10px 14px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n}\n.drop-btn small {\n  color: var(--muted);\n  font-weight: 600;\n  font-size: 12px;\n  flex: 1;\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.drop-btn .chev {\n  transition: transform 0.4s var(--ease);\n  color: var(--muted);\n}\n.drop-btn.open .chev {\n  transform: rotate(180deg);\n}\n.drop-btn.open {\n  border-color: var(--accent);\n}\n.drop-body {\n  display: grid;\n  gap: 12px;\n}\n.lobby {\n  padding: 14px 16px;\n}\n.lobby .chip {\n  padding: 7px 10px;\n}\n.lobby .mode button {\n  padding: 7px 10px;\n}\n.lobby input[type=text] {\n  padding: 10px 12px;\n}\n.lobby .sw {\n  padding: 7px 10px;\n}\n.drop-body .custom {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  padding: 10px;\n}\n.drop-body .stepper {\n  grid-template-columns: 30px minmax(0, 1fr) 30px;\n  gap: 4px;\n}\n.drop-body .stepper span {\n  grid-column: 1 / -1;\n  text-align: center;\n  font-size: 12px;\n  color: var(--muted);\n}\n.drop-body .stepper button {\n  height: 32px;\n  font-size: 17px;\n  border-radius: 10px;\n}\n.drop-body .stepper output {\n  font-size: 17px;\n}\n.drop-body .chips.small {\n  grid-template-columns: repeat(auto-fit, minmax(74px, 1fr));\n  gap: 6px;\n}\n.drop-body .chip.mini {\n  padding: 7px 4px;\n  font-size: 12px;\n}\n.sw2 {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\n  gap: 8px;\n}\n.sw {\n  font: inherit;\n  color: var(--ink);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  text-align: left;\n  width: 100%;\n  padding: 9px 12px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n}\n.sw > span:last-child {\n  display: grid;\n  gap: 1px;\n  font-weight: 800;\n  font-size: 14px;\n}\n.sw small {\n  color: var(--muted);\n  font-weight: 600;\n  font-size: 12px;\n}\n.sw .knob {\n  width: 34px;\n  height: 18px;\n  flex: none;\n  border-radius: 9px;\n  background: #3a4170;\n  position: relative;\n  transition: background 0.5s var(--ease);\n}\n.sw .knob::after {\n  content: "";\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: var(--muted);\n  transition: transform 0.5s var(--ease), background 0.5s;\n}\n.sw.on .knob {\n  background: var(--accent);\n}\n.sw.on .knob::after {\n  transform: translateX(16px);\n  background: var(--ink);\n}\n.swatches {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.shape-btn {\n  width: 48px;\n  height: 48px;\n  padding: 8px;\n  border-radius: 14px;\n  border: 1px solid var(--line);\n  background: var(--panel-solid);\n  cursor: pointer;\n  transition: transform 0.4s var(--ease), border-color 0.4s;\n}\n.shape-btn:hover {\n  transform: translateY(-2px);\n}\n.shape-btn.on {\n  border-color: var(--gold);\n  box-shadow: inset 0 0 0 1px var(--gold);\n}\n.color-btn {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 2px solid rgba(10, 14, 40, 0.5);\n  cursor: pointer;\n  transition: transform 0.4s var(--ease), box-shadow 0.4s;\n}\n.color-btn:hover {\n  transform: scale(1.1);\n}\n.color-btn.on {\n  box-shadow: 0 0 0 3px var(--panel-solid), 0 0 0 5px var(--gold);\n}\n.mlist {\n  margin: 0 0 8px;\n  padding: 0;\n  list-style: none;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  counter-reset: m;\n}\n.mlist li {\n  counter-increment: m;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 9px;\n  border-radius: 10px;\n  background: var(--panel-2);\n  font-weight: 700;\n  font-size: 13px;\n}\n.mlist li::before {\n  content: counter(m) ".";\n  color: var(--muted);\n  font-size: 11px;\n}\n.mlist .mk {\n  width: 14px;\n  height: 14px;\n  display: inline-block;\n}\n.rounds {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  display: grid;\n  gap: 6px;\n}\n.rounds li {\n  display: grid;\n  grid-template-columns: 44px 1fr auto;\n  gap: 8px;\n  padding: 8px 10px;\n  border-radius: 12px;\n  background: var(--panel-2);\n  font-size: 14px;\n}\n.rounds small {\n  color: var(--muted);\n}\n.waiting-dots {\n  display: flex;\n  justify-content: center;\n  gap: 6px;\n  padding: 4px;\n}\n.waiting-dots i {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: var(--accent);\n  animation: dots 1.8s infinite ease-in-out;\n}\n.waiting-dots i:nth-child(2) {\n  animation-delay: 0.25s;\n  background: var(--accent-2);\n}\n.waiting-dots i:nth-child(3) {\n  animation-delay: 0.5s;\n  background: var(--gold);\n}\n@keyframes dots {\n  0%, 80%, 100% {\n    transform: scale(0.6);\n    opacity: 0.5;\n  }\n  40% {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.confetti {\n  position: fixed;\n  top: -14px;\n  width: 9px;\n  height: 14px;\n  border-radius: 3px;\n  z-index: 5;\n  pointer-events: none;\n  animation-name: fall;\n  animation-timing-function: cubic-bezier(0.3, 0.6, 0.6, 1);\n  animation-fill-mode: forwards;\n}\n@keyframes fall {\n  to {\n    transform: translateY(110vh) rotate(540deg);\n    opacity: 0.7;\n  }\n}\n.pop-in {\n  animation: pop 0.7s var(--ease) both;\n}\n@keyframes pop {\n  from {\n    opacity: 0;\n    transform: scale(0.96) translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n.shake-it {\n  animation: shake 0.5s;\n}\n@keyframes shake {\n  20%, 60% {\n    transform: translateX(-5px);\n  }\n  40%, 80% {\n    transform: translateX(5px);\n  }\n}\n.toast {\n  position: fixed;\n  left: calc((100vw - var(--chat-space)) / 2);\n  bottom: calc(var(--dock-h) + 16px);\n  transform: translateX(-50%);\n  background: #2a2f5c;\n  color: var(--ink);\n  font-weight: 700;\n  border: 1px solid var(--line);\n  padding: 10px 16px;\n  border-radius: 14px;\n  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);\n  z-index: 40;\n  max-width: 90vw;\n  text-align: center;\n  pointer-events: none;\n}\n@media (max-width: 560px) {\n  .xo-root {\n    padding: 10px 8px;\n    gap: 10px;\n  }\n  .xo-root.in-game {\n    padding: 6px 6px calc(var(--dock-h) + 14px);\n    gap: 6px;\n  }\n  .card {\n    padding: 14px;\n    border-radius: 18px;\n  }\n  .topbar {\n    padding: 4px;\n    gap: 4px;\n    border-radius: 14px;\n  }\n  .pl {\n    padding: 4px 6px;\n    gap: 5px;\n  }\n  .pts {\n    font-size: 22px;\n  }\n  .mid small.rule {\n    display: none;\n  }\n  .status {\n    font-size: 15px;\n    padding: 7px 14px;\n  }\n  .status-row {\n    min-height: 38px;\n  }\n  .dk {\n    min-width: 0;\n    flex: 1;\n    padding: 2px 4px;\n  }\n  .dock {\n    left: 8px;\n    right: 8px;\n    translate: none;\n    max-width: none;\n    justify-content: space-between;\n  }\n}\n@media (max-width: 900px) {\n  .xo-root.radio-on,\n  .xo-root.in-game.radio-on {\n    padding-bottom: calc(var(--dock-h) + 236px);\n  }\n}\n@media (max-width: 360px) {\n  .dk .lb {\n    display: none;\n  }\n  .dk .ic {\n    font-size: 22px;\n  }\n  .nm {\n    font-size: 13px;\n  }\n  .pl .mk {\n    width: 18px;\n    height: 18px;\n  }\n}\n@media (max-height: 560px) {\n  :host {\n    --dock-h: 52px;\n  }\n  .dk .lb {\n    display: none;\n  }\n  .xo-root.in-game {\n    gap: 4px;\n    padding-top: 4px;\n  }\n  .status-row {\n    min-height: 34px;\n  }\n  .status {\n    font-size: 14px;\n    padding: 5px 12px;\n  }\n  .status.mine {\n    transform: none;\n  }\n  .pts {\n    font-size: 20px;\n  }\n  .brand {\n    display: none;\n  }\n}\n@media (max-height: 340px) {\n  .status-row,\n  .mid small {\n    display: none;\n  }\n  .xo-root.in-game {\n    grid-template-rows: auto minmax(0, 1fr);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition: none !important;\n  }\n  .piece.anim .stroke {\n    stroke-dashoffset: 0;\n  }\n  .piece.anim .shine {\n    opacity: 0.6;\n  }\n  .sky .spin,\n  .sky .strokes path,\n  .sky .stars g {\n    animation: none !important;\n  }\n  .confetti {\n    display: none;\n  }\n}\n'] }]
  }], () => [], { musicCmp: [{ type: ViewChild, args: [forwardRef(() => XoMusicComponent), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(XoGamePage, { className: "XoGamePage", filePath: "src/app/game/xo-game.page.ts", lineNumber: 87 });
})();
export {
  COLORS,
  SHAPES,
  THEMES,
  XoGamePage
};
