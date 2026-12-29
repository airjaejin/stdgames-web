



(function () {
  'use strict';
  const LADDER = [0, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

  const MAT = {
    1: { ring: [[1, .5, .16], [2.57, .2, .07], [4.95, .1, .035]], hit: [1500, 1.1, .016, .5, .001], oct: .5 },
    2: { ring: [[1, .4, .13], [2, .16, .08], [3.01, .07, .05]], hit: [4200, .9, .03, .34, .002], oct: 1 },
    3: { ring: [[1, .34, .2], [3, .1, .1], [5.02, .04, .05]], hit: [3400, .7, .05, .26, .012], oct: 1 },
    4: { ring: [[1, .42, .2], [2.003, .06, .12]], hit: [2100, .6, .07, .2, .02], oct: 1, bend: .72 },
    5: { ring: [[1, .3, .55], [2.76, .12, .3], [5.4, .05, .16]], hit: [6500, 1.4, .008, .1, .001], oct: 1 },
    6: { ring: [[1, .5, .2], [3.93, .18, .06], [9.2, .05, .02]], hit: [2600, 1.6, .01, .34, .001], oct: 1 },
  };
  let noise = null, from = null;
  function hiss(ctx, out, t, h, k) {
    if (from !== ctx) { noise = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; from = ctx; }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), [hz, q, len, vol, up] = h;
    s.buffer = noise; f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = q;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol * k, t + up); g.gain.exponentialRampToValueAtTime(.0001, t + up + len);
    s.connect(f).connect(g).connect(out); s.start(t, Math.random() * .1); s.stop(t + up + len + .02);
  }
  function tone(ctx, out, t, hz, vol, len, bend) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    if (bend) { o.frequency.setValueAtTime(hz * bend, t); o.frequency.exponentialRampToValueAtTime(hz, t + .045); } else o.frequency.value = hz;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .003); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(out); o.start(t); o.stop(t + len + .02);
  }
  function note(ctx, out, t, hz, k, coat, long) {
    const m = MAT[coat]; hiss(ctx, out, t, m.hit, k * .7);
    for (const [r, v, d] of m.ring) if (hz * m.oct * r < 9000) tone(ctx, out, t, hz * m.oct * r, v * k * .5, d * (long || 1), m.bend);
  }

  const TAP = {
    1(c, o, t) { hiss(c, o, t, [1700, 1.3, .014, .42, .001], 1); tone(c, o, t, 310, .16, .05); },
    2(c, o, t) { for (const [d, f, v] of [[0, 3600, .3], [.016, 5200, .22], [.034, 4300, .16]]) hiss(c, o, t + d, [f, 1.6, .012, v, .001], 1); tone(c, o, t, 260, .06, .03); },
    3(c, o, t) { hiss(c, o, t, [3900, .8, .055, .24, .014], 1); },
    4(c, o, t) { hiss(c, o, t, [1900, .7, .06, .2, .02], 1); hiss(c, o, t + .02, [3300, .9, .04, .1, .01], 1); },
    5(c, o, t) { tone(c, o, t, 1760, .07, .14); tone(c, o, t, 4850, .025, .07); },
    6(c, o, t) { hiss(c, o, t, [2400, 2.2, .008, .3, .001], 1); tone(c, o, t, 940, .16, .045); },
  };

  const END = {
    1(c, o, t) { for (const d of [.5, .58, .64, .69]) hiss(c, o, t + d, [1500, 1.2, .016, .3, .001], 1); },
    2(c, o, t) { for (let i = 0; i < 9; i++) hiss(c, o, t + .46 + i * .038, [6400 - i * 330, 2.4, .012, .2 - i * .014, .001], 1); },
    3(c, o, t) { hiss(c, o, t + .5, [3300, .8, .17, .2, .05], 1); hiss(c, o, t + .74, [4100, .8, .1, .17, .03], 1); },
    4(c, o, t) { for (const [d, f] of [[.52, 880], [.68, 1174], [.8, 988]]) tone(c, o, t + d, f, .13, .12, .5); },
    5(c, o, t) { [2093, 2637, 3136, 3951].forEach((f, i) => tone(c, o, t + .48 + i * .07, f, .035, .5)); },
    6(c, o, t) { [1046.5, 1174.7, 1318.5, 1568, 2093].forEach((f, i) => note(c, o, t + .5 + i * .045, f, .55, 6)); },
  };
  const TUNE = { ok: [[659.25, 0], [987.77, .075]], pop: [[523.25, 0], [783.99, .045]], back: [[587.33, 0], [440, .06]], bad: [[293.66, 0], [246.94, .11]], win: [[523.25, 0], [659.25, .11], [783.99, .22], [1046.5, .33]] };
  function play(ctx, name, coat) {
    if (!MAT[coat]) coat = 6;
    const out = ctx.createGain(), t = ctx.currentTime + .005, step = /^c([1-8])$/.exec(name); out.gain.value = .8; out.connect(ctx.destination); setTimeout(() => out.disconnect(), 2600);
    if (name === 'tap') TAP[coat](ctx, out, t);
    else if (step) note(ctx, out, t, LADDER[+step[1]], .8, coat);
    else if (name === 'stamp') { tone(ctx, out, t, 120, .5, .13, 1.7); hiss(ctx, out, t, [700, .8, .05, .4, .001], 1); note(ctx, out, t + .1, 1568, .3, coat); }
    else if (name === 'beat') { tone(ctx, out, t, 105, .5, .1, 1.5); hiss(ctx, out, t, [260, .8, .05, .3, .002], 1); tone(ctx, out, t + .15, 92, .36, .1, 1.4); }
    else if (name === 'best') { for (const [f, d] of TUNE.win) note(ctx, out, t + d, f, .9, coat); END[coat](ctx, out, t); note(ctx, out, t + .95, 1046.5, .7, coat, 1.6); note(ctx, out, t + .95, 1318.5, .5, coat, 1.6); }
    else if (TUNE[name]) { const low = name === 'bad'; for (const [f, d] of TUNE[name]) note(ctx, out, t + d, f, low ? .6 : .9, coat, name === 'win' && d > .3 ? 1.8 : 1); if (name === 'win') END[coat](ctx, out, t); }
    else return false;
    return true;
  }
  window.STDG_SOUND = { play };
})();
