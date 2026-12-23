/**
 * Invite: a keepsake folio holding four letterpress event invitation cards.
 * At rest the cards fan gently with card 03 lifted and highlighted; the pointer
 * raises the chosen card upright while its neighbours part in a staggered ease-out.
 */
const {
  Cam, circ, clamp, facing, fillet, fit, hull, open, poly, proj, rad, ringAt, rrect, run, seg,
  tdone, tset, tval, tween, disposer, mk, place, pointer, reflect, register,
} = HL;

const N = 4, W = 92, H = 64, G = 20, TK = 2;
const REST_A = [-19, -11, -3, 6], REST_CARD = 2, REST_Z = 6;
const BACK = -26, FWD = 21, LIFT = 20;
const X0 = -8, X1 = W + 8, Y0 = -16, Y1 = (N - 1) * G + 16, WH = 22, WR = 8, WT = 2.8;
const TABS = [8, 28, 48, 68], TW = 18, TH = 7;
const LR = (pts) => (pts[0][0] <= pts[pts.length - 1][0] ? pts : pts.slice().reverse());

function folioPaths(P, front, outer, inner) {
  const far = [
    [poly(hull(ringAt(P, outer, 0).concat(ringAt(P, outer, WH)))), "sil"],
    [poly(ringAt(P, inner, WH)), "nf"],
    [open(ringAt(P, run(inner, (q) => !front(q)), 2.5)), "nf lo"],
  ];
  const iF = LR(ringAt(P, run(inner, front), WH));
  const oT = LR(ringAt(P, run(outer, front), WH)), oB = LR(ringAt(P, run(outer, front), 0));
  const hx = (X0 + X1) / 2, onF = (r) => r.map((q) => P(q.u, Y1, q.v));
  const sO = circ(6.2, 16).map((q) => ({ u: hx + q.u, v: 11 + q.v }));
  const sI = circ(4.4, 14).map((q) => ({ u: hx + q.u, v: 11 + q.v }));
  const near = [
    [poly([...iF, oT[oT.length - 1], ...oB.slice().reverse(), oT[0]]), "fo"],
    [open(oT), "nf lo"], [open(iF), "nf"], [open([oT[0], ...oB, oT[oT.length - 1]]), "nf sil"],
    [poly(onF(sO)), "nf"], [poly(onF(sI)), "nf lo"],
    [seg(P(hx - 2.2, Y1, 10.6), P(hx + 2.2, Y1, 10.6)), "nf lo"],
  ];
  return { far, near };
}

function makeCard(i) {
  const t0 = TABS[i];
  const shape = fillet(
    [[0, 0], [W, 0], [W, H], [t0 + TW, H], [t0 + TW, H + TH], [t0, H + TH], [t0, H], [0, H]],
    [2, 2, 4, 2, 2.8, 2.8, 2, 4],
  );
  return { t0, shape };
}

