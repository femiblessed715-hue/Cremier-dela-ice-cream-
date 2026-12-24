/*
 * KOFEBD Global Resources — site interactions
 * Plain vanilla JavaScript, no dependencies.
 * Loaded by index.html with: <script src="script.js" defer></script>
 */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '2347039493653';

  /* ---------------------------------------------------------------------
   * 0. Analytics foundation (Google Analytics 4) — DISABLED BY DEFAULT
   *
   * GA4 stays completely off until all three conditions are met:
   *   1. GA4_MEASUREMENT_ID contains a valid measurement ID (G-XXXXXXXXXX).
   *   2. ANALYTICS_PRIVACY_NOTICE_APPROVED is true after the owner approves
   *      and publishes the privacy notice and consent wording.
   *   3. The visitor has explicitly opted in through the consent mechanism.
   *
   * Explicit opt-in is required. A visitor who has not accepted analytics
   * receives no Google script, no GA cookies and no analytics requests.
   * Withdrawal immediately stops this page's analytics, revokes Google
   * consent, removes the loaded GA4 script and clears GA cookies. The
   * choice is remembered in localStorage as only "granted" or "denied"
   * (never personal data). No Google Tag Manager container is used.
   * ------------------------------------------------------------------- */
  var GA4_MEASUREMENT_ID = '';
  var GA4_ID_PATTERN = /^G-[A-Z0-9]{4,16}$/;
  var ANALYTICS_PRIVACY_NOTICE_APPROVED = false;
  var ANALYTICS_CONSENT_KEY = 'kofebd_analytics_consent_v1';
  var analyticsEnabled = false;
  var analyticsScript = null;
  var analyticsConsent = 'undecided';

  var ANALYTICS_EVENTS = {
    enquiry_cta_click: true,
    office_directions_click: true,
    enquiry_validation_failed: true,
    whatsapp_intent_prepared: true
  };

  /* Only fixed categories and non-identifying values are allowed. Form
     field values and visitor-entered enquiry details are never accepted. */
  var ANALYTICS_PARAM_RULES = {
    cta_type: ['whatsapp', 'phone', 'email', 'enquiry_form'],
    cta_position: ['cta_band', 'in_page'],
    office: ['abuja-head-office', 'enugu-regional-office'],
    enquiry_type: ['contact_form', 'wholesale_form'],
    invalid_fields: /^[A-Za-z_]+(,[A-Za-z_]+)*$/,
    page_path: /^\/[A-Za-z0-9._\/-]*$/
  };

  function analyticsConfigured() {
    return (
      ANALYTICS_PRIVACY_NOTICE_APPROVED === true &&
      !!GA4_MEASUREMENT_ID &&
      GA4_ID_PATTERN.test(GA4_MEASUREMENT_ID)
    );
  }

  function readConsent() {
    if (analyticsConsent === 'granted' || analyticsConsent === 'denied') {
      return analyticsConsent;
    }
    try {
      var stored = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
      if (stored === 'granted' || stored === 'denied') {
        analyticsConsent = stored;
      }
    } catch (err) {
      /* Storage can be unavailable; the default remains undecided. */
    }
    return analyticsConsent;
  }

  function storeConsent(value) {
    analyticsConsent = value;
    try {
      window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
    } catch (err) {
      /* The in-memory choice still applies for this page. */
    }
  }

  function expireAnalyticsCookie(name, domain) {
    document.cookie =
      name +
      '=; Max-Age=0; path=/' +
      (domain ? '; domain=' + domain : '') +
      '; SameSite=Lax';
  }

  function clearAnalyticsCookies() {
    try {
      var cookieParts = document.cookie ? document.cookie.split('; ') : [];
      var domains = ['', window.location.hostname, '.' + window.location.hostname];
      if (window.location.hostname !== 'www.kofebd.com') {
        domains.push('www.kofebd.com', '.kofebd.com');
      }
      cookieParts.forEach(function (part) {
        var cookieName = part.split('=')[0];
        if (cookieName !== '_ga' && cookieName.indexOf('_ga_') !== 0) return;
        domains.forEach(function (domain) {
          expireAnalyticsCookie(cookieName, domain);
        });
      });
    } catch (err) {
      /* Cookie access can be restricted; revocation still disables GA. */
    }
  }

  function revokeAnalytics() {
    analyticsEnabled = false;
    if (GA4_MEASUREMENT_ID) {
      window['ga-disable-' + GA4_MEASUREMENT_ID] = true;
    }
    if (typeof window.gtag === 'function') {
      try {
        window.gtag('consent', 'update', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied'
        });
      } catch (err) {
        /* ignore */
      }
    }
    if (analyticsScript && analyticsScript.parentNode) {
      analyticsScript.parentNode.removeChild(analyticsScript);
    }
    analyticsScript = null;
    window.gtag = function () {};
    window.dataLayer = [];
    clearAnalyticsCookies();
  }

  function initAnalytics() {
    if (!analyticsConfigured()) return;
    var consent = readConsent();
    if (consent !== 'granted') {
      if (consent === 'denied') {
        window['ga-disable-' + GA4_MEASUREMENT_ID] = true;
      }
      return;
    }
    if (analyticsEnabled) return;
    try {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window['ga-disable-' + GA4_MEASUREMENT_ID] = false;
      window.gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      window.gtag('js', new Date());
      window.gtag('config', GA4_MEASUREMENT_ID, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
      var gtagScript = document.createElement('script');
      gtagScript.async = true;
      gtagScript.setAttribute('data-kofebd-analytics', 'ga4');
      gtagScript.src =
        'https://www.googletagmanager.com/gtag/js?id=' +
        encodeURIComponent(GA4_MEASUREMENT_ID);
      document.head.appendChild(gtagScript);
      analyticsScript = gtagScript;
      analyticsEnabled = true;
    } catch (err) {
      analyticsEnabled = false;
    }
  }

  function sanitisePagePath() {
    var path = window.location.pathname || '/';
    path = path.replace(/[^A-Za-z0-9._\/-]/g, '');
    if (!path || path.charAt(0) !== '/') path = '/' + path;
    return path.slice(0, 120);
  }

  function sanitiseAnalyticsParams(params) {
    if (!params || typeof params !== 'object') return {};
    var clean = {};
    Object.keys(params).forEach(function (key) {
      if (!Object.prototype.hasOwnProperty.call(ANALYTICS_PARAM_RULES, key)) return;
      var value = params[key];
      if (typeof value !== 'string') return;
      var rule = ANALYTICS_PARAM_RULES[key];
      if (rule instanceof RegExp) {
        if (rule.test(value)) clean[key] = value;
      } else if (rule.indexOf(value) !== -1) {
        clean[key] = value;
      }
    });
    if (Object.prototype.hasOwnProperty.call(clean, 'page_path')) {
      clean.page_path = sanitisePagePath();
    }
    return clean;
  }

  function trackEvent(name, params) {
    if (
      !analyticsEnabled ||
      readConsent() !== 'granted' ||
      !Object.prototype.hasOwnProperty.call(ANALYTICS_EVENTS, name) ||
      typeof window.gtag !== 'function'
    ) {
      return;
    }
    window.gtag('event', name, sanitiseAnalyticsParams(params));
  }

  function ctaPosition(link) {
    return link && link.closest && link.closest('.page-cta-band')
      ? 'cta_band'
      : 'in_page';
  }

  window.KOFEBDConsent = Object.freeze({
    getConsent: function () {
      return readConsent();
    },
    analyticsConfigured: analyticsConfigured,
    analyticsActive: function () {
      return analyticsEnabled;
    },
    grant: function () {
      if (!analyticsConfigured()) return false;
      storeConsent('granted');
      window['ga-disable-' + GA4_MEASUREMENT_ID] = false;
      initAnalytics();
      return analyticsEnabled;
    },
    withdraw: function () {
      storeConsent('denied');
      revokeAnalytics();
      return true;
    }
  });

  window.addEventListener('storage', function (event) {
    if (event.key !== ANALYTICS_CONSENT_KEY) return;
    analyticsConsent =
      event.newValue === 'granted' || event.newValue === 'denied'
        ? event.newValue
        : 'undecided';
    if (analyticsConsent === 'granted') {
      initAnalytics();
    } else {
      revokeAnalytics();
    }
  });

  initAnalytics();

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
    if (!open) closeGroups();
  }

  function closeGroups(except) {
    if (!nav) return;
    nav.querySelectorAll('.nav-group.open').forEach(function (group) {
      if (group === except) return;
      group.classList.remove('open');
      var button = group.querySelector('.nav-more');
      if (button) button.setAttribute('aria-expanded', 'false');
    });
  }

  if (menu && nav) {
    menu.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });

    nav.querySelectorAll('.nav-more').forEach(function (button) {
      button.addEventListener('click', function () {
        var group = button.closest('.nav-group');
        if (!group) return;
        var willOpen = !group.classList.contains('open');
        closeGroups(group);
        group.classList.toggle('open', willOpen);
        button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (!event.target.closest || !event.target.closest('.nav-group')) {
        closeGroups();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && (nav.classList.contains('open') || nav.querySelector('.nav-group.open'))) {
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

    /* Allow-listed preselection from links such as contact.html?interest=...
       Only values that already exist as an <option> are accepted, so nothing
       typed by a visitor can be injected into the form. */
    if ('URLSearchParams' in window) {
      var enquiryQuery = new URLSearchParams(window.location.search);
      var requestedInterest = enquiryQuery.get('interest');
      var interestField = document.getElementById('interest');
      if (requestedInterest && interestField) {
        for (var o = 0; o < interestField.options.length; o++) {
          if (interestField.options[o].value === requestedInterest) {
            interestField.value = requestedInterest;
            break;
          }
        }
      }
    }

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
        trackEvent('enquiry_validation_failed', {
          enquiry_type: 'contact_form',
          invalid_fields: invalid.join(',')
        });
        if (status) {
          status.textContent = 'Please correct the highlighted field(s) and try again.';
          status.hidden = false;
        }
        var first = findField(invalid[0]);
        if (first && first.el) first.el.focus();
        return;
      }

      var url = buildWhatsAppUrl();

      trackEvent('whatsapp_intent_prepared', {
        enquiry_type: 'contact_form'
      });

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

    /* Progressive protection: the markup starts with a disabled fieldset and a
       visible JavaScript-required notice. They are released only now, after
       every field handler and the submit handler above were attached. If any
       required control is missing, or script.js fails before this point, the
       controls stay disabled and the notice stays visible. */
    var fieldset = form.querySelector('[data-form-fieldset]');
    var notice = form.querySelector('[data-form-js-notice]');
    var fieldsReady = true;
    for (var f = 0; f < fields.length; f++) {
      if (!fields[f].el || !fields[f].error) fieldsReady = false;
    }
    if (fieldsReady && status && fallback && fieldset && notice) {
      fieldset.disabled = false;
      notice.hidden = true;
    }
  }

  /* ---------------------------------------------------------------------
   * 5. Wholesale enquiry form -> WhatsApp
   * Keeps customer details out of the URL and never reports a message as
   * sent before the visitor presses send inside WhatsApp.
   * ------------------------------------------------------------------- */
  var wholesaleForm = document.querySelector('[data-wholesale-form]');

  if (wholesaleForm) {
    var wholesaleStatus = document.getElementById('wholesaleStatus');
    var wholesaleFallback = document.getElementById('wholesaleFallback');
    var wholesaleFields = [
      { key: 'customerName', el: document.getElementById('customerName'), error: document.getElementById('customerName-error') },
      { key: 'businessName', el: document.getElementById('businessName'), error: document.getElementById('businessName-error') },
      { key: 'phone', el: document.getElementById('wphone'), error: document.getElementById('wphone-error') },
      { key: 'state', el: document.getElementById('state'), error: document.getElementById('state-error') },
      { key: 'product', el: document.getElementById('product'), error: document.getElementById('product-error') },
      { key: 'quantity', el: document.getElementById('quantity'), error: document.getElementById('quantity-error') },
      { key: 'notes', el: document.getElementById('notes'), error: document.getElementById('notes-error') }
    ];

    function findWholesaleField(key) {
      for (var i = 0; i < wholesaleFields.length; i++) {
        if (wholesaleFields[i].key === key) return wholesaleFields[i];
      }
      return null;
    }

    function setWholesaleError(key, message) {
      var field = findWholesaleField(key);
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

    function wholesaleDigits(value) {
      return value.replace(/[^0-9]/g, '');
    }

    function validateWholesale() {
      var invalid = [];
      var nameValue = document.getElementById('customerName').value.trim();
      var phoneValue = document.getElementById('wphone').value.trim();
      var stateValue = document.getElementById('state').value;
      var productValue = document.getElementById('product').value;
      var quantityValue = document.getElementById('quantity').value.trim();
      var phoneDigits = wholesaleDigits(phoneValue);

      if (nameValue.length < 2) {
        setWholesaleError('customerName', 'Please enter your name.');
        invalid.push('customerName');
      } else {
        setWholesaleError('customerName', '');
      }

      if (phoneDigits.length < 10 || phoneDigits.length > 14) {
        setWholesaleError('phone', 'Please enter a valid phone number, e.g. 0703 949 3653.');
        invalid.push('phone');
      } else {
        setWholesaleError('phone', '');
      }

      if (!stateValue) {
        setWholesaleError('state', 'Please choose the state for delivery.');
        invalid.push('state');
      } else {
        setWholesaleError('state', '');
      }

      if (!productValue) {
        setWholesaleError('product', 'Please choose a product or service.');
        invalid.push('product');
      } else {
        setWholesaleError('product', '');
      }

      if (quantityValue.length < 1) {
        setWholesaleError('quantity', 'Please enter the quantity you need.');
        invalid.push('quantity');
      } else {
        setWholesaleError('quantity', '');
      }

      return invalid;
    }

    function buildWholesaleWhatsAppUrl() {
      var business = document.getElementById('businessName').value.trim();
      var notes = document.getElementById('notes').value.trim();
      var productSelect = document.getElementById('product');
      var productLabel = productSelect.options[productSelect.selectedIndex]
        ? productSelect.options[productSelect.selectedIndex].text
        : productSelect.value;
      var lines = [
        'Hello KOFEBD Global Resources,',
        '',
        'Wholesale enquiry',
        'Name: ' + document.getElementById('customerName').value.trim(),
        'Phone: ' + document.getElementById('wphone').value.trim(),
        'Delivery state: ' + document.getElementById('state').value,
        'Product: ' + productLabel,
        'Quantity: ' + document.getElementById('quantity').value.trim()
      ];

      if (business) lines.push('Business: ' + business);
      if (notes) lines.push('Notes: ' + notes);

      return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    }

    if ('URLSearchParams' in window) {
      var query = new URLSearchParams(window.location.search);
      var requestedProduct = query.get('product');
      var productField = document.getElementById('product');
      if (requestedProduct && productField) {
        for (var p = 0; p < productField.options.length; p++) {
          if (productField.options[p].value === requestedProduct) {
            productField.value = requestedProduct;
            break;
          }
        }
      }
    }

    wholesaleFields.forEach(function (field) {
      if (!field.el) return;
      field.el.addEventListener('input', function () {
        setWholesaleError(field.key, '');
      });
      field.el.addEventListener('change', function () {
        setWholesaleError(field.key, '');
      });
    });

    wholesaleForm.addEventListener('submit', function (event) {
      event.preventDefault();

      if (wholesaleStatus) {
        wholesaleStatus.hidden = true;
        wholesaleStatus.textContent = '';
      }
      if (wholesaleFallback) wholesaleFallback.hidden = true;

      var invalid = validateWholesale();

      if (invalid.length) {
        trackEvent('enquiry_validation_failed', {
          enquiry_type: 'wholesale_form',
          invalid_fields: invalid.join(',')
        });
        if (wholesaleStatus) {
          wholesaleStatus.textContent = 'Please correct the highlighted field(s) and try again.';
          wholesaleStatus.hidden = false;
        }
        var first = findWholesaleField(invalid[0]);
        if (first && first.el) first.el.focus();
        return;
      }

      var url = buildWholesaleWhatsAppUrl();

      trackEvent('whatsapp_intent_prepared', {
        enquiry_type: 'wholesale_form'
      });

      if (wholesaleFallback) {
        wholesaleFallback.href = url;
        wholesaleFallback.hidden = false;
      }

      if (wholesaleStatus) {
        wholesaleStatus.textContent =
          'Opening WhatsApp in a new tab with your wholesale enquiry ready to send. ' +
          'Nothing is sent until you press send inside WhatsApp.';
        wholesaleStatus.hidden = false;
      }

      var opened = window.open(url, '_blank');
      if (opened) {
        try {
          opened.opener = null;
        } catch (err) {
          /* ignore */
        }
      } else if (wholesaleStatus) {
        wholesaleStatus.textContent =
          'Your browser blocked the WhatsApp window. Tap the button below to ' +
          'open WhatsApp with your wholesale enquiry ready to send.';
      }
    });

    /* Progressive protection: enable the wholesale controls and hide the
       JavaScript-required notice only after all handlers above were attached. */
    var wholesaleFieldset = wholesaleForm.querySelector('[data-form-fieldset]');
    var wholesaleNotice = wholesaleForm.querySelector('[data-form-js-notice]');
    var wholesaleFieldsReady = true;
    for (var wf = 0; wf < wholesaleFields.length; wf++) {
      if (!wholesaleFields[wf].el || !wholesaleFields[wf].error) wholesaleFieldsReady = false;
    }
    if (wholesaleFieldsReady && wholesaleStatus && wholesaleFallback && wholesaleFieldset && wholesaleNotice) {
      wholesaleFieldset.disabled = false;
      wholesaleNotice.hidden = true;
    }
  }

  /* ---------------------------------------------------------------------
   * 6. Enquiry call-to-action click intent (analytics only, no PII)
   * One delegated listener covers every WhatsApp, call, email and
   * preselected enquiry link on every page. Nothing fires unless GA4 has
   * been enabled with a valid measurement ID.
   * ------------------------------------------------------------------- */
  document.addEventListener('click', function (event) {
    if (!analyticsEnabled) return;
    var link =
      event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!link) return;

    var office = link.getAttribute('data-office-directions');
    if (office) {
      trackEvent('office_directions_click', {
        office: office,
        cta_position: ctaPosition(link),
        page_path: window.location.pathname
      });
      return;
    }

    var href = link.getAttribute('href') || '';
    var ctaType = '';

    if (/^https:\/\/wa\.me\//i.test(href)) {
      ctaType = 'whatsapp';
    } else if (/^tel:/i.test(href)) {
      ctaType = 'phone';
    } else if (/^mailto:/i.test(href)) {
      ctaType = 'email';
    } else if (/[?&](product|interest)=/.test(href)) {
      ctaType = 'enquiry_form';
    }

    if (!ctaType) return;

    trackEvent('enquiry_cta_click', {
      cta_type: ctaType,
      cta_position: ctaPosition(link),
      page_path: window.location.pathname
    });
  });
})();
