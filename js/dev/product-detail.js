import { d as dataMediaQueries, s as slideUp, a as slideDown } from "./app.min.js";
function showMore() {
  const showMoreBlocks = document.querySelectorAll("[data-fls-showmore]");
  let showMoreBlocksRegular;
  let mdQueriesArray;
  if (showMoreBlocks.length) {
    showMoreBlocksRegular = Array.from(showMoreBlocks).filter(function(item, index, self) {
      return !item.dataset.flsShowmoreMedia;
    });
    showMoreBlocksRegular.length ? initItems(showMoreBlocksRegular) : null;
    document.addEventListener("click", showMoreActions);
    window.addEventListener("resize", showMoreActions);
    mdQueriesArray = dataMediaQueries(showMoreBlocks, "flsShowmoreMedia");
    if (mdQueriesArray && mdQueriesArray.length) {
      mdQueriesArray.forEach((mdQueriesItem) => {
        mdQueriesItem.matchMedia.addEventListener("change", function() {
          initItems(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
        });
      });
      initItemsMedia(mdQueriesArray);
    }
  }
  function initItemsMedia(mdQueriesArray2) {
    mdQueriesArray2.forEach((mdQueriesItem) => {
      initItems(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
    });
  }
  function initItems(showMoreBlocks2, matchMedia) {
    showMoreBlocks2.forEach((showMoreBlock) => {
      initItem(showMoreBlock, matchMedia);
    });
  }
  function initItem(showMoreBlock, matchMedia = false) {
    showMoreBlock = matchMedia ? showMoreBlock.item : showMoreBlock;
    let showMoreContent = showMoreBlock.querySelectorAll("[data-fls-showmore-content]");
    let showMoreButton = showMoreBlock.querySelectorAll("[data-fls-showmore-button]");
    showMoreContent = Array.from(showMoreContent).filter((item) => item.closest("[data-fls-showmore]") === showMoreBlock)[0];
    showMoreButton = Array.from(showMoreButton).filter((item) => item.closest("[data-fls-showmore]") === showMoreBlock)[0];
    const hiddenHeight = getHeight(showMoreBlock, showMoreContent);
    if (matchMedia.matches || !matchMedia) {
      if (hiddenHeight < getOriginalHeight(showMoreContent)) {
        slideUp(showMoreContent, 0, showMoreBlock.classList.contains("--showmore-active") ? getOriginalHeight(showMoreContent) : hiddenHeight);
        showMoreButton.hidden = false;
      } else {
        slideDown(showMoreContent, 0, hiddenHeight);
        showMoreButton.hidden = true;
      }
    } else {
      slideDown(showMoreContent, 0, hiddenHeight);
      showMoreButton.hidden = true;
    }
  }
  function getHeight(showMoreBlock, showMoreContent) {
    let hiddenHeight = 0;
    const showMoreType = showMoreBlock.dataset.flsShowmore ? showMoreBlock.dataset.flsShowmore : "size";
    const rowGap = parseFloat(getComputedStyle(showMoreContent).rowGap) ? parseFloat(getComputedStyle(showMoreContent).rowGap) : 0;
    if (showMoreType === "items") {
      const showMoreTypeValue = showMoreContent.dataset.flsShowmoreContent ? showMoreContent.dataset.flsShowmoreContent : 3;
      const showMoreItems = showMoreContent.children;
      for (let index = 1; index < showMoreItems.length; index++) {
        const showMoreItem = showMoreItems[index - 1];
        const marginTop = parseFloat(getComputedStyle(showMoreItem).marginTop) ? parseFloat(getComputedStyle(showMoreItem).marginTop) : 0;
        const marginBottom = parseFloat(getComputedStyle(showMoreItem).marginBottom) ? parseFloat(getComputedStyle(showMoreItem).marginBottom) : 0;
        hiddenHeight += showMoreItem.offsetHeight + marginTop;
        if (index == showMoreTypeValue) break;
        hiddenHeight += marginBottom;
      }
      rowGap ? hiddenHeight += (showMoreTypeValue - 1) * rowGap : null;
    } else {
      const showMoreTypeValue = showMoreContent.dataset.flsShowmoreContent ? showMoreContent.dataset.flsShowmoreContent : 150;
      hiddenHeight = showMoreTypeValue;
    }
    return hiddenHeight;
  }
  function getOriginalHeight(showMoreContent) {
    let parentHidden;
    let hiddenHeight = showMoreContent.offsetHeight;
    showMoreContent.style.removeProperty("height");
    if (showMoreContent.closest(`[hidden]`)) {
      parentHidden = showMoreContent.closest(`[hidden]`);
      parentHidden.hidden = false;
    }
    let originalHeight = showMoreContent.offsetHeight;
    parentHidden ? parentHidden.hidden = true : null;
    showMoreContent.style.height = `${hiddenHeight}px`;
    return originalHeight;
  }
  function showMoreActions(e) {
    const targetEvent = e.target;
    const targetType = e.type;
    if (targetType === "click") {
      if (targetEvent.closest("[data-fls-showmore-button]")) {
        const showMoreButton = targetEvent.closest("[data-fls-showmore-button]");
        const showMoreBlock = showMoreButton.closest("[data-fls-showmore]");
        const showMoreContent = showMoreBlock.querySelector("[data-fls-showmore-content]");
        const showMoreSpeed = showMoreBlock.dataset.flsShowmoreButton ? showMoreBlock.dataset.flsShowmoreButton : "500";
        const hiddenHeight = getHeight(showMoreBlock, showMoreContent);
        if (!showMoreContent.classList.contains("--slide")) {
          showMoreBlock.classList.contains("--showmore-active") ? slideUp(showMoreContent, showMoreSpeed, hiddenHeight) : slideDown(showMoreContent, showMoreSpeed, hiddenHeight);
          showMoreBlock.classList.toggle("--showmore-active");
        }
      }
    } else if (targetType === "resize") {
      showMoreBlocksRegular && showMoreBlocksRegular.length ? initItems(showMoreBlocksRegular) : null;
      mdQueriesArray && mdQueriesArray.length ? initItemsMedia(mdQueriesArray) : null;
    }
  }
}
window.addEventListener("load", showMore);
document.addEventListener("click", actionFunction);
function actionFunction(e) {
  const targetElement = e.target;
  if (targetElement.closest(".hero__chart-btn")) {
    addFavourite();
  }
  if (targetElement.closest(".hero__buy-btn")) {
    addBag();
  }
}
const params = new URLSearchParams(window.location.search);
const idFromLink = Number(params.get("id"));
async function loadProducts() {
  const response = await fetch("files/products.json", {
    method: "GET"
  });
  if (response.ok) {
    const responseData = await response.json();
    return responseData;
  }
}
loadProducts().then((products) => {
  const findedProduct = products.find((item) => item.id === idFromLink);
  findedProduct ? generatePage(findedProduct) : alert("Error");
});
const generatePage = (product) => {
  const container = document.querySelector(".hero__container");
  const templateProduct = `
    <div class="hero__image">
                <img src="./assets/img/home/popular/${product.src}" alt="${product.alt}">
            </div>
            <div class="hero__body">
                <h1 class="hero__title title title--second">${product.title}</h1>
                <h4 class="hero__category">${product.category}</h4>
                <h6 class="hero__color">Color</h6>
                <form class="hero__items-color" enctype="multipart/form-data" method="post">
                    <label class="hero__label-input" for="151411" style="--bc-color: #151411">
                        <input id="151411" type="checkbox" name="color" value="black" class="hero__input-color">
                    </label>
                    <label class="hero__label-input" for="314443" style="--bc-color: #314443">
                        <input id="314443" type="checkbox" name="color" value="green" class="hero__input-color">
                    </label>
                    <label class="hero__label-input" for="c5a26e" style="--bc-color: #c5a26e">
                        <input id="c5a26e" type="checkbox" name="color" value="gold" class="hero__input-color">
                    </label>
                    <label class="hero__label-input" for="d8dbe0" style="--bc-color: #d8dbe0">
                        <input id="d8dbe0" type="checkbox" name="color" value="white" class="hero__input-color">
                    </label>
                </form>
                <div data-fls-showmore class="hero__text text">
                    <p data-fls-showmore-content="100">${product.description}</p>
                    <button hidden data-fls-showmore-button type="button" class="text__showmore"><span>Read
                            more</span><span>Hide</span></button>
                </div>
                <div class="hero__price title title--second">${product.price}</div>
                <div class="hero__buttons">
                    <button data-fls-button class="hero__buy-btn button" type="submit">Buy Now</button>
                    <button data-fls-button class="hero__chart-btn button button--secondary" type="button">Add to
                        Chart</button>
                </div>
    </div>
    `;
  container.innerHTML = templateProduct;
  showMore();
};
let favouriteArray = [
  {
    "href": "product-detail.html",
    "src": "chair.jpg",
    "alt": "Chair picture",
    "category": "Chair",
    "title": "White Aesthetic Chair",
    "description": "Combination of wood and wool",
    "price": "$63.47",
    "popular": true,
    "id": 3
  }
];
const addFavourite = () => {
  const createdProduct = createProductObj();
  if (favouriteArray.length === 0) {
    favouriteArray.push(createdProduct);
    alert("Favourite product added!");
    return;
  }
  const existedProduct = favouriteArray.find((product) => product.id === createdProduct.id);
  if (existedProduct) {
    alert("Such product already exists!");
  } else {
    favouriteArray.push(createdProduct);
    alert("Favourite product added!");
  }
};
const createProductObj = () => {
  const product = {
    title: document.querySelector(".hero__title").textContent.replace(/\s+/g, " ").trim(),
    category: document.querySelector(".hero__category").textContent,
    description: document.querySelector(".hero__text p").textContent.replace(/\s+/g, " ").trim(),
    price: document.querySelector(".hero__price").textContent,
    color: "not selected",
    id: idFromLink
  };
  const productColors = document.querySelectorAll(".hero__input-color");
  const selectedColors = Array.from(productColors).filter((color) => color.checked).map((color) => color.value);
  product.color = selectedColors.length ? selectedColors : "not selected";
  return product;
};
let bagArray = [
  {
    "href": "product-detail.html",
    "src": "chair.jpg",
    "alt": "Chair picture",
    "category": "Chair",
    "title": "White Aesthetic Chair",
    "description": "Combination of wood and wool",
    "price": "$63.47",
    "popular": true,
    "id": 3
  }
];
const addBag = () => {
  const createdProduct = createProductObj();
  if (bagArray.length === 0) {
    bagArray.push(createdProduct);
    alert("The product has been successfully added to your bag!");
    return;
  }
  const existedProduct = bagArray.find((product) => product.id === createdProduct.id);
  if (existedProduct) {
    alert("Such product already exists!");
  } else {
    bagArray.push(createdProduct);
    alert("The product has been successfully added to your bag!");
  }
};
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
const relatedItems = document.querySelector(".related__items");
if (relatedItems) {
  async function loadProducts2() {
    const response = await fetch("files/products.json", {
      method: "GET"
    });
    if (response.ok) {
      const responseData = await response.json();
      let productTemplate = "";
      responseData.forEach((product) => {
        if (product.isRelated === true) {
          productTemplate += generateProductsItems(product);
        }
      });
      relatedItems.innerHTML = productTemplate;
    }
  }
  loadProducts2();
}
