// Estonian messages for the browser's "please fill in this field" bubbles (order form and withdrawal form).
// Without this the browser shows them in its own language.
(function () {
  function message(el) {
    var v = el.validity;
    if (v.valueMissing) {
      if (el.type === 'checkbox') return 'Jätkamiseks palun nõustuge tingimustega.';
      if (el.type === 'radio') return 'Palun valige üks variant.';
      if (el.type === 'email') return 'Palun sisestage oma e-posti aadress.';
      return 'Palun täitke see väli.';
    }
    if (v.typeMismatch && el.type === 'email') return 'Palun sisestage korrektne e-posti aadress, nt nimi@näide.ee.';
    if (v.badInput) return 'Palun sisestage arv.';
    if (v.rangeUnderflow) return 'Väikseim kogus on ' + el.min + '.';
    if (v.rangeOverflow) return 'Suurim kogus on ' + el.max + '. Suurema tellimuse puhul kirjutage meile.';
    if (v.stepMismatch) return 'Palun sisestage täisarv.';
    if (v.tooShort || v.tooLong || v.patternMismatch) return 'Palun kontrollige sisestatud andmeid.';
    return '';
  }

  // Set the Estonian text just before the browser shows its bubble
  document.addEventListener('invalid', function (e) {
    var el = e.target;
    if (!el.setCustomValidity) return;
    el.setCustomValidity('');
    var text = message(el);
    if (text) el.setCustomValidity(text);
  }, true);

  // Clear it as soon as the visitor changes the field, so the browser checks it again
  function clear(e) {
    if (e.target.setCustomValidity) e.target.setCustomValidity('');
  }
  document.addEventListener('input', clear, true);
  document.addEventListener('change', clear, true);
})();
