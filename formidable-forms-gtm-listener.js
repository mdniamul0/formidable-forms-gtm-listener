/* Formidable Forms listener by MD Niamul - mdniamul.com */
/* Free basic version for Formidable Forms (WordPress). Pushes one dataLayer
   event, formidable_form_submit, with form_id, form_key and page_path when a
   form is sent. AJAX forms: listens to Formidable's own frmFormComplete
   event (jQuery and native). Forms that reload the page: fires once when the
   Formidable success message shows after the reload. Never sends the
   visitor's answers. */
(function () {
  if (window.__mdnFormidableListener) return; // tag fired twice: keep one copy
  window.__mdnFormidableListener = true;
  window.dataLayer = window.dataLayer || [];

  var EVENT = 'formidable_form_submit';
  var last = {};
  function val(form, n) { var e = form && form.querySelector && form.querySelector('input[name="' + n + '"]'); return e ? String(e.value) : ''; }
  function push(id, key, method) {
    var now = new Date().getTime();
    if (last[id] && now - last[id] < 1500) return; // jQuery + native event for the same submit
    last[id] = now;
    window.dataLayer.push({ event: EVENT, form_id: id, form_key: key, submit_method: method, page_path: location.pathname });
  }
  function done(form) {
    if (!form || !form.querySelector) return;
    var id = val(form, 'form_id'), key = val(form, 'form_key') || String(form.id || '').replace(/^form_/, '');
    if (!id && !key) return;
    push(id, key, 'ajax');
  }

  // Native event (newer Formidable versions)
  document.addEventListener('frmFormComplete', function (e) { if (e && e.detail) done(e.detail.form || e.detail.object); });
  // jQuery event (all versions with AJAX submit)
  (function bind(tries) {
    var $ = window.jQuery;
    if (!$ || !$.fn || !$.fn.on) { if (tries < 300) setTimeout(function () { bind(tries + 1); }, 100); return; }
    $(document).on('frmFormComplete', function (e, form) { done(form && form.jquery ? form[0] : form); });
  })(0);

  // Page reload forms: the success message is on the page after the reload
  function reloadCheck() {
    var msgs = document.querySelectorAll('.frm_forms .frm_message');
    for (var i = 0; i < msgs.length; i++) {
      var box = msgs[i].closest('.frm_forms');
      var id = ((box && box.id || '').match(/^frm_form_(\d+)_container/) || [])[1] || '';
      if (!id) continue;
      var k = 'mdn_frm_' + id + '_' + location.pathname + location.search;
      try { if (sessionStorage.getItem(k)) continue; sessionStorage.setItem(k, '1'); } catch (e) {}
      push(id, '', 'page_reload');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', reloadCheck); else reloadCheck();
})();
