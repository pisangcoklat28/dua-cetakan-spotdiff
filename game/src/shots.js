// Panggung screenshot dossier: temuan sungguhan lewat jalur logika yang sama,
// lalu skor/waktu tampilan diatur dan umpan balik klik terakhir dihapus.
export function stageShot(world, name, now) {
  if (name === 'title') { world.phase = 'title'; return true; }
  if (name === 'play') {
    world.start(); world.loadOrder(1); world.phase = 'play';
    findFirst(world, 3, now);
    world.timeLeft = 74;
    return true;
  }
  if (name === 'hint') {
    world.start(); world.loadOrder(2); world.phase = 'play';
    findFirst(world, 2, now);
    world.hint(now);
    world.timeLeft = 58;
    return true;
  }
  if (name === 'complete') {
    world.start(); world.loadOrder(0); world.phase = 'play';
    findFirst(world, world.diffs.length, now); // memicu orderDone + bonus
    world.timeLeft = 41;
    return true;
  }
  return false;
}
function findFirst(world, n, now) {
  for (let i = 0; i < n; i++) {
    const d = world.diffs.find(x => !x.found);
    if (d) world.click(d.x, d.y, now);
  }
  world.missMarks = [];
  world.drainEvents();
}
