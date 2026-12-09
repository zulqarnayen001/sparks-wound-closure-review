/* Module 3, Wound Closure Management: screens 3.22 to 3.32 (closing each layer; complications and closing time). */
(function () {
  'use strict';
  const E = window.E, { h, at, pnl, photoPnl, head, fine, krow, ckrow, svg, add, G } = E;
  const { CREDIT, extend, on, dotOn } = E.m3;

  /* ====================== D. Closing each layer ====================== */

  /* 3.22 the ideal suture knot: a prediction first; the four properties and the four knot drawings from the current
     module arrive on the answer narration */
  const KNOTS = [['knot-square.png', 'Square knot'], ['knot-surgeons.png', 'Surgeon’s knot'], ['knot-slip.png', 'Slip knot'], ['knot-selflocking.png', 'Self-locking knot']];
  E.predict({
    id: 'knots', sb: '3.22', grp: G.layer, menu: 'Properties of the ideal suture knot', title: 'Properties of the ideal suture knot', vo: 'knots', voReveal: 'knots-reveal',
    eyebrow: 'Suture knots', lines: [['Where does'], ['a suture fail?', 'in1']], size: 50,
    q: 'When a suture fails, where does it most often happen?', opts: ['At the knot', 'Midway along the strand', 'Where an instrument held the strand'], ans: 0,
    reveal: 'At the knot. Knots can reduce the tensile strength of a suture by up to 65%.'
  });
  extend((ctx) => {
    const st = ctx.stage, red = st.querySelector('.pnl.red'), flow = st.querySelector('.dflow');
    const prop = (b, t) => h('div', { class: 'prow' }, h('b', null, b), h('span', null, t));
    const rows = [prop('Minimal tension', 'Approximation without strangulation.'), prop('High knot security', 'It does not slip or break easily.'), prop('High knot efficiency', 'It keeps the strength of the suture line.'), prop('Minimal volume', 'Less foreign-body response.')];
    const hdr = h('p', { class: 'eyebrow red dk', style: { margin: '0 0 4px' } }, 'Properties of the ideal suture knot');
    const list = h('div', { class: 'm3props' }, hdr, rows);
    const grid = at(h('div', { class: 'abs m3knots two' }, KNOTS.map(([src, cap]) => h('figure', null, h('div', { class: 'kimg' }, h('img', { src: 'assets/img/' + src, alt: 'Drawing of a ' + cap.toLowerCase() })), h('figcaption', null, cap)))), 56, 236, 392);
    const cr = at(h('p', { class: 'fine white abs' }, CREDIT), 56, 596, 380);
    const tl = ctx.timeline;
    ctx.timeline = (k, c, e) => {
      if (k !== 'knots-reveal') return tl(k, c, e);
      flow.append(list); red.append(grid, cr);
      return tl(k, { 2: [hdr, rows[0]], 4: [grid, [cr, 0.4]], 5: [rows[1], [rows[2], 5.6]], 6: [rows[3]] }, e);
    };
  });

  /* 3.23 interrupted, continuous and knotless: our own pattern diagrams (pattern only, no tissue) */
  const LINE = '<line x1="20" y1="80" x2="320" y2="80" stroke="#8A817C" stroke-width="2" stroke-dasharray="7 6"/>';
  const INTERRUPTED = LINE + [50, 110, 170, 230, 290].map(x =>
    `<path d="M${x - 10} 40 C ${x - 26} 60, ${x - 26} 100, ${x - 10} 120 M${x - 10} 40 L${x + 10} 40" fill="none" stroke="#5B4A82" stroke-width="5" stroke-linecap="round"/><path d="M${x + 10} 40 C ${x + 26} 60, ${x + 26} 100, ${x + 10} 120 L${x - 10} 120" fill="none" stroke="#5B4A82" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="40" r="6" fill="#3A3532"/>`).join('');
  const CONTINUOUS = LINE + '<circle cx="30" cy="40" r="6" fill="#3A3532"/><path d="M30 40 L60 120 L90 40 L120 120 L150 40 L180 120 L210 40 L240 120 L270 40 L300 120" fill="none" stroke="#5B4A82" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="300" cy="120" r="6" fill="#3A3532"/>';
  add({
    id: 'knotless', sb: '3.23', grp: G.layer, menu: 'Knotless tissue control devices', vo: [['Narration', 'knotless']],
    build(ctx) {
      const st = ctx.stage;
      const hd = head('Suturing techniques', 'red', [['Knotless tissue control devices']], 48, 56, 36, 1100);
      const kn = ['One for every stitch', 'One at each end', 'None'].map(t => h('p', { class: 'kline' }, h('b', null, 'Knots'), t));
      const card = (title, art, text, red, k) => h('div', { class: 'm3pat' + (red ? ' red' : '') }, art, h('h3', null, title), h('p', null, text), kn[k]);
      const a = (card('Interrupted', svg('0 0 340 160', INTERRUPTED, '', 'Diagram of interrupted sutures: separate stitches, each with its own knot'), 'Very secure. Tension may be uneven.', false, 0));
      const b = (card('Continuous', svg('0 0 340 160', CONTINUOUS, '', 'Diagram of a continuous suture: one strand running along the line, with a knot at each end'), 'Uniform strength. Compromised if any part is cut or loosens.', false, 1));
      const barb = h('div', { class: 'svgbox', style: { height: '146px', position: 'relative', overflow: 'hidden' } }, h('img', { src: 'assets/img/barbed-strand.png', alt: 'Illustration of a barbed strand with small anchors along its length', style: { position: 'absolute', left: '50%', top: '50%', height: '300px', transform: 'translate(-50%, -50%) rotate(90deg)' } }));
      const c = card('Knotless device (barbed suture)', barb, 'Anchors along the strand hold the tissue at every pass.', true, 2);
      const trio = at(h('div', { class: 'abs m3pair three' }, a, b, c), 56, 170, 1168);
      const cr = fine('Patterns: our own diagrams. Barbed strand: ' + CREDIT.replace('Illustration: ', '') + ' For illustration purposes only.', 56, 600, 1100);
      st.append(hd, trio, cr);
      ctx.timeline('knotless', { 0: [hd], 1: [a], 2: [b], 3: [c, [cr, 0.4]], 5: [[kn[0], 2.2], [kn[1], 2.5], [kn[2], 2.8]] });
    }
  });

  /* 3.24 how the anchors hold, then two designs: our own device drawing (strand, anchors, needle; no tissue) */
  const STRAND = (() => {
    let s = '<g class="mv"><line x1="40" y1="112" x2="410" y2="112" stroke="#5B4A82" stroke-width="7"/>';
    for (let x = 80; x <= 400; x += 40) s += `<path class="anc u" d="M${x} 112 l-18 -22" stroke="#5B4A82" stroke-width="4.5" stroke-linecap="round"/><path class="anc d" d="M${x} 112 l-18 22" stroke="#5B4A82" stroke-width="4.5" stroke-linecap="round"/>`;
    return s + '<path d="M410 112 C 450 112, 480 92, 484 58" fill="none" stroke="#4A4542" stroke-width="7" stroke-linecap="round"/></g>';
  })();
  const FWD = STRAND + '<path d="M40 40 H180" stroke="#000" stroke-width="3"/><path d="M180 40 l-14 -9 v18 z" fill="#000"/><text x="196" y="47">Forward: the anchors lie flat</text>';
  const BACK = STRAND + '<path d="M180 40 H40" stroke="var(--red, #C8102E)" stroke-width="3"/><path d="M40 40 l14 -9 v18 z" fill="var(--red, #C8102E)"/><text class="r" x="196" y="47">Pulled back: the anchors open and grip</text>';
  E.explore({
    id: 'designs', sb: '3.24', grp: G.layer, menu: 'How the anchors hold, and two designs', vo: 'designs', eyebrow: 'Knotless devices', lines: [['How the anchors hold']], size: 50,
    items: [
      { big: '1', word: 'Symmetric anchors', vo: 'designs-symmetric', sections: [['The design', 'Anchors in pairs on opposite sides of the strand. A needle at one end, a fixation tab at the other.'], ['Intended for', 'On a long-lasting absorbable strand: layers under higher tension, such as fascia and joint capsule.']], img: { src: 'anchors-symmetric.svg', alt: 'Our own drawing of a strand with anchors in pairs, a fixation tab at one end and a needle at the other', w: 384, h: 240, contain: true } },
      { big: '2', word: 'Spiral anchors', vo: 'designs-spiral', sections: [['The design', 'Anchors wind around the strand. One needle and a loop, or a needle at each end.'], ['Used for', 'Layers under lower tension, such as subcutaneous tissue and skin, closed just under the surface.']], img: { src: 'anchors-spiral.svg', alt: 'Our own drawing of a strand with anchors winding around it, a loop at one end and a needle at the other', w: 384, h: 240, contain: true } }
    ]
  });
  extend((ctx, cue) => {
    const st = ctx.stage, tiles = [...st.querySelectorAll('.tile')];
    tiles.forEach((t, i) => at(t, 712 + i * 268, 236 + (i ? 22 : 0), 244, 320));
    const lab = at(h('p', { class: 'abs eyebrow red dk' }, 'Two common designs'), 712, 196, 500);
    const d1 = at(h('div', { class: 'abs m3dev flat' }, svg('0 0 560 170', FWD, '', 'Drawing of a barbed strand with a needle, moving forward: the anchors lie flat against the strand')), 56, 166, 600);
    const d2 = at(h('div', { class: 'abs m3dev flat fwd' }, svg('0 0 560 170', BACK, '', 'Drawing of the same strand pulled back: the anchors open and grip')), 56, 366, 600);
    const cap = fine('Our own drawings, not to scale. No tissue is shown.', 56, 566, 600);
    st.append(d1, d2, cap, lab);
    cue(0, [d1, 0.2], [cap, 0.6]);
    cue(1, () => d1.classList.add('fwd'));
    cue(2, d2, [() => { d2.classList.remove('flat', 'fwd'); d2.classList.add('back'); }, 0.9]);
    cue(4, lab);
  });

  /* 3.25 handling a knotless device (interim wording, to confirm): markers on our own drawing (packet label, strand,
     anchors, needle; no tissue) */
  const HANDLE = (() => {
    let s = '<rect x="56" y="96" width="350" height="150" fill="#fff" stroke="#000" stroke-width="1.5"/><rect x="56" y="96" width="350" height="34" fill="#3A3532"/>' +
      '<text x="231" y="119" text-anchor="middle" style="font:700 16px \'Johnson Text\',Arial,sans-serif;letter-spacing:.02em;fill:#fff">EXAMPLE LABEL, NOT A REAL PRODUCT</text>' +
      '<text x="76" y="168" style="font:700 23px \'Johnson Text\',Arial,sans-serif">Knotless device</text>' +
      '<text x="76" y="198" style="font:400 20px \'Johnson Text\',Arial,sans-serif;fill:#3A3532">Spiral anchors · absorbable</text>' +
      '<text x="76" y="226" style="font:400 20px \'Johnson Text\',Arial,sans-serif;fill:#3A3532">1 needle · 1 loop</text>';
    s += '<path d="M150 360 H400" stroke="#000" stroke-width="3"/><path d="M400 360 l-14 -9 v18 z" fill="#000"/><text x="150" y="342" style="font:600 20px \'Johnson Text\',Arial,sans-serif">Runs this way</text>';
    s += '<circle cx="62" cy="470" r="16" fill="none" stroke="#5B4A82" stroke-width="6"/><line x1="78" y1="470" x2="440" y2="470" stroke="#5B4A82" stroke-width="8"/>';
    for (let x = 130; x <= 420; x += 36) s += `<path d="M${x} 470 l-18 -24 M${x} 470 l-18 24" stroke="#5B4A82" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    s += '<path d="M440 470 C 500 470, 540 436, 546 376" fill="none" stroke="#4A4542" stroke-width="8" stroke-linecap="round"/>';
    s += '<path d="M432 444 V496" stroke="#000" stroke-width="2.5" stroke-dasharray="6 5" fill="none"/>';
    return s + '<text x="300" y="690" text-anchor="middle" style="font-size:18px;fill:#3A3532">Our own drawing, not to scale. No tissue is shown.</text>';
  })();
  E.hotspots({
    id: 'knotless-handling', sb: '3.25', grp: G.layer, menu: 'Handling a knotless device', vo: 'knotless-handling', eyebrow: 'At the table', lines: [['Handling a'], ['knotless device', 'in1']], size: 48, w: 600,
    art: () => at(h('div', null, svg('0 0 600 720', HANDLE, '', 'Drawing of a knotless device: an example packet label, a barbed strand with a loop at one end and a needle at the other, and an arrow that shows which way the strand runs')), 0, 0, 600, 720),
    cardTop: 220,
    dots: [
      { x: 68, y: 23.5, title: 'Packet', body: 'Read it first. It gives the anchor design, and whether there is one needle or two.' },
      { x: 40, y: 72, title: 'Barbed strand', body: ['Keep it clear of sponges and drapes. The anchors can catch on them.', 'Do not clamp the barbed part, and do not tie it.'] },
      { x: 72, y: 46, title: 'Direction', body: 'The strand passes through tissue one way only. Tell the surgeon which way it runs.' },
      { x: 92, y: 54, title: 'Needle', body: 'Add every needle to your count. Some devices have two.' },
      { x: 72, y: 73.5, title: 'End of the strand', body: 'Have scissors ready. The end is cut close to the tissue.' }
    ]
  });
  extend((ctx, cue) => { cue(1, dotOn(ctx, 0)); cue(3, dotOn(ctx, 1)); cue(5, dotOn(ctx, 2)); cue(6, dotOn(ctx, 3)); cue(7, dotOn(ctx, 4)); });

  /* 3.26 the steps of a knotless fascial closure */
  E.sequence({
    id: 'knotless-steps', sb: '3.26', grp: G.layer, menu: 'Steps of a knotless closure', vo: 'knotless-steps', eyebrow: 'Fascia, with a symmetric device', lines: [['Steps of a knotless closure']], size: 46,
    steps: [
      ['First pass at the end of the incision, away from it', 'The closure starts with a pass at one end of the incision.'],
      ['Fixation tab seated gently, with no extra force', 'After the first pass, the tab is seated.'],
      ['One pass at a right angle, toward the incision', 'Before the continuous passes, one pass turns toward the incision.'],
      ['Continuous passes, pulled gently, not too tight', 'The continuous passes come before the device runs back.'],
      ['Two passes back, in the reverse direction', 'Before the end is cut, the device runs back two passes.'],
      ['End cut flush with the tissue', 'Cutting the end is the last step.']
    ],
    doneTitle: 'That is the right order', doneText: 'About 8 cm of device is kept for the two passes back. You have each item ready before the surgeon asks for it.'
  });
  /* the nurse's part at four of the steps, added under the step when it goes into place */
  const YOU = { 0: 'pass the device on a needle holder. Its needle is on your count.', 1: 'keep the rest of the strand clear of sponges and drapes.', 4: 'have scissors ready.', 5: 'the needle comes back to your count.' };
  extend((ctx) => {
    const slots = [...ctx.stage.querySelectorAll('.qslot')];
    const mo = new MutationObserver(() => slots.forEach((sl, i) => {
      if (!YOU[i] || !sl.classList.contains('on') || sl.querySelector('.m3you')) return;
      sl.querySelector('.tx').append(h('span', { class: 'm3you' }, h('b', null, 'You: '), YOU[i]));
    }));
    slots.forEach(sl => mo.observe(sl, { attributes: true, attributeFilter: ['class'] }));
  });

  /* 3.27 topical skin adhesive */
  add({
    id: 'adhesive', sb: '3.27', grp: G.layer, menu: 'Topical skin adhesive', vo: [['Narration', 'adhesive']],
    build(ctx) {
      const st = ctx.stage;
      const hd = head('The skin', 'red', [['Topical skin adhesive']], 50, 56, 36, 640);
      const pts = ['A liquid applied on top of skin edges that are already held together.', 'Sets into a thin, flexible film that holds the skin closed and covers the incision.', 'Used with the deeper sutures, not in place of them.', 'No skin sutures or staples to remove.', 'The film comes off by itself in about 5 to 10 days.'].map(t => ckrow(t));
      const list = at(h('div', { class: 'abs m3points' }, pts), 56, 150, 620);
      const pic = photoPnl('applicator', '50% 50%', 720, 0, 560, 720, 'r', 'A gowned and gloved scrub nurse passes a small plain applicator across a sterile instrument table');
      st.append(pic, hd, list);
      ctx.timeline('adhesive', { pre: [[pic, 0.05]], 0: [hd], 2: [pts[0]], 3: [pts[1]], 5: [pts[2]], 6: [pts[3], [pts[4], 3.2]] });
    }
  });

  /* 3.28 skin adhesive: before, during, after (interim wording, to confirm) */
  E.explore({
    id: 'adhesive-care', sb: '3.28', grp: G.layer, menu: 'Skin adhesive: before, during, after', vo: 'adhesive-care', eyebrow: 'Topical skin adhesive', lines: [['Before, during, after']],
    items: [
      { big: '1', word: 'Before', vo: 'adhesive-before', sections: [['Before it goes on', ['Check the record for a sensitivity to cyanoacrylate or formaldehyde. Tell the surgeon if you find one.', 'Deeper layers closed.', 'Skin edges together, without tension.', 'Skin clean and dry.']]] },
      { big: '2', word: 'During', vo: 'adhesive-during', sections: [['While it sets', ['On the skin, not in the wound.', 'The edges are held together until it sets.', 'Let it dry.', 'No ointment or liquid medication on top.']]] },
      { big: '3', word: 'After', vo: 'adhesive-after', sections: [['At handover', ['Say that the skin is closed with adhesive: no sutures to remove.', 'Short showers, pat dry.', 'No soaking, scrubbing or picking at the film.', 'Report redness, swelling, discharge or edges that open.']], ['Your patient', 'Follow your hospital’s patient instructions.']] }
    ]
  });

  /* 3.29 antibacterial-coated sutures: the guideline line with its strength (as Module 1, screen 1.27) */
  add({
    id: 'antibacterial', sb: '3.29', grp: G.layer, menu: 'Antibacterial-coated sutures', vo: [['Narration', 'antibacterial']],
    build(ctx) {
      const st = ctx.stage;
      const hd = head('Infection prevention', 'red', [['Antibacterial-'], ['coated sutures', 'in1']], 50, 56, 36, 600);
      const p1 = ckrow('A suture is a foreign body. Bacteria can attach to it.'), p2 = ckrow('Some sutures carry a coating of triclosan, an antiseptic.');
      const p3 = ckrow('The advice is stronger in some guidelines than in others. Follow your hospital’s bundle.');
      const list = at(h('div', { class: 'abs m3points' }, p1, p2, p3), 56, 214, 580);
      const part = at(h('p', { class: 'abs keyline strong' }, 'Your part: know what your hospital’s bundle asks for, and have it ready.'), 56, 480, 580);
      const chip = h('span', { class: 'chip', style: { opacity: '0', transition: 'opacity .5s' } }, 'Conditional recommendation, moderate quality of evidence');
      const who = at(h('div', { class: 'abs m3who' }, h('p', { class: 'eyebrow red dk', style: { fontSize: '18px' } }, 'World Health Organization, 2018'), h('p', { class: 'verb' }, 'Suggests'), h('p', null, 'triclosan-coated sutures to reduce the risk of surgical site infection, independent of the type of surgery.'), chip), 48, 150, 484);
      const gray = pnl('gray', 700, 0, 580, 720, 'r', at(h('p', { class: 'abs eyebrow', style: { margin: '0' } }, 'What the guideline says'), 48, 96, 484), who);
      st.append(gray, hd, list, part);
      ctx.timeline('antibacterial', { pre: [[gray, 0.05]], 0: [hd, p1], 1: [p2], 2: [who], 3: [() => { chip.style.opacity = '1'; }], 4: [p3], 6: [part] });
    }
  });
  /* chips are hidden by the timeline until their sentence; the WHO line itself carries the words "suggests" and "conditional" */

  /* 3.30 check: which closure for which layer (Henry) */
  const henry = E.newCase({ name: 'Henry', age: 67, line: 'Knee replacement', photo: null, facts: [['Operation', 'Knee replacement'], ['Closure plan', 'Knotless closure and skin adhesive'], ['Your role', 'Scrub nurse']] });
  const CL = ['Symmetric', 'Spiral', 'Skin adhesive'];
  E.gradeCheck({
    case: henry, id: 'layer-match', sb: '3.30', grp: G.layer, menu: 'Check: which closure for which layer?', vo: 'layer-match', voDone: 'layer-match-done',
    eyebrow: 'Check: symmetric or spiral anchors, or skin adhesive', lines: [['Which closure for which layer?']], size: 40, stack: false, caseLabel: 'Practice case', bodyTop: 124,
    intro: 'For each layer, select the option designed for it.',
    rows: [
      { label: 'Joint capsule', sub: 'Higher tension, slow to heal', opts: CL, ans: 0, right: 'Symmetric, on a long-lasting strand.', why: 'This layer carries the most tension.' },
      { label: 'Subcutaneous tissue', opts: CL, ans: 1, right: 'Lower tension: spiral.', why: 'This layer is under lower tension.' },
      { label: 'Skin, just under the surface', opts: CL, ans: 1, right: 'Spiral, under the surface.', why: 'This is a suture layer under lower tension.' },
      { label: 'Skin surface', opts: CL, ans: 2, right: 'The adhesive goes on last.', why: 'Nothing is sutured on the surface here.' }
    ],
    doneTitle: 'All four correct', doneText: 'The surgeon chooses. When you know the order, you can have each device ready.'
  });

  /* ====================== E. Complications, and what you do at closing time ====================== */

  /* 3.31 when closure fails: our own pie chart, then three complications */
  const pie = (() => {
    const r = 70, cx = 80, cy = 80, a = 0.22 * 2 * Math.PI, x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#8A817C"/><path d="M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Z" fill="#C8102E"/>` +
      `<text x="${cx + 12}" y="${cy - 28}" style="font-size:24px">22%</text><text x="${cx - 34}" y="${cy + 36}" style="font-size:30px">78%</text>`;
  })();
  E.explore({
    id: 'complications', sb: '3.31', grp: G.part, menu: 'When closure fails', vo: 'complications', eyebrow: 'Complications', lines: [['When closure fails']],
    items: [
      { big: '1', word: 'Surgical site infection', vo: 'comp-ssi', sections: [['What it is', 'Infection of the skin and fascia incised during surgery. It can extend to the organs or spaces.'], ['How often', 'After 5 to 19% of surgeries.'], ['What it can lead to', ['Twice the risk of incisional hernia', 'Six times the risk of wound separation after emergency surgery, or in patients in poor condition']]] },
      { big: '2', word: 'Wound dehiscence', vo: 'comp-dehiscence', tag: 'Dehiscence is the D in DISH (Module 1)', sections: [['What it is', 'The tissue edges fail to close after they were brought together. Complete disruption of the fascia and the tissue over it may result in a burst abdomen.'], ['How often', '0.5 to 5% of surgical patients.'], ['What it can lead to', 'Incisional hernia, in up to 47% of cases.']] },
      { big: '3', word: 'Incisional hernia', vo: 'comp-hernia', sections: [['What it is', 'Closure fails at the fascia. Organs can protrude through the defect, causing pain and other symptoms.'], ['How often', '6 to 23% of surgical patients, most often after abdominal procedures.'], ['Prevention', 'Preventing one complication can help prevent others.']] }
    ]
  });
  extend((ctx, cue) => {
    const p = at(h('div', { class: 'abs m3pie' }, svg('0 0 160 160', pie, '', 'Pie chart: suture failure 22 percent, other causes 78 percent'), h('p', { class: 'fine', style: { marginTop: '4px', textAlign: 'center' } }, h('b', { style: { color: 'var(--red-dk)' } }, 'Suture failure'), ' · other causes')), 1080, 18, 144);
    const l1 = at(h('p', { class: 'abs body' }, 'Suture failure (broken sutures, slipping knots) causes 22% of tissue separation.'), 56, 138, 1000);
    const l2 = at(h('p', { class: 'abs body' }, 'Other causes, 78%: weak tissue or technique.'), 56, 171, 1000);
    const l3 = at(h('p', { class: 'abs body', style: { fontWeight: '600', textAlign: 'right' } }, 'Each complication increases the risk of another.'), 500, 608, 724);
    ctx.stage.append(p, l1, l2, l3);
    cue(1, p, l1); cue(2, l2); cue(3, l3);
  });

  /* 3.32 what you do at closing time */
  E.explore({
    id: 'your-part', sb: '3.32', grp: G.part, menu: 'What you do at closing time', vo: 'your-part', eyebrow: 'Your part', lines: [['What you do at closing time']], size: 50,
    items: [
      { big: '1', word: 'Count', vo: 'part-count', sections: [['When', ['Before a cavity is closed', 'Before wound closure begins', 'At skin closure']], ['Every needle', 'Including the ones added during closure.'], ['No match?', 'Count again. Still no match? Say so at once.']], img: { src: 'count.jpg', alt: 'A scrub nurse and a circulating nurse counting together at a sterile instrument table', w: 384, h: 258 } },
      { big: '2', word: 'Check', vo: 'part-check', sections: [['Before you open a packet', ['Read the label against the request: size, material, needle, expiry date', 'Check that the package is intact and dry', 'Open sutures only when they are needed']], ['Not available?', 'Tell the surgeon before anything is substituted.']] },
      { big: '3', word: 'Pass safely', vo: 'part-pass', sections: [['Pass safely', ['Load the needle with the needle holder, never with your fingers', 'Use a neutral zone, and say what you pass', 'Keep used needles in a needle counter']], ['Sharps safety in full', 'The S.P.A.R.K.S. Sharps Safety module.']] },
      { big: '4', word: 'Record and hand over', vo: 'part-record', sections: [['Record', ['The counts', 'How the skin was closed']], ['Hand over', 'How the wound was closed, and what to watch for.']] }
    ]
  });
})();