function cardPose(P, i, t0, shape, deg, lift) {
  const yb = i * G, s = Math.sin(rad(deg)), c = Math.cos(rad(deg));
  const w = (u, v) => P(u, yb + v * s, v * c + lift);
  const wb = (u, v) => P(u, yb + v * s - TK * c, v * c + TK * s + lift);
  return {
    back: poly(shape.map((p) => wb(p[0], p[1]))),
    face: poly(shape.map((p) => w(p[0], p[1]))),
    flap: open([w(4, H - 5), w(W / 2, H * 0.48), w(W - 4, H - 5)]),
    rules: [H * 0.3, H * 0.21].map((v) => seg(w(12, v), w(W - 12, v))).join(""),
    seal: poly(circ(4.2, 12).map((q) => w(W / 2 + q.u, H * 0.48 + q.v))),
    sealDot: w(W / 2, H * 0.48),
    dots: [0, 1, 2, 3].map((k) => w(t0 + TW / 2 + (k - 1.5) * 3.1, H + TH / 2)),
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value, act = -1;
  const C = Cam(45, 0.5, 1.56);
  fit(C, [
    [X0, Y0, -6], [X1, Y1, 0], [X1, Y0, 0], [X0, Y1, 0],
    [X0, Y0, H + TH + LIFT + 4], [X1, Y1, H + TH], [X1, Y0, H + TH + LIFT + 4],
  ], 200, 174);
  const P = proj(C), front = facing(C);
  const outer = rrect(X0, Y0, X1, Y1, WR, 8), inner = rrect(X0 + WT, Y0 + WT, X1 - WT, Y1 - WT, WR - WT, 8);
  const folio = folioPaths(P, front, outer, inner);

  const g = mk("g", {}, svg);
  reflect(svg, g, P, front, outer, 0, 14);
  folio.far.forEach(([d, cls]) => mk("path", { d, class: cls }, g));

  const cards = Array.from({ length: N }, (_, i) => {
    const { t0, shape } = makeCard(i), grp = mk("g", {}, g);
    return {
      t0, shape,
      back: mk("path", { class: "lo" }, grp), face: mk("path", { class: "sil" }, grp),
      flap: mk("path", { class: "nf lo" }, grp), rules: mk("path", { class: "nf lo" }, grp),
      seal: mk("path", { class: "nf" }, grp), sealDot: mk("circle", { r: 1.4, class: "dot off" }, grp),
      dots: [0, 1, 2, 3].map((k) => mk("circle", { r: 1, class: "dot " + (k === i ? "m" : "off") }, grp)),
      a: tween(REST_A[i]), z: tween(i === REST_CARD ? REST_Z : 0), lastA: NaN, lastZ: NaN,
    };
  });
  folio.near.forEach(([d, cls]) => mk("path", { d, class: cls }, g));

  const centres = cards.map((_, i) => {
    const th = REST_A[i], z = i === REST_CARD ? REST_Z : 0;
    return P(W / 2, i * G + H * Math.sin(rad(th)), H * Math.cos(rad(th)) + z);
  });
  const px0 = P(0, 0, 0), px1 = P(1, 0, 0), ex = [px1[0] - px0[0], px1[1] - px0[1]];
  const c0 = centres[0], span = [centres[N - 1][0] - c0[0], centres[N - 1][1] - c0[1]];
  const det = span[0] * ex[1] - span[1] * ex[0];

  function hit([x, y]) {
    const qx = x - c0[0], qy = y - c0[1];
    const s = ((qx * ex[1] - qy * ex[0]) / det) * (N - 1);
    const r = (span[0] * qy - span[1] * qx) / det;
    if (Math.abs(r) > W / 2 + 12 || s < -0.55 || s > N - 0.35) return -1;
    let best = -1, bd = 1e9;
    centres.forEach((pt, i) => {
      const d2 = (x - pt[0]) ** 2 + (y - pt[1]) ** 2;
      if (d2 < bd) { bd = d2; best = i; }
    });
    return bd < 72 * 72 ? best : clamp(Math.round(s), 0, N - 1);
  }

  function applyHighlight(a) {
    const hi = a >= 0 ? a : REST_CARD;
    cards.forEach((cd, i) => {
      const on = i === hi;
      cd.face.classList.toggle("hi", on);
      cd.seal.classList.toggle("hi", on);
      cd.sealDot.classList.toggle("off", !on);
      cd.dots.forEach((el, k) => { el.classList.toggle("m", k === i && !on); el.classList.toggle("off", k !== i); });
    });
  }

  function drawCard(i, th, lift) {
    const cd = cards[i];
    if (cd.lastA === th && cd.lastZ === lift) return;
    cd.lastA = th; cd.lastZ = lift;
    const q = cardPose(P, i, cd.t0, cd.shape, th, lift);
    cd.back.setAttribute("d", q.back); cd.face.setAttribute("d", q.face);
    cd.flap.setAttribute("d", q.flap); cd.rules.setAttribute("d", q.rules);
    cd.seal.setAttribute("d", q.seal); place(cd.sealDot, q.sealDot);
    cd.dots.forEach((el, k) => place(el, q.dots[k]));
  }

  applyHighlight(-1);
  cards.forEach((_, i) => drawCard(i, REST_A[i], i === REST_CARD ? REST_Z : 0));

  const loop = register(stage, (_dt, now) => {
    let moving = false;
    cards.forEach((cd, i) => {
      drawCard(i, tval(cd.a, now), tval(cd.z, now));
      if (!tdone(cd.a, now) || !tdone(cd.z, now)) moving = true;
    });
    return moving;
  });
  bag.add(loop.unregister);

  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    cards.forEach((cd, i) => {
      const delay = Math.abs(i - from) * stag;
      tset(cd.a, a < 0 ? REST_A[i] : i < a ? BACK : i > a ? FWD : 0, now, delay);
      tset(cd.z, a < 0 ? (i === REST_CARD ? REST_Z : 0) : i === a ? LIFT : 0, now, delay);
    });
    applyHighlight(a);
    read.textContent = a < 0 ? "rest" : "card " + String(a + 1).padStart(2, "0");
    loop.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "invite",
  means: "Four fanned invitation cards in a keepsake folio: the card under the pointer rises upright while its neighbours part.",
  rules: [1, 2, 4, 5, 8],
  range: [0, 45, 95],
  tour: [[212, 92], [176, 128], [148, 152], null],
  mount,
});
