/* Anshu Road Carriers — site script (no dependencies) */
(function () {
  'use strict';

  // WhatsApp number in international format, digits only.
  var WHATSAPP_NUMBER = '918886344681';

  var doc = document;
  doc.documentElement.classList.add('js');

  /* ---------- Mobile menu ---------- */
  var header = doc.querySelector('.site-header');
  var toggle = doc.querySelector('.nav-toggle');

  function setMenu(open) {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (header && toggle) {
    toggle.addEventListener('click', function () {
      setMenu(!header.classList.contains('is-open'));
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    doc.addEventListener('click', function (e) {
      if (header.classList.contains('is-open') && !header.contains(e.target)) setMenu(false);
    });
  }

  /* ---------- Footer year ---------- */
  var year = String(new Date().getFullYear());
  Array.prototype.forEach.call(doc.querySelectorAll('[data-year]'), function (el) {
    el.textContent = year;
  });

  /* ---------- Prefill quote form from the home page quick quote ---------- */
  if ('URLSearchParams' in window) {
    var params = new URLSearchParams(window.location.search);
    ['from', 'to', 'type'].forEach(function (key) {
      var value = params.get(key);
      var field = doc.querySelector('form[data-prefill] [name="' + key + '"]');
      if (field && value) field.value = value.slice(0, 120);
    });
  }

  /* ---------- Quote forms → WhatsApp ---------- */
  Array.prototype.forEach.call(doc.querySelectorAll('form[data-whatsapp]'), setupForm);

  function setupForm(form) {
    var summary = form.querySelector('.error-summary');
    var summaryList = summary ? summary.querySelector('ul') : null;
    var success = form.querySelector('.form-success');
    var fields = Array.prototype.slice.call(form.querySelectorAll('[data-validate]'));

    fields.forEach(function (field) {
      field.addEventListener('blur', function () {
        // Validate on blur once the person has typed something, or to clear an existing error.
        if (field.value.trim() !== '' || field.getAttribute('aria-invalid') === 'true') validate(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errors = fields.map(validate).filter(Boolean);

      if (errors.length) {
        if (success) success.hidden = true;
        if (summary && summaryList) {
          summaryList.innerHTML = '';
          errors.forEach(function (err) {
            var li = doc.createElement('li');
            var a = doc.createElement('a');
            a.href = '#' + err.id;
            a.textContent = err.message;
            a.addEventListener('click', function (ev) {
              ev.preventDefault();
              doc.getElementById(err.id).focus();
            });
            li.appendChild(a);
            summaryList.appendChild(li);
          });
          summary.hidden = false;
          summary.focus();
        } else {
          doc.getElementById(errors[0].id).focus();
        }
        return;
      }

      if (summary) summary.hidden = true;

      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(buildMessage(form));
      // 'noopener' as a window feature makes window.open return null even when the tab opens,
      // which sent this page to WhatsApp as well. Cut the opener by hand instead.
      var win = window.open(url, '_blank');
      if (win) win.opener = null;
      else window.location.href = url; // popup blocked


      if (success) {
        success.hidden = false;
        success.focus();
      }
    });
  }

  function validate(field) {
    var value = field.value.trim();
    var label = field.getAttribute('data-label') || 'this field';
    var message = '';

    if (field.required && value === '') {
      message = 'Enter ' + label;
    } else if (field.type === 'tel' && value !== '') {
      var digits = value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) {
        message = 'Enter a phone number with at least 10 digits, like 98765 43210';
      }
    }

    var errorEl = doc.getElementById(field.id + '-error');
    if (errorEl) errorEl.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');

    return message ? { id: field.id, message: message } : null;
  }

  function buildMessage(form) {
    var lines = ['Hello Anshu Road Carriers, I would like a quote for a load.', ''];
    Array.prototype.forEach.call(form.querySelectorAll('[data-msg]'), function (field) {
      var value = field.value.trim();
      if (value) lines.push(field.getAttribute('data-msg') + ': ' + value);
    });
    return lines.join('\n');
  }
})();
