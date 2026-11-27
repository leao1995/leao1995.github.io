// Tag filter for the Publications page.
(function () {
  var buttons = document.querySelectorAll('.filter');
  var pubs = document.querySelectorAll('.pub-year .pub');
  var years = document.querySelectorAll('.pub-year');

  function apply(filter) {
    pubs.forEach(function (li) {
      var tags = (li.dataset.tags || '').split(' ');
      li.hidden = !(filter === 'all' || tags.indexOf(filter) !== -1);
    });
    years.forEach(function (sec) {
      sec.hidden = !sec.querySelector('.pub:not([hidden])');
    });
    buttons.forEach(function (b) {
      b.classList.toggle('active', b.dataset.filter === filter);
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.dataset.filter);
      history.replaceState(null, '', b.dataset.filter === 'all' ? location.pathname : '#' + b.dataset.filter);
    });
  });

  var initial = location.hash.slice(1);
  if (initial && document.querySelector('.filter[data-filter="' + initial + '"]')) apply(initial);
})();
