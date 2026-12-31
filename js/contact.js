
/* =========================
   CONTACT FORM
========================= */

const contactForm = document.querySelector('#contactForm');

const formMessage = document.querySelector('#formMessage');

contactForm.addEventListener('submit', function(e) {

  e.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const formData = new FormData(contactForm);

  const name = formData.get('name');

  formMessage.textContent =
    `Thank you ${name}! Your message is ready to be submitted.`;

  contactForm.reset();

});


/* =========================
   FAQ ACCORDION
========================= */

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {

  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {

    const isActive = item.classList.contains('active');

    faqItems.forEach(faq => {

      faq.classList.remove('active');

      faq.querySelector('.faq-answer').style.maxHeight = null;

      faq.querySelector('.faq-question').setAttribute(
        'aria-expanded',
        'false'
      );

    });

    if (!isActive) {

      item.classList.add('active');

      const answer = item.querySelector('.faq-answer');

      answer.style.maxHeight = answer.scrollHeight + 'px';

      question.setAttribute('aria-expanded', 'true');

    }

  });

});


/* =========================
   INITIAL FAQ ACCESSIBILITY
========================= */

document.querySelectorAll('.faq-question').forEach(question => {
  question.setAttribute('aria-expanded', 'false');
});
