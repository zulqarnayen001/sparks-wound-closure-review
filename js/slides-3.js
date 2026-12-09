/* Module 3, Wound Closure Management: screens 3.33 to 3.42 (Mary's closure, post-test and close). */
(function () {
  'use strict';
  const E = window.E, { h, ICON, M, at, pnl, dh, krow, add, G } = E;
  const { packets } = E.m3;

  /* ====================== F. Case: Mary's closure ====================== */

  const mary = E.newCase({
    name: 'Mary', age: 58, line: 'Open sigmoid colectomy', photo: null,
    facts: [['Operation', 'Open sigmoid colectomy, midline incision'], ['Risk', 'Smoker, type 2 diabetes, BMI 34'], ['Wound class', 'Clean-contaminated'],
      ['Closure plan', 'Fascia: size 1 long-lasting absorbable monofilament, continuous. Skin: 4-0 absorbable monofilament under the surface.'], ['Your role', 'Scrub nurse']]
  });
  const chart = (now) => [['Operation', 'Open sigmoid colectomy'], ['Risk', 'Smoker, type 2 diabetes, BMI 34'], ['Wound class', 'Clean-contaminated'], ['Now', now, true]];

  E.caseIntro({
    case: mary, id: 'mary-intro', sb: '3.33', grp: G.kase, menu: 'Mary’s closure', vo: 'mary-intro', eyebrow: 'Patient case',
    photo: 'or-team', pos: '50% 50%', alt: 'An operating room team at work, seen from a distance', lines: [['Mary’s closure']],
    text: 'Mary’s bowel resection is complete, and the surgeon is ready to close.', textTop: 136, chartTop: 236,
    role: 'Five decisions, from the count to the handover.', roleTop: 590
  });

  E.decision({
    case: mary, id: 'mary-d1', sb: '3.34', grp: G.kase, menu: 'Decision 1: the count', vo: 'mary-d1', when: 'Before the fascia is closed',
    chart: chart('Fascia closure about to start'),
    text: 'The surgeon asks for the fascia suture. You and the circulating nurse have counted twice. The sponges are correct. The needle count is still one short.',
    q: 'What do you do?',
    opts: [['Say now that the needle count is one short, and ask to pause', 'best', 'mary-d1-a'], ['Hand over the suture, and count again at skin closure', 'no', 'mary-d1-b'], ['Search your table without saying anything, while the surgeon starts the fascia', 'ok', 'mary-d1-c']]
  });
  E.decision({
    case: mary, id: 'mary-d2', sb: '3.35', grp: G.kase, menu: 'Decision 2: the fascia', vo: 'mary-d2', when: 'Fascia',
    chart: chart('Count correct. Fascia next'),
    text: 'The needle is found in a fold of the drape. The count is correct. The surgeon asks: “Size 1, long-lasting absorbable monofilament.” Three packets are on your table.',
    q: 'Which packet do you hand over?',
    opts: [['Size 1 polydioxanone, monofilament, absorbable, taper point needle', 'best', 'mary-d2-a'], ['Size 1 polyglactin 910, braided, absorbable, taper point needle', 'no', 'mary-d2-b'], ['3-0 polydioxanone, monofilament, absorbable, taper point needle', 'no', 'mary-d2-c']]
  });
  packets();
  E.decision({
    case: mary, id: 'mary-d3', sb: '3.36', grp: G.kase, menu: 'Decision 3: a change of plan', vo: 'mary-d3', when: 'Subcutaneous tissue',
    chart: chart('Fascia closed. Subcutaneous layer next'),
    text: 'The fascia is closed. Mary’s subcutaneous layer is deep. The surgeon decides to close it with a spiral knotless device, which was not on the plan. The circulating nurse opens one for you.',
    q: 'What do you do with it?',
    opts: [['Add its needle to the count, keep the strand clear, pass it unclamped', 'best', 'mary-d3-a'], ['Put a clamp on the strand to keep it tidy until it is needed', 'no', 'mary-d3-b'], ['Pass it straight away, and add the needle to the count later', 'no', 'mary-d3-c']]
  });
  E.decision({
    case: mary, id: 'mary-d4', sb: '3.37', grp: G.kase, menu: 'Decision 4: the skin', vo: 'mary-d4', when: 'Skin',
    chart: chart('Skin closed under the surface'),
    text: 'The skin is closed with a suture under the surface. The surgeon asks for topical skin adhesive. There is blood and prep solution on the skin around the incision.',
    q: 'What do you do before you hand it over?',
    opts: [['Check the allergy record, and offer a dry sponge to clean the skin', 'best', 'mary-d4-a'], ['Hand it over at once, so that the closure is not delayed', 'no', 'mary-d4-b'], ['Prepare antibiotic ointment to go over the adhesive afterward', 'no', 'mary-d4-c']]
  });
  E.decision({
    case: mary, id: 'mary-d5', sb: '3.38', grp: G.kase, menu: 'Decision 5: the handover', vo: 'mary-d5', when: 'Handover',
    chart: chart('Final count correct. Going to recovery'),
    text: 'The final count is correct. Mary is ready for the recovery unit. You help the circulating nurse complete the record and the handover.',
    q: 'What should the handover say about the wound?',
    opts: [['How the wound was closed, the skin adhesive, and what to watch for', 'best', 'mary-d5-a'], ['Wound closed, counts correct, dressing dry', 'ok', 'mary-d5-b'], ['Leave the closure details for the surgeon’s operation note', 'no', 'mary-d5-c']]
  });

  /* 3.39 debrief and job aid: built here so that the job aid button sits under the five points */
  add({
    id: 'mary-debrief', sb: '3.39', grp: G.kase, menu: 'Debrief and job aid', title: 'Mary’s closure: your five decisions', vo: [['Narration', 'mary-debrief']],
    build(ctx) {
      const st = ctx.stage, c = mary;
      const got = c.first.filter(x => x === true).length, played = c.count > 0 && c.first.filter(x => x != null).length === c.count;
      const score = played ? at(h('div', { class: 'abs cscore' }, h('p', { class: 'score' }, String(got), h('small', null, ' / ' + c.count)), h('p', { class: 'lead' }, 'best choices on your first try')), 56, 372, 380) : null;
      const red = pnl('red', 0, 0, 480, 720, 'l', at(h('div', { class: 'abs' }, h('p', { class: 'eyebrow white' }, 'Case debrief'), dh([['Mary’s closure:'], ['your five decisions', 'in1']], 50, 'white')), 56, 56, 390), score);
      const rows = [['The count', 'speak up before the layer is closed.'], ['The fascia', 'match the suture to the layer and its healing time.'], ['A change of plan', 'count what is added, protect the anchors.'], ['The skin', 'check sensitivity; clean and dry skin.'], ['The handover', 'how it was closed, and what to watch for.']].map(([b, s], i) => krow('0' + (i + 1), b, s, 'slim'));
      const list = at(h('div', { class: 'abs' }, rows), 540, 40, 684);
      const aid = h('a', { class: 'btn', href: M.jobaid, target: '_blank', rel: 'noopener', html: 'Open the job aid: Wound closure quick reference' + ICON.arrow });
      const aidW = at(h('div', { class: 'abs' }, aid), 540, 556, 684);
      st.append(red, list, aidW);
      ctx.timeline('mary-debrief', { pre: [[red, 0.05]], 0: [rows[0]], 1: [rows[1]], 2: [rows[2]], 3: [rows[3], [rows[4], 1.6]], 4: [aidW] });
    }
  });

  /* ====================== G. Post-test and close ====================== */

  E.postTest({ sb: '3.40', grp: G.end, vo: 'test' });

  E.references({
    sb: '3.41', grp: G.end,
    refs: [
      'Ethicon, Inc. Introduction to Sutures training materials: Principles of wound healing, chapter 1.',
      'Ethicon, Inc. Science of Tissue Management (SOTM): Midline Fascia Closure, slides 8, 12, 22, 25, 41, 50 and 57; Arthroplasty, slide 10.',
      'Ethicon, Inc. Wound Closure Manual. 2005. Ethicon, Inc., Malaysia. Sutures and Surgical Needles in-service, slides 16 and 17.',
      'Kanzler MH, Gorsulowsky DC, Swanson NA. Basic mechanisms in the healing cutaneous wound. J Dermatol Surg Oncol. 1986;12(11):1156-1164.',
      'Singer AJ, Clark RA. Cutaneous wound healing. N Engl J Med. 1999;341(10):738-746.',
      'Israelsson LA, et al. Incisional hernia after midline laparotomy: a prospective study. Eur J Surg. 1996;162:125.',
      'van Ramshorst GH, et al. Abdominal wound dehiscence in adults: development and validation of a risk model. World J Surg. 2010;34:20.',
      'van ’t Riet M, et al. Incisional hernia after repair of wound dehiscence: incidence and risk factors. Am Surg. 2004;70:281.',
      'Sorensen LT. Wound healing and infection in surgery: the clinical impact of smoking and smoking cessation: a systematic review and meta-analysis. Arch Surg. 2012;147(4):373-383.',
      'Mangram AJ, et al. Guideline for prevention of surgical site infection, 1999. Am J Infect Control. 1999;27(2):97-132.',
      'Muysoms FE, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1-24.',
      'Deerenberg EB, et al. Updated guideline for closure of abdominal wall incisions from the European and American Hernia Societies. Br J Surg. 2022;109(12):1239-1250.',
      'Nawrocki JG, Nonnenmann H, Mooney M, Sutton N, Schmitz ND. A high-strength, absorbable, antibacterial knotless tissue control device for fascial closure. Curr Obstet Gynecol Rep. 2017;6(2):175-181.',
      'Dumville JC, et al. Tissue adhesives for closure of surgical incisions. Cochrane Database Syst Rev. 2014;(11):CD004287.',
      'World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.',
      'NIHR Global Research Health Unit on Global Surgery. Reducing surgical site infections in low-income and middle-income countries (FALCON): a pragmatic, multicentre, stratified, randomised controlled trial. Lancet. 2021;398(10312):1687-1699.',
      'US Food and Drug Administration, National Institute for Occupational Safety and Health, Occupational Safety and Health Administration. Joint safety communication: blunt-tip surgical suture needles reduce needlestick injuries and the risk of subsequent bloodborne pathogen transmission to surgical personnel. May 30, 2012.',
      'Association of periOperative Registered Nurses (AORN). Guideline for prevention of unintentionally retained surgical items. In: Guidelines for Perioperative Practice. Denver, CO: AORN.',
      'StatPearls. Wound Healing Phases; Sutures and Needles; 2-Octyl Cyanoacrylate. Treasure Island, FL: StatPearls Publishing.',
      'World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009. Objective 7.'
    ]
  });

  E.thankYou({
    sb: '3.42', grp: G.end, vo: 'thanks', photo: 'scrub-table', pos: '40% 50%',
    text: 'You have completed the S.P.A.R.K.S. course on wound closure management.'
  });
})();
