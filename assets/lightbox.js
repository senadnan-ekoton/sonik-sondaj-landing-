(function(){
  var overlay, imgEl, counterEl, group = [], index = 0;

  function build(){
    overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML =
      '<div class="lightbox-close" data-action="close">&times;</div>' +
      '<div class="lightbox-nav lightbox-prev" data-action="prev">&#8249;</div>' +
      '<img src="" alt="">' +
      '<div class="lightbox-nav lightbox-next" data-action="next">&#8250;</div>' +
      '<div class="lightbox-counter"></div>';
    document.body.appendChild(overlay);
    imgEl = overlay.querySelector('img');
    counterEl = overlay.querySelector('.lightbox-counter');

    overlay.addEventListener('click', function(e){
      var action = e.target.getAttribute('data-action');
      if (e.target === overlay || action === 'close') close();
      else if (action === 'prev') show(index - 1);
      else if (action === 'next') show(index + 1);
    });

    document.addEventListener('keydown', function(e){
      if (!overlay.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
  }

  function show(i){
    if (!group.length) return;
    index = (i + group.length) % group.length;
    imgEl.src = group[index].getAttribute('data-lightbox-src') || group[index].src;
    imgEl.alt = group[index].alt || '';
    counterEl.textContent = (index + 1) + ' / ' + group.length;
    counterEl.style.display = group.length > 1 ? 'block' : 'none';
    overlay.querySelectorAll('.lightbox-nav').forEach(function(n){
      n.style.display = group.length > 1 ? 'flex' : 'none';
    });
  }

  function open(clicked){
    var groupName = clicked.getAttribute('data-lightbox');
    group = Array.prototype.slice.call(
      document.querySelectorAll('[data-lightbox="' + groupName + '"]')
    );
    var i = group.indexOf(clicked);
    overlay.classList.add('open');
    show(i < 0 ? 0 : i);
  }

  function close(){
    overlay.classList.remove('open');
  }

  document.addEventListener('DOMContentLoaded', function(){
    build();
    document.querySelectorAll('[data-lightbox]').forEach(function(el){
      el.addEventListener('click', function(e){
        e.preventDefault();
        open(el);
      });
    });
  });
})();
