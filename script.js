document.addEventListener('DOMContentLoaded', function () {
  var modal = document.getElementById('welcomeModal');
  if (modal && window.bootstrap) {
    var welcomeModal = new bootstrap.Modal(modal);
    setTimeout(function () {
      welcomeModal.show();
    }, 500);
  }

  var nav = document.getElementById('mainNav');
  var backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    if (nav) {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    if (backToTop) {
      if (window.scrollY > 300) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    }
  });

  var links = document.querySelectorAll('a[href^="#"]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (event) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  var numbers = document.querySelectorAll('.stat-number');
  for (var j = 0; j < numbers.length; j++) {
    var value = numbers[j].getAttribute('data-target');
    if (value) {
      numbers[j].textContent = Number(value).toLocaleString('en-IN');
    }
  }

  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = document.getElementById('fname');
      var email = document.getElementById('femail');
      var message = document.getElementById('fmessage');
      var valid = true;

      valid = checkInput(name, 'fnameErr', name.value.trim().length >= 2) && valid;
      valid = checkInput(email, 'femailErr', email.value.indexOf('@') > -1 && email.value.indexOf('.') > -1) && valid;
      valid = checkInput(message, 'fmessageErr', message.value.trim().length >= 10) && valid;

      if (valid) {
        document.getElementById('formSuccess').classList.remove('d-none');
        form.reset();
      }
    });
  }

  function checkInput(input, errorId, isValid) {
    var error = document.getElementById(errorId);

    if (isValid) {
      input.classList.remove('error');
      error.classList.remove('show');
      return true;
    }

    input.classList.add('error');
    error.classList.add('show');
    return false;
  }

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var pledgeBtn = document.getElementById('pledgeBtn');
  var pledgeToast = document.getElementById('pledgeToast');

  if (pledgeBtn && pledgeToast) {
    pledgeBtn.addEventListener('click', function () {
      pledgeToast.classList.add('show');
      pledgeBtn.textContent = 'Pledged!';
      pledgeBtn.disabled = true;
    });
  }
});
