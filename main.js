const productContainer = document.querySelector('.product-container');
const cartNum = document.querySelector('.cart-num');
let cart = [];

productContainer.addEventListener('click', function(event) {
    if (event.target.classList.contains('add-to-cart')) {
        const productId = Number(event.target.getAttribute('data-id'));

        const existingItem = cart.find(function(item) {
            return item.id === productId;
        });

        if (existingItem === undefined) {
            cart.push({
                "id": productId,
                "quantity": 1
            })
        } else {
            existingItem.quantity += 1;
        }
        console.log('Current cart: ', cart);
        updateCart();
    }
})

function updateCart() {
    const cartCount = cart.reduce(function(acc, currItem) {
        return acc + currItem.quantity;
    }, 0)
    cartNum.innerText = cartCount;
    console.log(cartCount);
}

fetch('products.json')
    .then(response => response.json()) //Convert raw data to JS array
    .then(productsData => {
        renderProducts(productsData);
    })
    .catch(error => console.error('Error loading products'));

function renderProducts(products) {
    const productHtml = products.map(function(product) {
        return `
            <div class="product-display" data-id="${product.id}">
                <img class="product-img" src="${product.image}"/>
                <p class="name">${product.name}</p>
                <p class="price">${product.price}.00 RM</p>
                <button class="add-to-cart" data-id="${product.id}">Add to cart</button>
            </div>
        `;
    })

    productContainer.innerHTML = productHtml.join('');
}