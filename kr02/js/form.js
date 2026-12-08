// Загружаем список товаров из файла.
fetch("./data/shop.json")
    .then(response => response.json())
    .then(products => {
        const productSelect = document.querySelector("#product");
        const quantityInput = document.querySelector("#quantity");

        // Создаем пункты списка: один товар — один option.
        productSelect.innerHTML = products.map(product =>
            `<option value="${product.id}">${product.title}</option>`
        ).join("");

        // Кнопка в магазине добавляет к адресу ?product_id=номер.
        // Читаем этот номер, чтобы выбрать нужный товар в списке.
        const selectedId = new URLSearchParams(location.search).get("product_id");
        for (const product of products) {
            if (String(product.id) === selectedId) {
                productSelect.value = selectedId;
            }
        }

        // Эта функция обновляет название товара и его общую стоимость.
        function updateOrder() {
            for (const product of products) {
                if (String(product.id) === productSelect.value) {
                    const quantity = Number(quantityInput.value);
                    document.querySelector("#product-title").value = product.title;

                    // Проверяем, что количество — целое число от 1 до 20.
                    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
                        document.querySelector("#order-summary").textContent = "Укажите количество от 1 до 20.";
                        return;
                    }

                    // Цена одного товара умножается на количество.
                    const total = product.price * quantity;
                    document.querySelector("#order-total").value = total;
                    document.querySelector("#order-summary").textContent = "Стоимость товаров: " + total + " ₽.";
                }
            }
        }

        // Пересчитываем сумму при выборе товара или изменении количества.
        productSelect.addEventListener("change", updateOrder);
        quantityInput.addEventListener("input", updateOrder);
        updateOrder();
        document.querySelector("#submit-order").disabled = false;
    })
    .catch(() => {
        document.querySelector("#order-summary").textContent =
            "Не удалось загрузить товары. Откройте сайт через Live Server, как описано в README.txt.";
    });
