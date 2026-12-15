// Project gallery filter
document.querySelectorAll('.filters button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var cat = btn.dataset.cat;
    document.querySelectorAll('.filters button').forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    document.querySelectorAll('.gallery figure').forEach(function (f) {
      f.hidden = !(cat === 'All' || f.dataset.cat === cat);
    });
  });
});

// Quote form: opens the visitor's email app with their details filled in
var form = document.getElementById('quote-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var body = 'Name: ' + d.get('name') + '\nPhone: ' + d.get('phone') + '\nSuburb: ' + d.get('suburb') +
      '\nService: ' + d.get('service') + '\n\n' + d.get('msg');
    window.location.href = 'mailto:brich2030@outlook.com.au?subject=' +
      encodeURIComponent('Quote request - ' + d.get('service')) + '&body=' + encodeURIComponent(body);
  });
}
