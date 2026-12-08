// Загружаем список товаров из файла.
fetch("./data/shop.json")
    .then(response => response.json())
    .then(products => {
        const productSelect = document.querySelector("#product");
        const quantityInput = document.querySelector("#quantity");

        productSelect.innerHTML = products.map(product =>
            `<option value="${product.id}">${product.title}</option>`
        ).join("");

        const selectedId = new URLSearchParams(location.search).get("product_id");
        for (const product of products) {
            if (String(product.id) === selectedId) {
                productSelect.value = selectedId;
            }
        }

        function updateOrder() {
            for (const product of products) {
                if (String(product.id) === productSelect.value) {
                    const quantity = Number(quantityInput.value);
                    document.querySelector("#product-title").value = product.title;

                    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
                        document.querySelector("#order-summary").textContent = "Укажите количество от 1 до 20.";
                        return;
                    }

                    const total = product.price * quantity;
                    document.querySelector("#order-total").value = total;
                    document.querySelector("#order-summary").textContent = "Стоимость товаров: " + total + " ₽.";
                }
            }
        }

        productSelect.addEventListener("change", updateOrder);
        quantityInput.addEventListener("input", updateOrder);
        updateOrder();
        document.querySelector("#submit-order").disabled = false;
    })
    .catch(() => {
        document.querySelector("#order-summary").textContent =
            "Не удалось загрузить товары. Откройте сайт через Live Server, как описано в README.txt.";
    });
