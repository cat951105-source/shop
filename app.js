const productList = document.querySelector("#product-list");

const productDetails = {
  P01: { image: "mug.webp", note: "아침을 깨우는 따뜻한 한 잔" },
  P02: { image: "eco-bag.webp", note: "가볍게 함께하는 매일의 가방" },
  P03: { image: "notebook.webp", note: "생각을 차곡차곡 담는 노트" },
};

function createProductCard(product, index) {
  const details = productDetails[product.id];
  const card = document.createElement("article");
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

  art.append(image, number);
  info.append(description, price);
  card.append(art, info);
  return card;
}

async function showProducts() {
  try {
    const response = await fetch(new URL("./products.json", import.meta.url));
    if (!response.ok) {
      throw new Error(`상품 정보를 불러오지 못했습니다. (${response.status})`);
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
      throw new Error("상품 정보 형식이 올바르지 않습니다.");
    }

    productList.replaceChildren(
      ...products.map((product, index) => createProductCard(product, index)),
    );
  } catch (error) {
    console.error("상품 목록을 표시하는 중 오류가 발생했습니다.", error);
    const message = document.createElement("p");
    message.className = "error-message";
    message.textContent = "상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.";
    productList.replaceChildren(message);
  }
}

showProducts();
