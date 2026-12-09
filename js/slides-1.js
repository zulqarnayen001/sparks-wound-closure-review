/* Module 3, Wound Closure Management: screens 3.1 to 3.21 (closing time, how wounds heal, sutures and needles).
   Screens follow the storyboard (Storyboard/build_m3_storyboard.py); ids (sb) and clip keys are the storyboard's. */
(function () {
  'use strict';
  const E = window.E, { h, ICON, at, pnl, photoPnl, head, dh, fine, krow, ckrow, svg, add, G } = E;
  const CREDIT = 'Illustration: current S.P.A.R.K.S. Wound Closure Management module.';
  /* run extra build steps after a kit builder (the screen just added). The builder's narration timeline is held back
     until the extra steps have added their own cues: fn(ctx, cue, move) with cue(sentence, ...items) and
     move(element, sentence, delay), which takes an element out of the builder's own cues and cues it again
     (an element must sit in one cue only). */
  const extend = (fn) => {
    const s = E.S[E.S.length - 1], b0 = s.build;
    s.build = (ctx) => {
      const tl = ctx.timeline; let held = null;
      ctx.timeline = (k, c, e) => { if (held) return tl(k, c, e); held = [k, Object.assign({}, c), e]; return null; };
      try { b0(ctx); } finally { ctx.timeline = tl; }
      const more = {}, cue = (k, ...items) => { (more[k] = more[k] || []).push(...items); };
      const move = (el, k, d) => {
        if (held) Object.keys(held[1]).forEach(key => { held[1][key] = [].concat(held[1][key]).filter(it => (Array.isArray(it) ? it[0] : it) !== el); });
        cue(k, d ? [el, d] : el);
      };
      fn(ctx, cue, move);
      if (held) { Object.entries(more).forEach(([k, v]) => { held[1][k] = [].concat(held[1][k] || [], v); }); tl(held[0], held[1], held[2]); }
    };
  };
  const on = (el, cls) => () => el.classList.add(cls || 'on');
  /* option cards drawn as small generic packet labels */
  const packets = () => extend((ctx) => { const f = ctx.stage.querySelector('.dflow'); if (f) f.classList.add('m3pkts'); });
  /* a hotspot marker arrives when the narration names its part (the builder shows any that are left at the last sentence) */
  const dotOn = (ctx, i) => () => { const d = ctx.stage.querySelectorAll('.hdot')[i]; if (d) { d.classList.remove('wait'); d.classList.add('reveal'); } };
  E.m3 = { CREDIT, extend, on, packets, dotOn };

  /* ====================== A. Closing time ====================== */

  /* 3.1 welcome */
  add({
    id: 'welcome', sb: '3.1', grp: G.intro, menu: 'Welcome', title: 'Wound Closure Management', vo: [['Narration', 'welcome']],
    build(ctx) {
      const st = ctx.stage;
      const p1 = pnl('red', 0, 0, 620, 340, 'l',
        at(h('p', { class: 'eyebrow white abs' }, 'S.P.A.R.K.S. · Module 3'), 56, 52, 520),
        at(h('div', { class: 't-word abs', 'aria-hidden': 'true', style: { fontSize: '86px' } }, 'Wound', h('br'), 'closure'), 52, 118));
      const p2 = photoPnl('scrub-table', '30% 50%', 620, 0, 660, 460, 'r', 'A scrub nurse at an instrument table, with the surgical team in the background');
      const p3 = pnl('red', 500, 460, 780, 170, 'b',
        at(h('div', { class: 'abs', 'aria-hidden': 'true', style: { font: '400 68px/1 "Johnson Display", Georgia, serif', letterSpacing: '-.01em', whiteSpace: 'nowrap' } }, 'management'), 52, 50));
      const h1 = h('h1', { class: 'pl-sr' }, 'Wound Closure Management');
      const lead = at(h('p', { class: 'lead abs' }, 'Which suture and which needle, for each layer of the wound.'), 56, 380, 410);
      const go = h('button', { class: 'btn', type: 'button', html: `Begin ${ICON.arrow}` });
      go.addEventListener('click', () => ctx.go(1));
      const goWrap = at(h('div', { class: 'abs' }, go), 56, 524);
      const logo = at(h('img', { class: 'abs', src: 'assets/img/jnj-medtech-red.png', alt: 'Johnson & Johnson MedTech', style: { height: '38px' } }), 56, 612);
      const fp = at(h('p', { class: 'fine abs' }, h('span', { class: 'disclaim' }, 'Review build of the storyboard. Content to be confirmed by J&J Medical Affairs.')), 540, 636, 690);
      st.append(h1, p1, p2, p3, lead, goWrap, logo, fp);
      ctx.timeline('welcome', { pre: [[p1, 0.05], [p2, 0.3], [p3, 0.6], [logo, 0.9], [fp, 1.0]], 1: [lead], 3: [goWrap] });
    }
  });

  /* 3.2 opening prediction */
  E.predict({
    id: 'opening', sb: '3.2', grp: G.intro, menu: 'Which layer needs support longest?', title: 'Which layer needs support for the longest time?',
    vo: 'opening', voReveal: 'opening-reveal', eyebrow: 'Closing time', lines: [['Mary, 58']], size: 64,
    q: 'Which layer needs support from its suture for the longest time?',
    opts: ['Skin', 'Subcutaneous tissue', 'Fascia', 'Peritoneum'], ans: 2,
    big: { to: 28, suf: ' days', label: 'Fascia needs 14 to 28 days, the longest of the four layers.' },
    reveal: 'Skin can support itself in 5 to 10 days.', source: 'Critical wound healing periods, as in the current module.'
  });
  extend((ctx) => {
    const red = ctx.stage.querySelector('.pnl.red');
    red.append(at(h('p', { class: 'lead abs', style: { color: '#fff' } }, 'Open bowel surgery through a midline incision.'), 56, 200, 380));
  });
  extend((ctx, cue, move) => { move(ctx.stage.querySelector('.qopts'), 2, 3.4); });

  /* 3.3 Halsted's principles */
  const HALSTED = ['Gentle handling of tissues minimizes tissue trauma.', 'Careful hemostasis helps improve visualization and reduce infection.', 'Judicious dissection preserves the blood supply to the organs and tissues.', 'Strict aseptic technique helps prevent infection.', 'Minimizing wound edge tension keeps an adequate blood supply to healing tissues.', 'Accurate tissue apposition promotes healing.', 'Eliminate dead space to prevent seroma formation and infection.'];
  add({
    id: 'halsted', sb: '3.3', grp: G.intro, menu: 'Halsted’s principles', title: 'Halsted’s principles of tissue management', vo: [['Narration', 'halsted']],
    build(ctx) {
      const st = ctx.stage;
      const hd = head('Tissue management', 'red', [['Halsted’s'], ['principles', 'in1 r']], 58, 56, 38, 640);
      const rows = HALSTED.map((t, i) => h('li', { class: 'hrow' }, h('span', { class: 'kn', 'aria-hidden': 'true' }, String(i + 1)), h('span', null, t, i === 4 || i === 5 ? h('span', { class: 'm3tag' }, 'This module') : null)));
      const list = at(h('ol', { class: 'abs hlist' }, rows), 56, 196, 720);
      const pic = pnl('photo', 830, 0, 450, 720, 'r', h('div', { class: 'photo', role: 'img', 'aria-label': 'Portrait of William S. Halsted, M.D.', style: { backgroundImage: E.IMG('halsted'), backgroundPosition: '50% 30%' } }));
      st.append(hd, list, pic);
      ctx.timeline('halsted', { pre: [[pic, 0.1]], 0: [hd, [list, 1.2]], 2: [on(rows[4], 'hl')], 3: [on(rows[5], 'hl')] });
    }
  });

  /* 3.4 objectives */
  E.objectives({
    sb: '3.4', grp: G.intro, vo: 'objectives', at: [0, 0, 1, 1],
    items: ['Explain why the critical wound healing period decides how each tissue layer is closed.', 'Read a suture packet and a closure request, and pick the right suture and needle.', 'Match the closure method to the layer, including knotless devices and topical skin adhesive, and handle them correctly.', 'Act at closing time to protect the patient and the team: count, check, pass safely, record and speak up.']
  });

  /* ====================== B. How wounds heal ====================== */

  /* 3.5 the critical wound healing period: four phases */
  const PH = (n, alt) => ({ src: `phase-${n}.png`, alt, credit: CREDIT });
  E.stepper({
    id: 'healing-phases', sb: '3.5', grp: G.heal, menu: 'The critical wound healing period', vo: 'healing-phases',
    eyebrow: 'How a wound heals (tissues below the epidermis)', lines: [['The critical wound healing period']], size: 44,
    trackLabel: 'Phases of wound healing',
    stops: [
      { label: 'First hours', title: 'Bleeding and coagulation', body: ['Vasoconstriction.', 'Release of cytokines.'], img: PH(1, 'Skin in cross-section: the wound fills with a clot') },
      { label: 'First days', title: 'Inflammation', body: ['White blood cells arrive.', 'Debris is removed by inflammatory cells.'], img: PH(2, 'Skin in cross-section: white blood cells move into the wound') },
      { label: 'Days to weeks', title: 'Proliferation', body: ['New blood vessels form.', 'Fibroblasts arrive and build the matrix.'], img: PH(3, 'Skin in cross-section: new tissue and blood vessels fill the wound') },
      { label: 'Weeks to years', title: 'Maturation and remodeling', body: ['Collagen is cross-linked and reorganized.'], img: PH(4, 'Skin in cross-section: the wound is closed and remodeling') }
    ]
  });
  extend((ctx, cue) => {
    const d = at(h('p', { class: 'abs m3def' }, h('b', null, 'Critical wound healing period: '), 'the time a wound needs to heal to the point that it is self-supportive.'), 56, 128, 1168);
    const more = h('span', { style: { opacity: '0', transition: 'opacity .5s' } }, ' If healing is interrupted, the wound can open again: dehiscence.');
    const r1 = h('div', { class: 'trow' }, h('b', null, '1 month'), h('span', null, 'The critical period, from the end of the operation.', more));
    const r2 = h('div', { class: 'trow' }, h('b', null, '2 days'), h('span', null, 'New epithelium covers the surface.'));
    const r3 = h('div', { class: 'trow' }, h('b', null, '5 days'), h('span', null, 'Collagen production starts.'));
    const times = at(h('div', { class: 'abs m3times' }, r1, r2, r3), 56, 452, 550);
    ctx.stage.append(d, times);
    cue(0, [d, 0.6]);
    cue(1, [r1, 4.4]); cue(4, () => { more.style.opacity = '1'; }); cue(6, r2, [r3, 5]);
  });

  /* 3.6 wound strength over time: our own graph */
  add({
    id: 'tensile-strength', sb: '3.6', grp: G.heal, menu: 'Wound strength over time', vo: [['Narration', 'tensile-strength']],
    build(ctx) {
      const st = ctx.stage;
      const hd = head('How wounds heal', 'red', [['Wound strength over time']], 50, 56, 36, 780);
      const X = (w) => (w <= 4 ? 90 + w * 110 : 530 + (w - 4) * 30), Y = (p) => 400 - p * 3.4; // weeks (the scale is broken after 1 month), percent
      const pts = [[2, 4, '3 to 5%'], [3, 15, '15%'], [4, 35, '35%'], [9.6, 80, '80%']];
      const xs = [[0, '0'], [2, '2 weeks'], [3, '3 weeks'], [4, '1 month'], [9.6, 'Several months']];
      const path = 'M' + X(0) + ' ' + Y(0) + ' C ' + X(1.2) + ' ' + Y(0) + ', ' + X(1.6) + ' ' + Y(2) + ', ' + X(2) + ' ' + Y(4) + ' S ' + X(2.6) + ' ' + Y(10) + ', ' + X(3) + ' ' + Y(15) + ' S ' + X(3.6) + ' ' + Y(28) + ', ' + X(4) + ' ' + Y(35) + ' C ' + X(5.4) + ' ' + Y(52) + ', ' + X(7.6) + ' ' + Y(76) + ', ' + X(9.6) + ' ' + Y(80);
      const inner =
        `<rect class="shade" x="${X(0)}" y="${Y(100) - 10}" width="${X(4) - X(0)}" height="${Y(0) - Y(100) + 10}"/>` +
        `<text class="lab sm" x="${X(0) + 10}" y="${Y(100) + 34}">First month: the critical wound healing period</text>` +
        [0, 20, 40, 60, 80, 100].map(p => `<line class="grid" x1="${X(0)}" y1="${Y(p)}" x2="${X(10.2)}" y2="${Y(p)}"/><text class="sm" x="${X(0) - 12}" y="${Y(p) + 6}" text-anchor="end">${p}%</text>`).join('') +
        `<path class="ax" d="M${X(0)} ${Y(105)} V${Y(0)} H${X(10.4)}"/>` +
        `<path class="ax" d="M${X(6.6)} ${Y(0) - 9} l8 18 M${X(6.9)} ${Y(0) - 9} l8 18" style="stroke-width:2"/>` +
        xs.map(([w, t]) => `<line class="ax" x1="${X(w)}" y1="${Y(0)}" x2="${X(w)}" y2="${Y(0) + 8}"/><text class="sm" x="${X(w)}" y="${Y(0) + 30}" text-anchor="${w > 9 ? 'end' : 'middle'}">${t}</text>`).join('') +
        `<line class="full" x1="${X(0)}" y1="${Y(100)}" x2="${X(10.2)}" y2="${Y(100)}"/><text class="lab b" x="${X(10.2)}" y="${Y(100) - 12}" text-anchor="end">Original strength, 100%</text>` +
        `<path class="ln" d="${path}"/>` +
        pts.map(([w, p, t], i) => `<g class="pt p${i}"><circle cx="${X(w)}" cy="${Y(p)}" r="8"/><text class="r" x="${X(w) - 14}" y="${Y(p) - 16}" text-anchor="end" style="font-size:22px">${t}</text></g>`).join('');
      const g = at(h('div', { class: 'abs m3g' }, svg('0 0 760 470', inner, '', 'Line graph: wound strength as a percent of original strength. 3 to 5 percent at 2 weeks, 15 percent at 3 weeks, 35 percent at 1 month, 80 percent after several months.')), 56, 160, 780);
      const right = pnl('gray', 880, 0, 400, 720, 'r',
        at(h('div', { class: 'abs' }, h('p', { class: 'eyebrow red dk' }, 'Final strength'), h('p', { class: 'm3big' }, '80%'), h('p', { class: 'm3cap' }, 'of the original strength, after several months. The wound never returns to full strength.')), 48, 120, 310),
        at(h('p', { class: 'abs keyline strong' }, 'In the first weeks, the suture does the holding.'), 48, 470, 310));
      st.append(hd, g, right);
      const svgEl = () => g.querySelector('svg');
      const pt = (i) => () => svgEl().querySelector('.p' + i).classList.add('on');
      ctx.timeline('tensile-strength', {
        pre: [[right, 0.1]], 0: [hd, [g, 0.3]],
        1: [() => g.classList.add('go'), [pt(0), 0.9], [pt(1), 2.4], [pt(2), 3.8], [pt(3), 5.6]],
        2: [() => svgEl().querySelectorAll('.full, .lab').forEach(x => x.classList.add('on'))],
        3: [() => svgEl().querySelector('.shade').classList.add('on')]
      });
    }
  });

  /* 3.7 healing time by layer: the current module's layer drawing with four markers */
  E.hotspots({
    id: 'layer-times', sb: '3.7', grp: G.heal, menu: 'Healing time by layer', vo: 'layer-times', eyebrow: 'Critical wound healing period', lines: [['Healing time'], ['by layer', 'in1']], size: 50, w: 520,
    art: () => at(h('img', { src: 'assets/img/layers.png', alt: 'Layers of the abdominal wall in cross-section: skin, subcutaneous tissue, fascia and peritoneum' }), 159, 20, 177, 620),
    cardTop: 230, credit: CREDIT,
    dots: [
      { x: 47.5, y: 19.8, title: 'Skin: 5 to 10 days', body: 'Heals fastest.', tag: 'Layer 1' },
      { x: 47.5, y: 35.8, title: 'Subcutaneous tissue: 7 to 14 days', body: 'Mostly fat, with little strength of its own.', tag: 'Layer 2' },
      { x: 47.5, y: 54, title: 'Fascia: 14 to 28 days', body: 'The strongest layer, and the slowest to heal.', tag: 'Layer 3' },
      { x: 47.5, y: 66.3, title: 'Peritoneum: 7 to 14 days', body: 'The thin lining of the abdominal cavity.', tag: 'Layer 4' }
    ]
  });
  extend((ctx, cue) => { cue(2, dotOn(ctx, 0)); cue(3, dotOn(ctx, 1), [dotOn(ctx, 3), 2.2]); cue(4, dotOn(ctx, 2)); });

  /* 3.8 what slows healing */
  E.explore({
    id: 'factors', sb: '3.8', grp: G.heal, menu: 'What slows healing', vo: 'factors', eyebrow: 'Three groups of factors', lines: [['What slows healing']],
    items: [
      { big: '1', word: 'Patient', vo: 'factors-patient', sections: [['Patient factors', ['Age', 'Smoking', 'Nutrition: the wound needs protein, vitamins and zinc', 'Conditions such as diabetes, heart disease and lung disease']]] },
      { big: '2', word: 'Wound', vo: 'factors-wound', sections: [['Wound factors', ['Blood supply', 'Necrotic tissue', 'A foreign body, such as an implant', 'Contamination. Wound classes: clean, clean-contaminated, contaminated, dirty']]] },
      { big: '3', word: 'Operative', vo: 'factors-operative', tag: 'The group the team can change', sections: [['Operative factors', ['Antibiotic prophylaxis', 'Where the incision is made', 'Suture choice and suturing technique', 'Care during surgery, such as keeping the patient warm']]] }
    ]
  });

  extend((ctx, cue, move) => {
    const t = [...ctx.stage.querySelectorAll('.tile')];
    move(t[0], 1, 5.6); move(t[1], 1, 9.8); move(t[2], 1, 13.7);
    const tag = at(h('p', { class: 'abs eyebrow red dk', style: { margin: '0', textAlign: 'right' } }, 'The group the team can change'), 764, 580, 460);
    ctx.stage.append(tag); cue(2, [tag, 1.2]);
  });

  /* 3.9 check: healing time for each layer */
  const DAYS = ['5 to 10 days', '7 to 14 days', '14 to 28 days'];
  E.gradeCheck({
    id: 'layer-check', sb: '3.9', grp: G.heal, menu: 'Check: how long does each layer need?', vo: 'layer-check', voDone: 'layer-check-done',
    eyebrow: 'Check: Mary’s abdominal wall', lines: [['How long does each layer need?']], size: 38, stack: false,
    side: { img: { src: 'layers.png', alt: 'Layers of the abdominal wall in cross-section', w: 320, h: 560, contain: true, credit: CREDIT } },
    intro: 'Select the critical wound healing period of each layer.',
    rows: [
      { label: 'Skin', opts: DAYS, ans: 0, right: 'Skin heals fastest.', why: 'Skin is the fastest of the four layers to heal.' },
      { label: 'Subcutaneous tissue', opts: DAYS, ans: 1, right: 'Mostly fat. One to two weeks.', why: 'This layer takes a little longer than skin.' },
      { label: 'Fascia', opts: DAYS, ans: 2, right: 'Strongest, and slowest to heal.', why: 'Fascia is the slowest of the four layers.' },
      { label: 'Peritoneum', opts: DAYS, ans: 1, right: 'A thin lining. One to two weeks.', why: 'The peritoneum heals in about the same time as subcutaneous tissue.' }
    ],
    doneTitle: 'All four correct', doneText: 'Each layer has its own healing time. The closure has to hold for that long.', bodyTop: 120
  });

  /* ====================== C. Sutures and needles ====================== */

  /* 3.10 origin and absorbability */
  E.explore({
    id: 'absorb', sb: '3.10', grp: G.sut, menu: 'Suture origin and absorbability', vo: 'absorb', eyebrow: 'Sutures', lines: [['Origin, absorbability and strand']], size: 50,
    items: [
      { big: 'A', word: 'Absorbable', vo: 'absorb-yes', sections: [['Absorbable sutures', 'Give support while the wound heals, then are broken down. No suture is left in the patient.'], ['Used for', 'Tissues that heal rapidly, such as the stomach, colon and bladder.']] },
      { big: 'H', word: 'How absorption works', vo: 'absorb-how', sections: [['Natural sutures', 'Broken down by enzymes from white blood cells. This can cause pain and edema around the suture.'], ['Synthetic sutures', 'Broken down by hydrolysis: breakdown by water.']] },
      { big: 'N', word: 'Non-absorbable', vo: 'absorb-no', sections: [['Non-absorbable sutures', 'Not broken down. They give long-term support, for example to secure a prosthetic heart valve.'], ['Used for', 'Tissues that heal slowly, such as fascia and tendons, or an absorbable suture with extended support.']] }
    ]
  });

  extend((ctx, cue, move) => {
    const t = [...ctx.stage.querySelectorAll('.tile')];
    const intro = at(h('p', { class: 'abs body' }, 'Origin: natural (for example silk) or synthetic (man-made polymers).'), 56, 150, 900);
    ctx.stage.append(intro); cue(2, intro);
    move(t[0], 3, 0.2); move(t[2], 3, 3.3);
  });

  /* 3.11 match the support to the healing time: our own chart */
  add({
    id: 'support-time', sb: '3.11', grp: G.sut, menu: 'Match the support to the healing time', vo: [['Narration', 'support-time']],
    build(ctx) {
      const st = ctx.stage;
      const hd = head('The main idea of this module', 'red', [['How long the suture holds,'], ['and how long the layer needs']], 42, 56, 30, 840);
      const X = (w) => 232 + w * 64, hy = (i) => 62 + i * 46, sy = (i) => 262 + i * 62;
      const heal = [['Skin', 5 / 7, 10 / 7, '5 to 10 days'], ['Subcutaneous tissue', 1, 2, '7 to 14 days'], ['Fascia', 2, 4, '14 to 28 days']];
      const sup = [['Short', 1, 2, 'poliglecaprone 25', '1 to 2 weeks'], ['Medium', 3, 4, 'polyglactin 910', '3 to 4 weeks'], ['Long', 6, 8, 'polydioxanone', '6 weeks or more']];
      let inner = `<text class="b" x="0" y="${hy(0) - 34}">Healing period of the layer</text>` +
        [0, 1, 2, 3, 4, 5, 6, 7, 8].map(w => `<line class="grid" x1="${X(w)}" y1="${hy(0) - 22}" x2="${X(w)}" y2="${sy(2) + 34}"/><text class="sm" x="${X(w)}" y="${sy(2) + 60}" text-anchor="middle">${w}</text>`).join('') +
        `<text class="sm" x="${X(8) + 16}" y="${sy(2) + 60}">weeks</text>`;
      inner += `<g class="hl"><line class="guide" x1="${X(4)}" y1="${hy(2) - 20}" x2="${X(4)}" y2="${sy(2) + 36}"/><text class="r" x="${X(4) + 10}" y="${hy(2) + 40}" style="font-size:20.5px">Still vulnerable after 4 weeks</text></g>`;
      heal.forEach(([n, a, b, t], i) => {
        inner += `<text x="0" y="${hy(i) + 6}">${n}</text><g class="bar hb hb${i}"><rect class="heal" x="${X(0)}" y="${hy(i) - 14}" width="${X(a) - X(0)}" height="28"/><rect class="heal2" x="${X(a)}" y="${hy(i) - 14}" width="${X(b) - X(a)}" height="28"/></g><text class="lab hb${i} sm" x="${X(b) + 12}" y="${hy(i) + 6}">${t}</text>`;
      });
      inner += `<text class="b" x="0" y="${sy(0) - 40}">Support from absorbable sutures (examples)</text>`;
      sup.forEach(([n, a, b, mat, t], i) => {
        const y = sy(i);
        inner += `<text class="lab sb${i}" x="0" y="${y - 2}">${n}</text><text class="lab sb${i} sm" x="0" y="${y + 21}">${mat}</text>` +
          `<g class="bar sb sb${i}"><rect class="sup" x="${X(0)}" y="${y - 14}" width="${X(a) - X(0)}" height="28"/><rect class="sup2" x="${X(a)}" y="${y - 14}" width="${X(b) - X(a)}" height="28"/>${i === 2 ? `<path d="M${X(8)} ${y - 14} l16 14 l-16 14 z" fill="#F2A49B"/>` : ''}</g>` +
          (i === 2 ? `<text class="lab sb2 sm b" x="${X(0) + 12}" y="${y + 6}" style="fill:#fff;stroke:none">${t}</text>` : `<text class="lab sb${i} sm" x="${X(b) + 12}" y="${y + 6}">${t}</text>`);
      });
      const g = at(h('div', { class: 'abs m3g bars' }, svg('0 0 860 470', inner, '', 'Chart over 8 weeks. Healing period: skin 5 to 10 days, subcutaneous tissue 7 to 14 days, fascia 14 to 28 days. Support from absorbable sutures: short, 1 to 2 weeks, for example poliglecaprone 25; medium, 3 to 4 weeks, for example polyglactin 910; long, 6 weeks or more, for example polydioxanone.')), 56, 150, 840);
      const note = fine('Indicative. Check the package insert of the suture you use.', 56, 622, 800);
      const fas = at(h('div', { class: 'abs' }, h('p', { class: 'eyebrow red dk' }, 'Fascia'), h('p', { class: 'm3cap', style: { marginTop: '10px' } }, 'The strongest tissue in the abdominal wall. After 14 to 28 days it begins to support itself, but it is still vulnerable to wound separation.')), 48, 120, 270);
      const key = at(h('p', { class: 'abs keyline strong', style: { fontSize: '27px' } }, 'The suture must hold until the layer can support itself.'), 48, 420, 270);
      const right = pnl('gray', 920, 0, 360, 720, 'r', fas, key);
      st.append(hd, g, note, right);
      const svgEl = () => g.querySelector('svg');
      const show = (sel) => () => svgEl().querySelectorAll(sel).forEach(x => x.classList.add('on'));
      ctx.timeline('support-time', {
        pre: [[right, 0.1]], 0: [hd, [g, 0.3], [show('.hb0'), 0.8], [show('.hb1'), 1.3], [show('.hb2'), 1.8]],
        1: [[show('.sb0'), 0.3], [show('.sb1'), 1.6], [note, 2.2]],
        2: [fas], 3: [[show('.hl'), 4.5]],
        4: [[show('.sb2'), 3.2], [key, 6.5]]
      });
    }
  });

  /* 3.12 monofilament or braided: our own strand drawings, from the side and in cross-section */
  const MONO = '<defs><linearGradient id="m3mono" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9C8FB8"/><stop offset=".35" stop-color="#E4DDF0"/><stop offset="1" stop-color="#5B4A82"/></linearGradient>' +
    '<radialGradient id="m3monoc" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#E4DDF0"/><stop offset="1" stop-color="#5B4A82"/></radialGradient></defs>' +
    '<rect x="20" y="50" width="330" height="40" rx="20" fill="url(#m3mono)"/>' +
    '<circle cx="430" cy="70" r="40" fill="url(#m3monoc)"/>';
  const BRAID = (() => { // a rope of short slanted strands, alternating light and dark; in cross-section, a bundle of fine strands
    let s = '<defs><clipPath id="m3brc"><rect x="20" y="50" width="330" height="40" rx="20"/></clipPath></defs><rect x="20" y="50" width="330" height="40" rx="20" fill="#4E3F72"/><g clip-path="url(#m3brc)">';
    for (let i = 0; i < 23; i++) {
      const x = 6 + i * 16;
      s += `<path d="M${x} 46 L${x + 24} 94" stroke="${i % 2 ? '#7A6A9E' : '#C9BEDF'}" stroke-width="10" stroke-linecap="round"/>`;
    }
    s += '</g>';
    [[0, 0], [26, 0], [-26, 0], [13, -22.5], [-13, -22.5], [13, 22.5], [-13, 22.5]].forEach(([dx, dy], i) => { s += `<circle cx="${430 + dx}" cy="${70 + dy}" r="12.5" fill="${i % 2 ? '#7A6A9E' : '#5B4A82'}" stroke="#fff" stroke-width="1.5"/>`; });
    return s;
  })();
  const CAPS = '<text x="185" y="124" text-anchor="middle">From the side</text><text x="430" y="134" text-anchor="middle">Cross-section</text>';
  add({
    id: 'strand', sb: '3.12', grp: G.sut, menu: 'Monofilament or braided', vo: [['Narration', 'strand']],
    build(ctx) {
      const st = ctx.stage;
      const hd = head('Type of strand', 'red', [['Monofilament or braided']], 54, 56, 40, 1100);
      const card = (title, art, label, rows, ex) => h('div', { class: 'm3strand' }, h('h3', { class: 'm3cap', style: { font: '700 26px/1.2 "Johnson Text", Arial, sans-serif', margin: '0 0 6px' } }, title), svg('0 0 500 146', art + CAPS, '', label), rows, ex);
      const ex = (t) => h('p', { class: 'm3ex' }, h('b', null, 'Examples '), t);
      const ra = ['A single strand of material.', 'Less resistance as it passes through tissue.', 'Less surface for bacteria than braided.'].map(t => ckrow(t));
      const rb = ['Several strands twisted or braided together.', 'Greater tensile strength, pliability and flexibility.'].map(t => ckrow(t));
      const ea = ex('Poliglecaprone 25, polydioxanone, polypropylene.'), eb = ex('Polyglactin 910, silk.');
      const a = card('Monofilament', MONO, 'Drawing of a monofilament strand from the side and in cross-section: one solid strand', ra, ea);
      const b = card('Braided (multifilament)', BRAID, 'Drawing of a braided strand from the side and in cross-section: a bundle of fine strands', rb, eb);
      const pair = at(h('div', { class: 'abs m3pair' }, a, b), 56, 150, 1168);
      const cr = fine('Strand drawings: enlarged, not to scale.', 56, 622, 600);
      st.append(hd, pair, cr);
      ctx.timeline('strand', { 0: [hd], 2: [a, ra[0], [cr, 0.5]], 3: [ra[1]], 4: [ra[2], [ea, 4.5]], 5: [b, rb[0]], 6: [[eb, 0.4]], 7: [rb[1]] });
    }
  });

  /* 3.13 sort the sutures */
  E.sortActivity({
    id: 'suture-sort', sb: '3.13', grp: G.sut, menu: 'Sort the sutures', vo: 'suture-sort', lines: [['Absorbable or non-absorbable?']], size: 46,
    cols: ['Absorbable', 'Non-absorbable'], noun: 'suture',
    items: [
      ['Polyglactin 910: synthetic, braided', 0, 'Polyglactin 910 is broken down by hydrolysis.'],
      ['Poliglecaprone 25: synthetic, monofilament', 0, 'Poliglecaprone 25 is broken down by hydrolysis.'],
      ['Polydioxanone: synthetic, monofilament', 0, 'Polydioxanone is absorbable, with long-lasting support.'],
      ['Chromic surgical gut: natural', 0, 'Surgical gut is natural and is broken down by enzymes.'],
      ['Silk: natural, braided', 1, 'Silk is natural, but it is not absorbable.'],
      ['Nylon: synthetic, usually monofilament', 1, 'Nylon is not broken down in the body.'],
      ['Polypropylene: synthetic, monofilament', 1, 'Polypropylene is not broken down in the body.'],
      ['Stainless steel: metal', 1, 'Steel is a metal suture and stays in the tissue.']
    ],
    doneTitle: 'All eight sorted', doneText: 'The material is printed on every packet.'
  });

  /* 3.14 suture size: predict, then the size scale */
  E.predict({
    id: 'size', sb: '3.14', grp: G.sut, menu: 'Suture size: which is the thinnest?', vo: 'size', voReveal: 'size-reveal',
    eyebrow: 'Suture size', lines: [['Which is the'], ['thinnest?', 'in1']], size: 54,
    q: 'Which of these sutures is the thinnest?', opts: ['1', '0', '3-0', '6-0'], ans: 3,
    big: { to: 6, suf: '-0', label: 'The finest of these four strands.' },
    reveal: 'More zeros means a finer strand: 6-0 is finer than 2-0. Above 0, a bigger number is thicker: 1 is thicker than 0.',
    source: 'The size is printed on every packet.'
  });
  const SCALE = [['Thick', '7 to 1', 'Sternum, abdominal wall fascia, tendon, joint capsule', 9], ['Middle', '0 to 4-0', 'Stomach, colon, bladder, small intestine, general skin closure', 5], ['Fine', '5-0 to 7-0', 'Facial closures, cardiovascular surgery', 2.4], ['Very fine', '8-0 to 11-0', 'Eye, nerves, tiny blood vessels', 1]];
  extend((ctx) => {
    const red = ctx.stage.querySelector('.pnl.red');
    let shown = false;
    ctx.stage.addEventListener('click', (e) => {
      if (shown || !e.target.closest('.qopt')) return; shown = true;
      const rows = SCALE.map(([n, r, t, w]) => h('div', { class: 'srow' }, h('div', { html: `<svg viewBox="0 0 92 34" aria-hidden="true"><line x1="4" y1="17" x2="88" y2="17" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/></svg>` }), h('div', null, h('b', null, `${n}: ${r}`), h('span', null, t))));
      const sc = at(h('div', { class: 'abs m3scale', role: 'list', 'aria-label': 'Suture sizes from thick to fine, and where they are typically used' }, rows), 56, 262, 380);
      red.append(sc);
      rows.forEach((r, i) => { r.style.opacity = '0'; ctx.after(E.reduced ? 0 : 300 + i * 450, () => { r.style.transition = 'opacity .5s'; r.style.opacity = '1'; }); });
    });
  });

  /* 3.15 anatomy of a needle: our own geometric drawing */
  const NEEDLE =
    '<path d="M52.4 367.4 A268 268 0 0 1 547.6 367.4" fill="none" stroke="#8A817C" stroke-width="2" stroke-dasharray="2 6"/>' +
    '<path d="M52.4 367.4 l-4 -14 M52.4 367.4 l13 -6 M547.6 367.4 l4 -14 M547.6 367.4 l-13 -6" stroke="#8A817C" stroke-width="2"/>' +
    '<path d="M97 386 L503 386" stroke="#000" stroke-width="2" stroke-dasharray="8 7"/>' +
    '<path d="M300 470 L410 279.5" stroke="#000" stroke-width="2" stroke-dasharray="8 7"/><circle cx="300" cy="470" r="6" fill="#000"/>' +
    '<path d="M208.2 248.3 A240 240 0 0 1 300 230" fill="none" stroke="#C8102E" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M70 600 C 40 520, 30 460, 97 386" fill="none" stroke="#6B4FA0" stroke-width="4"/>' +
    '<path d="M97 386 A220 220 0 0 1 480.2 343.8" fill="none" stroke="#4A4542" stroke-width="12"/>' +
    '<path d="M97 386 A220 220 0 0 1 113.4 352" fill="none" stroke="#2A2624" stroke-width="18"/>' +
    '<polygon points="485.1,340.4 475.3,347.2 503.3,385.8" fill="#4A4542"/>' +
    '<circle cx="470" cy="600" r="44" fill="#4A4542"/><path d="M426 600 H514" stroke="#fff" stroke-width="2.5"/><path d="M426 600 l10 -6 M426 600 l10 6 M514 600 l-10 -6 M514 600 l-10 6" stroke="#fff" stroke-width="2.5"/>' +
    '<path d="M470 556 C 520 520, 540 470, 520 430" fill="none" stroke="#8A817C" stroke-width="2" stroke-dasharray="3 5"/>' +
    '<text x="300" y="700" text-anchor="middle" style="font-size:18px;fill:#3A3532">Our own drawing, not to scale</text>';
  E.hotspots({
    id: 'needle', sb: '3.15', grp: G.sut, menu: 'Anatomy of a needle', vo: 'needle', eyebrow: 'Needles', lines: [['Anatomy'], ['of a needle', 'in1']], size: 50, w: 600,
    art: () => at(h('div', null, svg('0 0 600 720', NEEDLE, '', 'Drawing of a curved surgical needle with its point, body, swage, chord length, needle length, radius and diameter')), 0, 0, 600, 720),
    cardTop: 220,
    dots: [
      { x: 88, y: 57, title: 'Point', body: 'The part that penetrates the tissue.' },
      { x: 43, y: 39.5, title: 'Body', body: 'The part held by the needle holder, about one third to one half of the way from the swage.' },
      { x: 11.5, y: 56, title: 'Swage', body: 'Where the suture is attached. Do not clamp it.' },
      { x: 30, y: 53.6, title: 'Chord length', body: 'The straight line from point to swage. It sets the width of the bite.' },
      { x: 50, y: 28, title: 'Needle length', body: 'Measured along the curve, from swage to point.' },
      { x: 59, y: 52, title: 'Radius', body: 'From the center of the circle to the body. The curve is printed on the packet as a fraction of a circle, for example 3/8 or 1/2.' },
      { x: 78, y: 83, title: 'Diameter', body: 'The thickness of the needle.' }
    ]
  });
  extend((ctx, cue) => { cue(1, dotOn(ctx, 0)); cue(2, dotOn(ctx, 3), [dotOn(ctx, 2), 4.6]); cue(4, dotOn(ctx, 4)); cue(5, dotOn(ctx, 5)); cue(6, dotOn(ctx, 6)); });

  /* 3.16 needle points */
  const PT = (src, alt) => ({ src, alt, credit: src === 'point-blunt.svg' ? 'Our own drawing.' : CREDIT, w: 384, h: 260, contain: true });
  E.explore({
    id: 'points', sb: '3.16', grp: G.sut, menu: 'Needle points', vo: 'points', eyebrow: 'Needles', lines: [['Needle points']],
    intro: 'The point decides how the needle enters the tissue.',
    items: [
      { big: '1', word: 'Taper point', vo: 'points-taper', sections: [['How it works', 'Round. Pierces and spreads tissue without cutting it.'], ['Used in', 'Bowel, peritoneum, vessels, muscle, subcutaneous fat.']], img: PT('point-taper.png', 'Drawing of a taper point needle, with the taper point symbol: a circle with a dot') },
      { big: '2', word: 'Cutting', vo: 'points-cutting', sections: [['How it works', 'At least two opposing cutting edges. On a reverse cutting needle, the third edge is on the outer curve.'], ['Used in', 'Tough tissue: skin, sternum.']], img: PT('point-cutting.png', 'Drawing of a cutting needle, with the cutting symbol: a triangle') },
      { big: '3', word: 'Taper cut', vo: 'points-tapercut', sections: [['How it works', 'A small cutting tip on a round taper body.'], ['Used in', 'Dense tissue: fascia, ligament, tendon, calcified vessels.']], img: PT('point-tapercut.png', 'Drawing of a taper cut needle, with its symbol: a triangle inside a circle') },
      { big: '4', word: 'Blunt', vo: 'points-blunt', sections: [['How it works', 'A rounded tip. Passes through fascia and muscle.'], ['Safety', 'Far less likely to pierce a glove.']], img: PT('point-blunt.svg', 'Our own drawing of a blunt point needle with a rounded tip') }
    ]
  });

  /* 3.17 read the packet: our own generic label */
  const LABEL =
    '<rect x="40" y="110" width="560" height="500" fill="#fff" stroke="#000" stroke-width="1.5"/>' +
    '<rect x="40" y="110" width="560" height="50" fill="#3A3532"/>' +
    '<text x="320" y="142" text-anchor="middle" style="font:700 17px \'Johnson Text\',Arial,sans-serif;letter-spacing:.12em;fill:#fff">EXAMPLE LABEL · NOT A REAL PRODUCT</text>' +
    '<text x="70" y="262" style="font:400 92px \'Johnson Display\',Georgia,serif;fill:#000">3-0</text>' +
    '<rect x="390" y="190" width="180" height="48" fill="none" stroke="#000" stroke-width="2"/><text x="480" y="221" text-anchor="middle" style="font:700 19px \'Johnson Text\',Arial,sans-serif;letter-spacing:.08em">ABSORBABLE</text>' +
    '<text x="70" y="310" style="font:700 28px \'Johnson Text\',Arial,sans-serif">Polyglactin 910</text>' +
    '<text x="70" y="342" style="font:400 21px \'Johnson Text\',Arial,sans-serif;fill:#3A3532">Braided · coated</text>' +
    '<line x1="60" y1="370" x2="580" y2="370" stroke="#C1BBB3" stroke-width="1.5"/>' +
    '<path d="M72 452 A42 42 0 0 1 156 452" fill="none" stroke="#000" stroke-width="6"/>' +
    '<text x="176" y="436" style="font:700 22px \'Johnson Text\',Arial,sans-serif">1/2 circle</text><text x="176" y="464" style="font:400 21px \'Johnson Text\',Arial,sans-serif">26 mm</text>' +
    '<circle cx="320" cy="440" r="16" fill="none" stroke="#000" stroke-width="2.5"/><circle cx="320" cy="440" r="3.5" fill="#000"/>' +
    '<text x="470" y="440" style="font:700 30px \'Johnson Text\',Arial,sans-serif">70 cm</text><text x="470" y="466" style="font:400 18px \'Johnson Text\',Arial,sans-serif;fill:#3A3532">strand</text>' +
    '<rect x="72" y="498" width="28" height="28" fill="#E9DFC9" stroke="#000" stroke-width="1.5"/><text x="112" y="520" style="font:400 21px \'Johnson Text\',Arial,sans-serif">Undyed</text>' +
    '<line x1="60" y1="548" x2="580" y2="548" stroke="#C1BBB3" stroke-width="1.5"/>' +
    '<text x="72" y="588" style="font:400 19px \'Johnson Text\',Arial,sans-serif">EXP 2028-06   LOT X1234</text>' +
    '<rect x="390" y="563" width="104" height="34" fill="none" stroke="#000" stroke-width="1.5"/><text x="442" y="586" text-anchor="middle" style="font:700 16px \'Johnson Text\',Arial,sans-serif;letter-spacing:.06em">STERILE</text>' +
    '<circle cx="540" cy="580" r="17" fill="none" stroke="#000" stroke-width="2"/><text x="540" y="587" text-anchor="middle" style="font:700 19px \'Johnson Text\',Arial,sans-serif">2</text><line x1="528" y1="592" x2="552" y2="568" stroke="#000" stroke-width="2"/>';
  E.hotspots({
    id: 'packet', sb: '3.17', grp: G.sut, menu: 'Read the packet', vo: 'packet', eyebrow: 'Example label, not a real product', lines: [['Read the packet']], size: 50, w: 640,
    art: () => at(h('div', null, svg('0 0 640 720', LABEL, '', 'Example of a generic suture packet label: size 3-0, polyglactin 910, braided, coated, absorbable, half circle 26 millimeter needle with a taper point symbol, strand 70 centimeters, undyed, expiry date and lot number, sterile, single use')), 0, 0, 640, 720),
    cardTop: 200,
    dots: [
      { x: 40, y: 31, title: 'Size: 3-0', body: 'More zeros, finer strand.' },
      { x: 58, y: 43.5, title: 'Material and strand', body: 'Polyglactin 910, braided, coated.' },
      { x: 92, y: 26, title: 'Absorbable or non-absorbable', body: 'Printed on every packet.' },
      { x: 8.5, y: 58, title: 'Needle', body: '1/2 circle, 26 mm, and the point symbol: a circle with a dot is a taper point.' },
      { x: 96, y: 60, title: 'Strand length: 70 cm', body: 'The length of the suture strand, not of the needle.' },
      { x: 34, y: 71.5, title: 'Color of the strand', body: 'Dyed or undyed.' },
      { x: 56, y: 81.5, title: 'Expiry date and lot number', body: ['Sterile, single use.', 'Check that the package is intact and dry before you open it.'] }
    ]
  });
  extend((ctx, cue) => { cue(1, dotOn(ctx, 0)); cue(2, dotOn(ctx, 1), [dotOn(ctx, 2), 4.4]); cue(3, dotOn(ctx, 3)); cue(4, dotOn(ctx, 4)); cue(5, dotOn(ctx, 6)); });

  /* 3.18 to 3.21 practice: three requests on Thomas */
  const thomas = E.newCase({ name: 'Thomas', age: 46, line: 'Open small bowel resection', photo: null, facts: [['Operation', 'Open small bowel resection'], ['Your role', 'Scrub nurse'], ['On your table', 'A tray of suture packets']] });
  E.caseIntro({
    case: thomas, id: 'req-intro', sb: '3.18', grp: G.sut, menu: 'Practice: three suture requests', vo: 'req-intro', eyebrow: 'Practice: three requests',
    photo: 'packets', pos: '40% 50%', alt: 'Gloved hands arranging plain suture packets on a sterile table', lines: [['Thomas, 46']],
    text: 'The surgeon will ask you for a suture three times.', role: 'Read each request. Choose what you hand over.', textTop: 160, chartTop: 230, roleTop: 430
  });
  E.decision({
    case: thomas, id: 'req1', sb: '3.19', grp: G.sut, menu: 'Request 1: the bowel', vo: 'req1', when: 'Request 1: joining the bowel',
    text: 'The bowel ends are ready to be joined. The surgeon asks: “3-0 polyglactin 910, braided, absorbable, on a taper point needle.” Three packets are on your table.',
    q: 'Which packet matches the request?',
    opts: [['3-0 polyglactin 910, braided, absorbable, taper point needle', 'best', 'req1-a'], ['3-0 silk, braided, non-absorbable, taper point needle', 'no', 'req1-b'], ['3-0 polyglactin 910, braided, absorbable, reverse cutting needle', 'no', 'req1-c']]
  });
  packets();
  E.decision({
    case: thomas, id: 'req2', sb: '3.20', grp: G.sut, menu: 'Request 2: the fascia', vo: 'req2', when: 'Request 2: closing the fascia',
    text: 'The surgeon asks for a size 1 long-lasting absorbable monofilament. The circulating nurse says there is none in the room. There is a size 1 braided absorbable suture.',
    q: 'What do you do?',
    opts: [['Tell the surgeon what is missing and what is available. Let the surgeon decide.', 'best', 'req2-a'], ['Open the braided absorbable suture: same size, and also absorbable', 'no', 'req2-b'], ['Send for the right suture from the store, and say nothing meanwhile', 'ok', 'req2-c']]
  });
  E.decision({
    case: thomas, id: 'req3', sb: '3.21', grp: G.sut, menu: 'Request 3: the skin', vo: 'req3', when: 'Request 3: closing the skin',
    text: 'The deeper layers are closed. For the skin, the surgeon asks: “4-0 poliglecaprone 25, monofilament, absorbable, on a reverse cutting needle.” Three packets are on your table.',
    q: 'Which packet matches the request?',
    opts: [['4-0 poliglecaprone 25, monofilament, absorbable, reverse cutting needle', 'best', 'req3-a'], ['4-0 polyglactin 910, braided, absorbable, taper point needle', 'no', 'req3-b'], ['0 poliglecaprone 25, monofilament, absorbable, reverse cutting needle', 'no', 'req3-c']]
  });
  packets();
})();
