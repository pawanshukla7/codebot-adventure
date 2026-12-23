/* CodeBot Adventure — worlds and 12 levels. Coordinates: r = row (0 top), c = col (0 left). */
(function (root, factory) {
  var data = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = data;
  root.CodeBotLevels = data;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var WORLDS = [
    {
      id: 'meadow', name: 'Sunny Meadow', label: 'World 1',
      tagline: 'Give Bolt clear steps',
      lesson: 'Sequencing', winText: 'You put steps in the right order!'
    },
    {
      id: 'lagoon', name: 'Loop Lagoon', label: 'World 2',
      tagline: 'Repeat to do more',
      lesson: 'Loops', winText: 'You used a loop — less code, more fun!'
    },
    {
      id: 'bugbay', name: 'Bug Bay', label: 'World 3',
      tagline: 'Find and fix bugs',
      lesson: 'Debugging', winText: 'You found the bug and fixed it!'
    }
  ];

  // F = go forward, L = turn left, R = turn right. Dir: 0=N, 1=E, 2=S, 3=W.
  var LEVELS = [
    {
      id: 1, world: 0, title: 'First Steps', size: 5,
      mission: 'Guide Bolt to the portal and grab the star!',
      hint: 'Tap GO 3 times, then press RUN.',
      start: { r: 4, c: 0 }, dir: 1, goal: { r: 4, c: 3 },
      stars: [{ r: 4, c: 2 }],
      rocks: [{ r: 2, c: 1 }, { r: 1, c: 3 }, { r: 2, c: 3 }],
      water: [],
      allowed: ['F'], repeatMax: 1, initialRepeat: 1, preload: [], par: 3
    },
    {
      id: 2, world: 0, title: 'Left Turn Lane', size: 5,
      mission: 'Turn the corner and follow the path to the portal!',
      hint: 'Bolt must face up first. Tap LEFT, then GO 3 times.',
      start: { r: 4, c: 0 }, dir: 1, goal: { r: 1, c: 0 },
      stars: [{ r: 2, c: 0 }],
      rocks: [{ r: 4, c: 3 }, { r: 3, c: 3 }, { r: 2, c: 3 }, { r: 1, c: 3 }, { r: 0, c: 3 }, { r: 0, c: 1 }],
      water: [],
      allowed: ['F', 'L', 'R'], repeatMax: 1, initialRepeat: 1, preload: [], par: 4
    },
    {
      id: 3, world: 0, title: 'Zig Zag', size: 5,
      mission: 'Zig-zag through the meadow and collect both stars!',
      hint: 'Go 2, turn LEFT, go 2, turn RIGHT, then go 1.',
      start: { r: 4, c: 0 }, dir: 1, goal: { r: 2, c: 3 },
      stars: [{ r: 4, c: 2 }, { r: 2, c: 2 }],
      rocks: [{ r: 4, c: 3 }, { r: 4, c: 4 }, { r: 3, c: 0 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 1, c: 1 }, { r: 1, c: 4 }, { r: 0, c: 0 }, { r: 0, c: 3 }],
      water: [],
      allowed: ['F', 'L', 'R'], repeatMax: 1, initialRepeat: 1, preload: [], par: 7
    },
    {
      id: 4, world: 0, title: 'Star Garden', size: 5,
      mission: 'Collect both stars and finish at the portal!',
      hint: 'Go 2, turn LEFT, go 2, turn LEFT, go 2.',
      start: { r: 4, c: 0 }, dir: 1, goal: { r: 2, c: 0 },
      stars: [{ r: 4, c: 2 }, { r: 2, c: 2 }],
      rocks: [{ r: 4, c: 3 }, { r: 4, c: 4 }, { r: 3, c: 0 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 2, c: 4 }, { r: 1, c: 1 }, { r: 1, c: 4 }, { r: 0, c: 2 }, { r: 0, c: 4 }],
      water: [],
      allowed: ['F', 'L', 'R'], repeatMax: 1, initialRepeat: 1, preload: [], par: 8
    },
    {
      id: 5, world: 1, title: 'Loop Power', size: 5,
      mission: 'Use Repeat to zoom straight to the portal!',
      hint: 'Add ONE GO. Then tap + on Repeat until it says 4×. Press RUN!',
      start: { r: 4, c: 0 }, dir: 1, goal: { r: 4, c: 4 },
      stars: [{ r: 4, c: 1 }, { r: 4, c: 3 }],
      rocks: [{ r: 2, c: 0 }, { r: 2, c: 1 }, { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 2, c: 4 }, { r: 1, c: 1 }, { r: 1, c: 3 }, { r: 3, c: 2 }],
      water: [],
      allowed: ['F', 'L', 'R'], repeatMax: 5, initialRepeat: 1, preload: [], par: 1
    },
    {
      id: 6, world: 1, title: 'Star Square', size: 5,
      mission: 'Collect 3 stars around the square and come home!',
      hint: 'Build GO, GO, RIGHT. Put it in Repeat 4× and press RUN!',
      start: { r: 1, c: 1 }, dir: 1, goal: { r: 1, c: 1 },
      stars: [{ r: 1, c: 3 }, { r: 3, c: 3 }, { r: 3, c: 1 }],
      rocks: [{ r: 0, c: 0 }, { r: 0, c: 4 }, { r: 4, c: 0 }, { r: 4, c: 4 }],
      water: [{ r: 2, c: 2 }],
      allowed: ['F', 'L', 'R'], repeatMax: 5, initialRepeat: 1, preload: [], par: 3
    },
    {
      id: 7, world: 1, title: 'Stair Steps', size: 5,
      mission: 'Climb the stairs and grab both stars!',
      hint: 'Build GO, RIGHT, GO, LEFT. Repeat 3× and press RUN!',
      start: { r: 4, c: 0 }, dir: 0, goal: { r: 1, c: 3 },
      stars: [{ r: 3, c: 1 }, { r: 2, c: 2 }],
      rocks: [],
      water: [{ r: 4, c: 2 }, { r: 4, c: 3 }, { r: 3, c: 2 }, { r: 3, c: 3 }, { r: 2, c: 4 }, { r: 1, c: 0 }, { r: 0, c: 1 }, { r: 0, c: 3 }],
      allowed: ['F', 'L', 'R'], repeatMax: 5, initialRepeat: 1, preload: [], par: 4
    },
    {
      id: 8, world: 1, title: 'Lagoon Lap', size: 5,
      mission: 'Travel around the lagoon and collect 3 stars!',
      hint: 'Build GO, GO, GO, GO, RIGHT. Repeat 4× and press RUN!',
      start: { r: 0, c: 0 }, dir: 1, goal: { r: 0, c: 0 },
      stars: [{ r: 0, c: 4 }, { r: 4, c: 4 }, { r: 4, c: 0 }],
      rocks: [],
      water: [{ r: 1, c: 1 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 2, c: 1 }, { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 3, c: 1 }, { r: 3, c: 2 }, { r: 3, c: 3 }],
      allowed: ['F', 'L', 'R'], repeatMax: 5, initialRepeat: 1, preload: [], par: 5
    },
    {
      id: 9, world: 2, title: 'One Wrong Turn', size: 5,
      mission: 'This code has a bug! Fix it so Bolt reaches the portal.',
      hint: 'The last block turns Bolt the wrong way. Tap LEFT to remove it, then add GO twice.',
      start: { r: 4, c: 0 }, dir: 1, goal: { r: 4, c: 4 },
      stars: [{ r: 4, c: 2 }, { r: 4, c: 3 }],
      rocks: [{ r: 3, c: 0 }, { r: 3, c: 1 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 2, c: 1 }, { r: 2, c: 3 }, { r: 1, c: 2 }, { r: 1, c: 4 }],
      water: [],
      allowed: ['F', 'L', 'R'], repeatMax: 1, initialRepeat: 1, preload: ['F', 'F', 'L'], par: 4
    },
    {
      id: 10, world: 2, title: 'Oops, Wrong Way', size: 5,
      mission: 'Something is turned the wrong way. Find the bug and fix it!',
      hint: 'The last block turns Bolt away from the portal. Tap LEFT to remove it, then add GO.',
      start: { r: 4, c: 0 }, dir: 0, goal: { r: 2, c: 2 },
      stars: [{ r: 2, c: 1 }, { r: 2, c: 2 }],
      rocks: [{ r: 4, c: 1 }, { r: 3, c: 1 }, { r: 3, c: 2 }, { r: 1, c: 2 }, { r: 1, c: 3 }, { r: 0, c: 2 }, { r: 0, c: 4 }],
      water: [],
      allowed: ['F', 'L', 'R'], repeatMax: 1, initialRepeat: 1, preload: ['F', 'F', 'R', 'F', 'L'], par: 5
    },
    {
      id: 11, world: 2, title: 'Loop Bug', size: 5,
      mission: 'The loop repeats too many times! Fix it and run.',
      hint: 'Tap − on Repeat until it says 2×. Then press RUN!',
      start: { r: 4, c: 0 }, dir: 1, goal: { r: 4, c: 4 },
      stars: [{ r: 4, c: 1 }, { r: 4, c: 3 }],
      rocks: [{ r: 3, c: 0 }, { r: 3, c: 1 }, { r: 3, c: 2 }, { r: 3, c: 3 }, { r: 3, c: 4 }, { r: 2, c: 2 }],
      water: [],
      allowed: ['F', 'L', 'R'], repeatMax: 5, initialRepeat: 5, preload: ['F', 'F'], par: 2
    },
    {
      id: 12, world: 2, title: 'Final Bug Bash', size: 5,
      mission: 'Last bug! Fix the loop to collect all 3 stars and come home.',
      hint: 'A square needs RIGHT turns. Tap LEFT to remove it, add RIGHT, then press RUN!',
      start: { r: 1, c: 1 }, dir: 1, goal: { r: 1, c: 1 },
      stars: [{ r: 1, c: 3 }, { r: 3, c: 3 }, { r: 3, c: 1 }],
      rocks: [{ r: 0, c: 0 }, { r: 0, c: 4 }, { r: 4, c: 0 }, { r: 4, c: 4 }],
      water: [{ r: 2, c: 2 }],
      allowed: ['F', 'L', 'R'], repeatMax: 5, initialRepeat: 4, preload: ['F', 'F', 'L'], par: 3
    }
  ];

  function byId(id) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i];
    return null;
  }

  return { WORLDS: WORLDS, LEVELS: LEVELS, byId: byId };
});
