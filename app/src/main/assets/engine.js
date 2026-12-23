/* CodeBot Adventure — pure game logic (no DOM). Shared by the app and Node tests. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CodeBotEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DIRS = [
    { dr: -1, dc: 0, name: 'N' },
    { dr: 0, dc: 1, name: 'E' },
    { dr: 1, dc: 0, name: 'S' },
    { dr: 0, dc: -1, name: 'W' }
  ];

  function keyOf(r, c) { return r + ',' + c; }

  function isBlocked(level, r, c) {
    var n = level.size || 5;
    if (r < 0 || c < 0 || r >= n || c >= n) return true;
    var rocks = level.rocks || [];
    for (var i = 0; i < rocks.length; i++) {
      if (rocks[i].r === r && rocks[i].c === c) return true;
    }
    var water = level.water || [];
    for (var j = 0; j < water.length; j++) {
      if (water[j].r === r && water[j].c === c) return true;
    }
    return false;
  }

  /**
   * Run a program. The whole program is repeated `repeatCount` times.
   * Bolt only wins when the program finishes without bumping, Bolt is on the
   * portal cell, and every star has been collected.
   */
  function simulate(level, program, repeatCount) {
    program = Array.isArray(program) ? program : [];
    repeatCount = Math.max(1, repeatCount | 0);
    var r = level.start.r;
    var c = level.start.c;
    var dir = level.dir;
    var stars = {};
    (level.stars || []).forEach(function (s) { stars[keyOf(s.r, s.c)] = s; });
    var collected = [];
    var events = [];
    var failed = null;
    var moves = 0;

    if (program.length === 0) {
      return {
        ok: false, reason: 'empty', events: [], moves: 0,
        final: { r: r, c: c, dir: dir }, collected: [], remaining: Object.keys(stars).length
      };
    }

    outer:
    for (var rep = 0; rep < repeatCount; rep++) {
      for (var i = 0; i < program.length; i++) {
        var cmd = program[i];
        if (cmd === 'L' || cmd === 'R') {
          var prev = dir;
          dir = (dir + (cmd === 'L' ? 3 : 1)) % 4;
          events.push({ type: 'turn', side: cmd, dir: dir, prevDir: prev, blockIndex: i, rep: rep });
        } else if (cmd === 'F') {
          var d = DIRS[dir];
          var nr = r + d.dr;
          var nc = c + d.dc;
          if (isBlocked(level, nr, nc)) {
            events.push({ type: 'bump', r: r, c: c, dir: dir, blockIndex: i, rep: rep });
            failed = { type: 'bump' };
            break outer;
          }
          r = nr;
          c = nc;
          moves++;
          var k = keyOf(r, c);
          var gotStar = null;
          if (stars[k]) {
            gotStar = k;
            delete stars[k];
            collected.push(k);
          }
          events.push({
            type: 'move', r: r, c: c, dir: dir, blockIndex: i, rep: rep,
            star: gotStar, allStars: Object.keys(stars).length === 0
          });
        }
      }
    }

    var remaining = Object.keys(stars).length;
    var onGoal = (r === level.goal.r && c === level.goal.c);
    var ok = false;
    var reason;
    if (failed) {
      reason = 'bump';
    } else if (onGoal && remaining === 0) {
      ok = true;
      reason = 'won';
    } else if (onGoal) {
      reason = 'missing-stars';
    } else {
      reason = 'not-at-goal';
    }

    return {
      ok: ok, reason: reason, events: events, moves: moves,
      final: { r: r, c: c, dir: dir }, collected: collected, remaining: remaining
    };
  }

  /** 1-3 stars: 3 for par, 2 within two extra blocks, 1 for any working solution. */
  function rate(blocks, par) {
    if (blocks <= par) return 3;
    if (blocks <= par + 2) return 2;
    return 1;
  }

  return {
    DIRS: DIRS, keyOf: keyOf, isBlocked: isBlocked,
    simulate: simulate, rate: rate
  };
});
