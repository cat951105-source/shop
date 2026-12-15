import { filterProducts } from "./search.js";

const productList = document.querySelector("#products");
const message = document.querySelector("#message");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");

const productDetails = {
  P01: { image: "mug.webp", note: "아침을 깨우는 따뜻한 한 잔" },
  P02: { image: "eco-bag.webp", note: "가볍게 함께하는 매일의 가방" },
  P03: { image: "notebook.webp", note: "생각을 차곡차곡 담는 노트" },
};

function createProductCard(product, index) {
  const details = productDetails[product.id];
  const card = document.createElement("li");
  card.className = "product-card";

  const art = document.createElement("div");
  art.className = "product-art";

  const number = document.createElement("span");
  number.className = "product-number";
  number.textContent = `NO. 0${index + 1}`;

  const image = document.createElement("img");
  image.className = "product-image";
  image.src = `./images/${details ? details.image : "mug.webp"}`;
  image.alt = product.name;
  image.loading = "lazy";

  const info = document.createElement("div");
  info.className = "product-info";

  const description = document.createElement("div");
  const name = document.createElement("h3");
  name.textContent = product.name;
  const note = document.createElement("p");
  note.textContent = details ? details.note : "일상에 산뜻한 바람을";
  description.append(name, note);

  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = `${new Intl.NumberFormat("ko-KR").format(product.price)}원`;

  const button = document.createElement("button");
  button.className = "product-button";
  button.type = "button";
  button.textContent = `${product.name} 담기`;

  art.append(image, number);
  info.append(description, price);
  card.append(art, info, button);
  return card;
}

function showMessage(text, className = "") {
  message.className = className;
  message.textContent = text;
  message.hidden = text.length === 0;
}

function renderProducts(products) {
  productList.replaceChildren(
    ...products.map((product, index) => createProductCard(product, index)),
  );
}

async function showProducts() {
  try {
    const response = await fetch(new URL("./products.json", import.meta.url));
    if (!response.ok) {
      showMessage(`상품 데이터를 불러오지 못했습니다. (HTTP ${response.status})`, "error-message");
      return;
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
      showMessage("상품 데이터 형식이 올바르지 않습니다.", "error-message");
      return;
    }

    const validProducts = products.filter(
      (product) =>
        product !== null &&
        typeof product === "object" &&
        Number.isInteger(product.price) &&
        product.price >= 0,
    );

    const originalProducts = validProducts;
    const updateSearchResults = () => {
      const filteredProducts = filterProducts(originalProducts, searchInput.value);
      renderProducts(filteredProducts);

      if (filteredProducts.length === 0) {
        showMessage(
          searchInput.value.trim()
            ? "검색 결과가 없습니다. 검색 초기화를 눌러 전체 상품을 보세요."
            : "등록된 상품이 없습니다.",
        );
        return;
      }

      showMessage("");
    };

    searchInput.addEventListener("input", updateSearchResults);
    resetButton.addEventListener("click", () => {
      searchInput.value = "";
      showMessage("");
      renderProducts(originalProducts);
    });
    updateSearchResults();
  } catch (error) {
    console.error("상품 목록을 표시하는 중 오류가 발생했습니다.", error);
    showMessage("상품 데이터를 불러오지 못했습니다.", "error-message");
  }
}

showProducts();
