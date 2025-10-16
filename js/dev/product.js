import "./app.min.js";
import "./slider.min.js";
document.addEventListener("click", actionFunction);
function actionFunction(e) {
  const targetElement = e.target;
  if (targetElement.closest(".products__btn-srt")) {
    const dates = document.querySelector(".products__prices");
    dates.classList.toggle("products__prices--active");
  }
  if (targetElement.closest(".products__cheap") || targetElement.closest(".products__dear")) {
    filterByPrice(targetElement.className);
    const dates = document.querySelector(".products__prices");
    dates.classList.remove("products__prices--active");
  }
}
function generateProductsItems(product) {
  return `
    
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
    
    `;
}
const productsItems = document.querySelector(".products__items");
if (productsItems) {
  const productNumber = document.querySelector(".products__number");
  async function loadProducts() {
    const response = await fetch("files/products.json", {
      method: "GET"
    });
    if (response.ok) {
      const responseData = await response.json();
      let productTemplate = "";
      responseData.forEach((product) => productTemplate += generateProductsItems(product));
      productNumber.textContent = responseData.length;
      productsItems.innerHTML = productTemplate;
    }
  }
  loadProducts();
}
async function filterByPrice(className) {
  const response = await fetch("files/products.json", { method: "GET" });
  if (response.ok) {
    const responseData = await response.json();
    responseData.sort((a, b) => {
      if (className.includes("products__cheap")) {
        return Number(a.price.slice(1)) - Number(b.price.slice(1));
      } else if (className.includes("products__dear")) {
        return Number(b.price.slice(1)) - Number(a.price.slice(1));
      }
    });
    renderTopics(responseData);
  }
}
function renderTopics(topics) {
  const productsWrapper = document.querySelector(".products__items");
  productsWrapper.innerHTML = topics.map(generateProductsItems).join("");
}
