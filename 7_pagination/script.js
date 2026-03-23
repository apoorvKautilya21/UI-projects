document.addEventListener("DOMContentLoaded", function () {
  let products = [];
  let page = 1;
  let totalPages = 0;
  const fetchProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=100");
      const data = await response.json();

      products = data.products;

      totalPages = Math.ceil(products.length / 10);
      render(products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const addPagination = () => {
    const pagination = document.createElement("div");
    pagination.classList.add("pagination");

    if (page > 1) {
      const prevButton = document.createElement("button");
      prevButton.classList.add("btn");
      prevButton.dataset.id = "prev";
      prevButton.innerText = "◀️";
      pagination.appendChild(prevButton);
    }

    pagination.append(
      ...Array.from({ length: totalPages }, (_, i) => {
        const pageButton = document.createElement("button");
        pageButton.classList.add("btn");
        if (i + 1 === page) pageButton.classList.add("active-btn");
        pageButton.dataset.id = i + 1;
        pageButton.innerText = i + 1;
        return pageButton;
      })
    );

    if (page < totalPages) {
      const nextButton = document.createElement("button");
      nextButton.classList.add("btn");
      nextButton.dataset.id = "next";
      nextButton.innerText = "▶️";
      pagination.appendChild(nextButton);
    }

    pagination.addEventListener("click", function (event) {
      const btn = event.target.closest(".btn");
      if (!btn) return;

      const id = btn.dataset.id;

      const prevPage = page;

      if (id === "prev") {
        if (page > 1) page--;
      } else if (id === "next") {
        if (page < totalPages) page++;
      } else {
        page = Number(id);
      }

      if (prevPage !== page) {
        render(products);
      }
    });

    return pagination;
  };

  const render = (products) => {
    const appDiv = document.querySelector(".app");
    appDiv.innerHTML = ""; // Clear previous content

    const productContainer = document.createElement("div");
    productContainer.classList.add("product-container");

    products.slice(page * 10 - 10, page * 10).forEach((product) => {
      const productDiv = document.createElement("div");
      productDiv.classList.add("product");
      productDiv.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}" class="product-image">
        <p class="product-title">${product.title}</p>
      `;
      productContainer.appendChild(productDiv);
    });
    appDiv.appendChild(productContainer);

    if (totalPages > 1) appDiv.appendChild(addPagination());
  };

  fetchProducts();
});
