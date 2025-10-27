const faqs = document.querySelectorAll('.faq');

faqs.forEach(faq => {
  const question = faq.querySelector('.faq-question');
  const symbol = question.querySelector('.symbol');
  const answer = faq.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    // If this one is open, close it
    if (faq.classList.contains('active')) {
      faq.classList.remove('active');
      answer.style.maxHeight = null;
      symbol.textContent = '+';
      return;
    }

    // Close all others
    faqs.forEach(otherFaq => {
      otherFaq.classList.remove('active');
      otherFaq.querySelector('.faq-answer').style.maxHeight = null;
      otherFaq.querySelector('.symbol').textContent = '+';
    });

    // Open this one
    faq.classList.add('active');
    answer.style.maxHeight = answer.scrollHeight + 'px';
    symbol.textContent = '−';
  });
});
