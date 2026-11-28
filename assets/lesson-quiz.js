document.querySelectorAll('[data-quiz]').forEach((question) => {
  const feedback = question.querySelector('output');

  question.addEventListener('change', (event) => {
    const answer = event.target;
    if (answer.matches('input[type="radio"][data-feedback]')) {
      feedback.textContent = answer.dataset.feedback;
    }
  });
});
