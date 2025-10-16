import "./app.min.js";
import "./slider.min.js";
/* empty css              */
document.addEventListener("click", actionFunction);
function actionFunction(e) {
  const targetElement = e.target;
  if (targetElement.closest(".menu-popular__btn")) {
    const buttons = document.querySelectorAll(".menu-popular__btn");
    buttons.forEach((button) => button.classList.remove("menu-popular__btn--active"));
    targetElement.classList.add("menu-popular__btn--active");
    loadTopics();
  }
  if (targetElement.closest(".menu-popular__button-filter")) {
    const dates = document.querySelector(".menu-popular__dates");
    dates.classList.toggle("menu-popular__dates--active");
  }
  if (targetElement.closest(".menu-popular__old") || targetElement.closest(".menu-popular__new")) {
    filterByDate(targetElement.className);
    const dates = document.querySelector(".menu-popular__dates");
    dates.classList.remove("menu-popular__dates--active");
  }
}
function generateTopic(topic) {
  return `
        <article class="item-popular">
                    <a href="${topic.href}" class="item-popular__link-image">
                        <img src="./assets/img/article/popular/${topic.srcImage}" alt="${topic.altImage}">
                    </a>
                    <div class="item-popular__content">
                        <h4 class="item-popular__category">${topic.category}</h4>
                        <h3 class="item-popular__title title"><a href="${topic.href}">
                                ${topic.title}
                            </a></h3>
                        <div class="item-popular__description text">
                            <p>${topic.text}</p>
                        </div>
                        <div class="item-popular__author">
                            <div class="item-popular__photo">
                                <img src="./assets/img/article/daily/${topic.srcPhoto}" alt="${topic.altPhoto}">
                            </div>
                            <div class="item-popular__name">${topic.author}</div>
                            <div class="item-popular__date">${topic.date}</div>
                        </div>
                    </div>
        </article>
    `;
}
function renderTopics(topics) {
  const articlesWrapper = document.querySelector(".popular__items");
  articlesWrapper.innerHTML = topics.map(generateTopic).join("");
}
async function loadTopics() {
  document.querySelector(".popular__items");
  const activeMenu = document.querySelector(".menu-popular__btn--active").textContent.replace(/\s+/g, " ").trim();
  const response = await fetch("files/topics.json", { method: "GET" });
  if (response.ok) {
    const responseData = await response.json();
    const filteredTopics = activeMenu === "All" ? responseData : responseData.filter((topic) => topic.category === activeMenu);
    renderTopics(filteredTopics);
  }
}
async function filterByDate(className) {
  const activeMenu = document.querySelector(".menu-popular__btn--active").textContent.replace(/\s+/g, " ").trim();
  const response = await fetch("files/topics.json", { method: "GET" });
  if (response.ok) {
    const responseData = await response.json();
    let filteredTopics = activeMenu === "All" ? responseData : responseData.filter((topic) => topic.category === activeMenu);
    filteredTopics.sort((a, b) => {
      if (className.includes("menu-popular__old")) {
        return new Date(a.date) - new Date(b.date);
      } else if (className.includes("menu-popular__new")) {
        return new Date(b.date) - new Date(a.date);
      }
    });
    renderTopics(filteredTopics);
  }
}
loadTopics();
