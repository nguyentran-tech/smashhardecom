const productContainer = document.querySelector('.product-container');
const addCartBtns = document.querySelectorAll('.add-to-cart');
let cart = [];

fetch('products.json')
    .then(response => response.json()) //Convert raw data to JS array
    .then(productsData => {
        renderProducts(productsData);
    })
    .catch(error => console.error('Error loading products'));

function renderProducts(products) {
    const productHtml = products.map(function(product) {
        return `
            <div class="product-display" aria-label='${product.id}'>
                <img class="product-img" src="${product.image}"/>
                <p class="name">${product.name}</p>
                <p class="price">${product.price}.00 RM</p>
                <button class="add-to-cart">Add to cart</button>
            </div>
        `;
    })

    productContainer.innerHTML = productHtml.join('');
}