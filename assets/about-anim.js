
// Simple reveal on scroll for volunteer cards
document.addEventListener('DOMContentLoaded', function(){
  const cards = document.querySelectorAll('.vol-card');
  if('IntersectionObserver' in window){
    let io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, {threshold:0.18});
    cards.forEach(c=>io.observe(c));
  } else {
    // fallback: add visible immediately
    cards.forEach(c=>c.classList.add('visible'));
  }
});
