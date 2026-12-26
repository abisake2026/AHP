(function(){
  // Team carousel sliding behavior (extracted from inline script)
  const track = document.getElementById('tslTrack');
  const prev = document.getElementById('tslPrev');
  const next = document.getElementById('tslNext');
  if(!track || !prev || !next) return;
  const gap = 20;
  function visibleCount(){
    if(window.innerWidth <= 600) return 1;
    if(window.innerWidth <= 900) return 2;
    return 3;
  }
  let idx = 0;
  function updateBounds(){
    const maxIdx = Math.max(0, track.children.length - visibleCount());
    if(idx > maxIdx) idx = maxIdx;
  }
  function scrollToIndex(){
    const card = track.querySelector('.tsl-card');
    if(!card) return;
    const cardWidth = card.getBoundingClientRect().width;
    const scrollAmount = idx * (cardWidth + gap);
    track.scrollTo({ left: scrollAmount, behavior: 'smooth' });
  }
  prev.addEventListener('click', ()=>{ idx = Math.max(0, idx - 1); scrollToIndex(); });
  next.addEventListener('click', ()=>{ updateBounds(); idx = Math.min(track.children.length - visibleCount(), idx + 1); scrollToIndex(); });
  window.addEventListener('resize', ()=>{ updateBounds(); scrollToIndex(); });
})();
