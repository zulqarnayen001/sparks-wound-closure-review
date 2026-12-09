/* The module's own settings: number, title, menu groups, start cover and job aid. Loaded before engine.js. */
window.MODULE = {
  n: 3,
  title: 'Wound Closure Management',
  jobaid: 'assets/Module 3 - Wound closure quick reference.pdf',
  jobaidLabel: 'Job aid',
  groups: { intro: 'Closing time', heal: 'How wounds heal', sut: 'Sutures and needles', layer: 'Closing each layer', part: 'Complications and closing time', kase: 'Case: Mary’s closure', end: 'Post-test and close' },
  cover: {
    eyebrow: 'S.P.A.R.K.S. · Module 3', title: [['Wound closure'], ['management', 'in1']], size: 84,
    sub: 'Sutures, needles and closure methods, matched to how each layer heals.',
    photo: 'assets/img/scrub-table.jpg', pos: '30% center', go: 'Start the module',
    meta: [['36', 'minutes, with the activities'], ['42', 'screens, 1 patient case with 5 decisions'], ['CC', 'captions and a transcript in the player']]
  }
};
