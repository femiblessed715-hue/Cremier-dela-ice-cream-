/*
 * KOFEBD Global Resources — site interactions
 * Plain vanilla JavaScript, no dependencies.
 * Loaded by index.html with: <script src="script.js" defer></script>
 */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '2347039493653';

  /* ---------------------------------------------------------------------
   * 1. Mobile navigation
   * ------------------------------------------------------------------- */
  var menu = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav-links');

  function setMenu(open) {
    if (!menu || !nav) return;
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (menu && nav) {
    menu.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menu.focus();
      }
    });
  }

  /* ---------------------------------------------------------------------
   * 2. Footer year
   * ------------------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------------------
   * 3. Machine slider
   * ------------------------------------------------------------------- */
  var slides = [].slice.call(document.querySelectorAll('.machine-slide'));
  var dots = [].slice.call(document.querySelectorAll('[data-machine-dot]'));
  var counter = document.getElementById('machineCounter');
  var currentSlide = 0;

  function showMachine(index) {
    if (!slides.length) return;
    currentSlide = ((index % slides.length) + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      var isActive = i === currentSlide;
      slide.classList.toggle('active', isActive);
      slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    dots.forEach(function (dot, i) {
      var isActive = i === currentSlide;
      dot.classList.toggle('active', isActive);
      if (isActive) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    if (counter) counter.textContent = (currentSlide + 1) + ' / ' + slides.length;
  }

  function changeMachine(step) {
    showMachine(currentSlide + step);
  }

  var prevButton = document.querySelector('[data-machine-prev]');
  var nextButton = document.querySelector('[data-machine-next]');

  if (prevButton) {
    prevButton.addEventListener('click', function () {
      changeMachine(-1);
    });
  }

  if (nextButton) {
    nextButton.addEventListener('click', function () {
      changeMachine(1);
    });
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      showMachine(i);
    });
  });

  if (slides.length) showMachine(0);

  /* Kept for backwards compatibility with any page still calling them. */
  window.showMachine = showMachine;
  window.changeMachine = changeMachine;

  /* ---------------------------------------------------------------------
   * 4. Enquiry form -> WhatsApp
   * Validates the fields, then opens WhatsApp with a ready-to-send message.
   * Nothing is reported as sent: the visitor still has to press send
   * inside WhatsApp. If a popup is blocked a visible fallback link is used.
   * ------------------------------------------------------------------- */
  var form = document.querySelector('[data-enquiry-form]');

  if (form) {
    var status = document.getElementById('enquiryStatus');
    var fallback = document.getElementById('whatsappFallback');
    var fields = [
      { key: 'name', el: document.getElementById('name'), error: document.getElementById('name-error') },
      { key: 'phone', el: document.getElementById('phone'), error: document.getElementById('phone-error') },
      { key: 'interest', el: document.getElementById('interest'), error: document.getElementById('interest-error') },
      { key: 'message', el: document.getElementById('message'), error: document.getElementById('message-error') }
    ];

    function findField(key) {
      for (var i = 0; i < fields.length; i++) {
        if (fields[i].key === key) return fields[i];
      }
      return null;
    }

    function setFieldError(key, message) {
      var field = findField(key);
      if (!field || !field.el) return;

      if (message) {
        field.el.setAttribute('aria-invalid', 'true');
        if (field.error) {
          field.error.textContent = message;
          field.error.hidden = false;
        }
      } else {
        field.el.removeAttribute('aria-invalid');
        if (field.error) {
          field.error.textContent = '';
          field.error.hidden = true;
        }
      }
    }

    function digitsOnly(value) {
      return value.replace(/[^0-9]/g, '');
    }

    function validate() {
      var invalid = [];
      var nameValue = document.getElementById('name').value.trim();
      var phoneValue = document.getElementById('phone').value.trim();
      var interestValue = document.getElementById('interest').value;
      var messageValue = document.getElementById('message').value.trim();
      var phoneDigits = digitsOnly(phoneValue);

      if (nameValue.length < 2) {
        setFieldError('name', 'Please enter your name.');
        invalid.push('name');
      } else {
        setFieldError('name', '');
      }

      if (phoneDigits.length < 10 || phoneDigits.length > 14) {
        setFieldError('phone', 'Please enter a valid phone number, e.g. 0703 949 3653.');
        invalid.push('phone');
      } else {
        setFieldError('phone', '');
      }

      if (!interestValue) {
        setFieldError('interest', 'Please choose what you are interested in.');
        invalid.push('interest');
      } else {
        setFieldError('interest', '');
      }

      if (messageValue.length < 5) {
        setFieldError('message', 'Please tell us a little more about your enquiry.');
        invalid.push('message');
      } else {
        setFieldError('message', '');
      }

      return invalid;
    }

    function buildWhatsAppUrl() {
      var lines = [
        'Hello KOFEBD Global Resources,',
        '',
        'Name: ' + document.getElementById('name').value.trim(),
        'Phone: ' + document.getElementById('phone').value.trim(),
        'Interest: ' + document.getElementById('interest').value,
        'Message: ' + document.getElementById('message').value.trim()
      ];

      return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    }

    fields.forEach(function (field) {
      if (!field.el) return;
      field.el.addEventListener('input', function () {
        setFieldError(field.key, '');
      });
      field.el.addEventListener('change', function () {
        setFieldError(field.key, '');
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (status) {
        status.hidden = true;
        status.textContent = '';
      }
      if (fallback) fallback.hidden = true;

      var invalid = validate();

      if (invalid.length) {
        if (status) {
          status.textContent = 'Please correct the highlighted field(s) and try again.';
          status.hidden = false;
        }
        var first = findField(invalid[0]);
        if (first && first.el) first.el.focus();
        return;
      }

      var url = buildWhatsAppUrl();

      if (fallback) {
        fallback.href = url;
        fallback.hidden = false;
      }

      if (status) {
        status.textContent =
          'Opening WhatsApp in a new tab with your enquiry ready to send. ' +
          'Nothing is sent until you press send inside WhatsApp.';
        status.hidden = false;
      }

      var opened = window.open(url, '_blank');
      if (opened) {
        try {
          opened.opener = null;
        } catch (err) {
          /* ignore */
        }
      } else if (status) {
        status.textContent =
          'Your browser blocked the WhatsApp window. Tap the button below to ' +
          'open WhatsApp with your enquiry ready to send.';
      }
    });
  }
})();
