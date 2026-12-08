fetch("./data/shop.json")
    .then(response => response.json())
    .then(products => {
        document.querySelector("#product-list").innerHTML = products.map(product => `
            <article class="card child product-card">
                <img class="product-image card-img-top" src="${product.image}" alt="${product.title}" width="320" height="190">
                <div class="card-body">
                    <h4 class="card-title">${product.title}</h4>
                    <p class="card-text">${product.description}</p>
                    <p class="product-price">${product.price} ₽</p>
                    <a class="btn btn-outline-primary" href="./form.html?product_id=${product.id}">Выбрать</a>
                </div>
            </article>
        `).join("");
    })
    .catch(() => {
        document.querySelector("#product-list").textContent =
            "Не удалось загрузить товары. Откройте сайт через Live Server.";
    });
