// Videos: play while on screen, click to pause, speaker button to mute.
document.querySelectorAll('video').forEach(function(v){
  v.muted=true;
  if(v.hasAttribute('data-auto')&&'IntersectionObserver'in window)
    new IntersectionObserver(function(e){e.forEach(function(x){
      if(x.isIntersecting&&!v.dataset.stopped){var p=v.play();p&&p.catch(function(){})}else v.pause()})},{threshold:.1}).observe(v);
});
document.querySelectorAll('.wixui-video-box').forEach(function(b){
  var v=b.querySelector('video');if(!v)return;
  function sync(){b.toggleAttribute('data-playing',!v.paused);b.setAttribute('data-has-play','');b.setAttribute('data-audio',v.muted?'off':'on')}
  v.addEventListener('play',sync);v.addEventListener('pause',sync);v.addEventListener('volumechange',sync);
  b.addEventListener('click',function(e){
    var m=e.target.closest('button,[aria-label=Mute],[data-testid=vb-audio]');
    if(m){v.muted=!v.muted;return}
    if(v.paused){delete v.dataset.stopped;v.play()}else{v.dataset.stopped=1;v.pause()}
  });
});
// Slideshows: photo galleries fade on a timer (or on click); the others use their arrows and dots.
document.querySelectorAll('[data-slides]').forEach(function(g){
  var s=g.querySelectorAll('.sl'),n=0,t;if(s.length<2)return;
  var dots=[].slice.call(g.querySelectorAll('nav li'));
  function go(k){k=(k+s.length)%s.length;s[n].classList.remove('on');s[k].classList.add('on');
    if(dots.length){var a=dots[n]&&dots[n].firstElementChild,b=dots[k]&&dots[k].firstElementChild;if(a&&b){a.classList.remove('JPnvZO');b.classList.add('JPnvZO')}}
    n=k}
  if(g.dataset.slides==='fade'){
    var run=function(){clearInterval(t);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(function(){go(n+1)},4000)};
    g.addEventListener('click',function(){go(n+1);run()});run();
  }else{
    g.querySelector('[data-testid=prevButton]').onclick=function(){go(n-1)};
    g.querySelector('[data-testid=nextButton]').onclick=function(){go(n+1)};
    dots.forEach(function(d,i){d.addEventListener('click',function(e){e.preventDefault();go(i)})});
  }
});
