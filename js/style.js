const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const index = [...cards].indexOf(entry.target);

      entry.target.style.transitionDelay = `${index * 200}ms`;
      entry.target.classList.add("show");

      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2
});

cards.forEach(card => observer.observe(card));
