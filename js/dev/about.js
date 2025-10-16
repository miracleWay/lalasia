import "./app.min.js";
/* empty css              */
const counters = document.querySelectorAll(".main-mission__number");
if (counters.length) {
  counters.forEach((counter) => {
    const counterValue = parseInt(counter.getAttribute("data-counter-value") || "0");
    let currentValue = 0;
    const duration = 1500;
    const stepTime = 10;
    const increment = counterValue / (duration / stepTime);
    const startCounterAnimation = () => {
      if (currentValue < counterValue) {
        currentValue += increment;
        if (currentValue > counterValue) {
          currentValue = counterValue;
        }
        counter.textContent = Math.round(currentValue);
        setTimeout(startCounterAnimation, stepTime);
      } else {
        counter.textContent = counterValue;
        if (counter.hasAttribute("data-counter-plus")) {
          counter.textContent = counterValue + "+";
        }
      }
    };
    let options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.2
    };
    let observer = new IntersectionObserver((entries, observer2) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          startCounterAnimation();
          observer2.unobserve(entry.target);
        }
      });
    }, options);
    let target = document.querySelector(".main-mission__items");
    if (target) {
      observer.observe(target);
    }
  });
}
