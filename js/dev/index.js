import "./app.min.js";
import { i as initFeedbackSlider, a as initPopularSlider } from "./slider.min.js";
import "./watcher.min.js";
/* empty css              */
function formRating() {
  const ratings = document.querySelectorAll("[data-fls-rating]");
  if (ratings) {
    ratings.forEach((rating) => {
      const ratingValue = +rating.dataset.flsRatingValue;
      const ratingSize = +rating.dataset.flsRatingSize ? +rating.dataset.flsRatingSize : 5;
      formRatingInit(rating, ratingSize);
      ratingValue ? formRatingSet(rating, ratingValue) : null;
      document.addEventListener("click", formRatingAction);
    });
  }
  function formRatingAction(e) {
    const targetElement = e.target;
    if (targetElement.closest(".rating__input")) {
      const currentElement = targetElement.closest(".rating__input");
      const ratingValue = +currentElement.value;
      const rating = currentElement.closest(".rating");
      const ratingSet = rating.dataset.flsRating === "set";
      ratingSet ? formRatingGet(rating, ratingValue) : null;
    }
  }
  function formRatingInit(rating, ratingSize) {
    let ratingItems = ``;
    for (let index = 0; index < ratingSize; index++) {
      index === 0 ? ratingItems += `<div class="rating__items">` : null;
      ratingItems += `
				<label class="rating__item">
					<input class="rating__input" type="radio" name="rating" value="${index + 1}">
				</label>`;
      index === ratingSize ? ratingItems += `</div">` : null;
    }
    rating.insertAdjacentHTML("beforeend", ratingItems);
  }
  function formRatingGet(rating, ratingValue) {
    const resultRating = ratingValue;
    formRatingSet(rating, resultRating);
  }
  function formRatingSet(rating, value) {
    const ratingItems = rating.querySelectorAll(".rating__item");
    const resultFullItems = parseInt(value);
    const resultPartItem = value - resultFullItems;
    rating.hasAttribute("data-rating-title") ? rating.title = value : null;
    if (rating.hasAttribute("data-rating-title")) {
      const ratingValue = rating.nextElementSibling;
      ratingValue.textContent = rating.getAttribute("title");
    }
    ratingItems.forEach((ratingItem, index) => {
      ratingItem.classList.remove("rating__item--active");
      ratingItem.querySelector("span") ? ratingItems[index].querySelector("span").remove() : null;
      if (index <= resultFullItems - 1) {
        ratingItem.classList.add("rating__item--active");
      }
      if (index === resultFullItems && resultPartItem) {
        ratingItem.insertAdjacentHTML("beforeend", `<span style="width:${resultPartItem * 100}%"></span>`);
      }
    });
  }
}
document.querySelector("[data-fls-rating]") ? window.addEventListener("load", formRating) : null;
if (document.querySelector(".page__best")) {
  const articles = document.querySelectorAll(".item-best");
  const slide = {
    element: document.querySelector(".main-best__article"),
    category: document.querySelector(".main-best__category"),
    title: document.querySelector(".main-best__name"),
    description: document.querySelector(".main-best__description p")
  };
  let currentIndex = 0;
  const updateSlide = (index) => {
    var _a, _b, _c, _d;
    const article = articles[index];
    const imgSrc = ((_a = article.querySelector("img")) == null ? void 0 : _a.getAttribute("src")) || "";
    const category = ((_b = article.querySelector(".item-best__category")) == null ? void 0 : _b.textContent) || "";
    const title = ((_c = article.querySelector(".item-best__name a")) == null ? void 0 : _c.textContent) || "";
    const description = ((_d = article.querySelector(".item-best__description p")) == null ? void 0 : _d.textContent) || "";
    slide.element.style.backgroundImage = `url(${imgSrc})`;
    slide.category.textContent = category;
    slide.title.textContent = title;
    slide.description.textContent = description;
  };
  updateSlide(currentIndex);
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (target.closest(".main-best__prev-btn")) {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlide(currentIndex);
      }
    }
    if (target.closest(".main-best__next-btn")) {
      if (currentIndex < articles.length - 1) {
        currentIndex++;
        updateSlide(currentIndex);
      }
    }
  });
}
const counters = document.querySelectorAll(".quality__number");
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
    let target = document.querySelector(".quality__statistics");
    if (target) {
      observer.observe(target);
    }
  });
}
const benefitItems = document.querySelectorAll(".item-benefit");
if (benefitItems.length) {
  let delay = 0.1;
  benefitItems.forEach((item) => {
    item.style.animationDelay = `${delay}s`;
    delay += 0.5;
  });
}
function generateFeedbackItem(feedback) {
  return `
        <article class="feedback__slide slide-feedback swiper-slide">
					<div class="slide-feedback__quotes">
						<img src="./assets/img/home/feedback/quotes.svg" alt="Quotes icon">
					</div>
					<div class="slide-feedback__text text">
						<p>${feedback.text}</p>
					</div>
					<div class="slide-feedback__user">
						<div class="slide-feedback__info">
							<div class="slide-feedback__photo-user">
								<img src="./assets/img/home/feedback/${feedback.userPhotoName}" alt="${feedback.userName}'s photo">
							</div>
							<h4 class="slide-feedback__name">${feedback.userName}</h4>
						</div>
						<div class="slide-feedback__rating">
							<div data-fls-rating="" data-fls-rating-value="${feedback.ratingValue}" data-fls-rating-size="1" data-rating-title
								class="rating">
							</div>
							<div class="slide-feedback__value"></div>
						</div>
					</div>
		</article>
    `;
}
const feedbackSlider = document.querySelector(".feedback__wrapper");
if (feedbackSlider) {
  async function loadFeedbacks() {
    const response = await fetch("files/feedbacks.json", {
      method: "GET"
    });
    if (response.ok) {
      const responseData = await response.json();
      let feedbackTemplate = "";
      responseData.forEach((feedbackItem) => feedbackTemplate += generateFeedbackItem(feedbackItem));
      feedbackSlider.innerHTML += feedbackTemplate;
      formRating();
      initFeedbackSlider();
    } else {
      alert("Error");
    }
  }
  loadFeedbacks();
}
function generateProductItem(product) {
  return `
    <div class="popular__slide swiper-slide">
        <article data-fls-product data-id="${product.id}" class="product-item">
            <a href="${product.href}" class="product-item__image">
                <img class="ibg" src="./assets/img/home/popular/${product.src}" alt="${product.alt}">
            </a>
            <h4 class="product-item__category">${product.category}</h4>
            <h3 class="product-item__title">
                <a href="${product.href}">${product.title}</a>
            </h3>
            <div class="product-item__description">
                <p>${product.description}</p>
            </div>
            <div class="product-item__price">${product.price}</div>
        </article>
    </div>
    `;
}
const popularSlider = document.querySelector(".popular__wrapper");
if (popularSlider) {
  async function loadProducts() {
    const response = await fetch("files/products.json", {
      method: "GET"
    });
    if (response.ok) {
      const responseData = await response.json();
      let productTemplate = "";
      responseData.forEach((product) => product.popular === true ? productTemplate += generateProductItem(product) : null);
      popularSlider.innerHTML = productTemplate;
      initPopularSlider();
    } else {
      alert("Error");
    }
  }
  loadProducts();
}
