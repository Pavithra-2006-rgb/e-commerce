let currentCategory = null;

// Product data
const products = [
  { id: 1, name: "Smartphone", category: "Electronics", price: 500, image: "https://oasis.opstatics.com/content/dam/oasis/page/2024/global/product/aston/aston_blue.png", description: "High-quality smartphone." },
  { id: 2, name: "Laptop", category: "Electronics", price: 1200, image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6419/6419696_sd.jpg", description: "Powerful laptop,OLED Screen,windows-11(i51324H)" },
  { id: 3, name: "T-Shirt", category: "Clothing", price: 20, image: "https://tse4.mm.bing.net/th/id/OIP.kmGnlLezWd1NKPY5LZlYpwHaHa?pid=Api&P=0&h=180", description: "Comfortable cotton t-shirt." },
  { id: 4, name: "Jeans", category: "Clothing", price: 40, image: "https://img.hollisterco.com/is/image/anf/KIC_355-3037-6685-280_prod1", description: "Stylish denim jeans." },
  { id: 5, name: "Watch", category: "Accessories", price: 150, image: "https://tse3.mm.bing.net/th/id/OIP.ACqs-9EFhCn6Re3oKvnCVwHaHa?pid=Api&P=0&h=180", description: "smart watch." },
  { id: 6, name: "Sunglasses", category: "Accessories", price: 80, image: "https://st1.latestly.com/wp-content/uploads/2023/02/05-3-1.jpg", description: "Cool sunglasses." },
  { id: 7, name: "Headphones", category: "Electronics", price: 100, image: "https://media.ldlc.com/r1600/ld/products/00/06/01/77/LD0006017738.jpg", description: "Noise-cancelling headphones." },
  { id: 8, name: "Tablet", category: "Electronics", price: 300, image: "http://tablet-news.com/wp-content/uploads/2014/05/Thinkpad-10_Standard_05_1706_1190.jpg", description: "Portable tablet for work and play." },
  { id: 9, name: "Earpodes", category: "Electronics", price: 200, image: "https://d1aeri3ty3izns.cloudfront.net/media/64/646534/1200/preview.jpg", description: "Wireless earpods with noise cancellation." },
  { id: 10, name: "Floral Dress", category: "Clothing", price: 60, image: "https://ilarge.lisimg.com/image/24188550/740full-namratha-gowda.jpg", description: "Elegant floral summer dress." },
  { id: 11, name: "Party Gown", category: "Clothing", price: 120, image: "https://3d01524fd00282f9a157-3470206fe5f959c563846a7b36a60a13.ssl.cf2.rackcdn.com/product-hugerect-3279289-117346-1647069295-643633786cda8c73d4d53fbf4dcd146b.jpg", description: "Beautiful evening gown." },
  { id: 12, name: "Track pant", category: "Clothing", price: 80, image: "https://www.dandyfellow.com/images/firebird-track-pants-p44387-480743_image.jpg", description: " unisex track pant,Comfortable  to wear." },
  { id: 13, name: "Handbag", category: "Accessories", price: 90, image: "https://i.etsystatic.com/47935046/r/il/ce6a49/5918512655/il_794xN.5918512655_rkr4.jpg", description: "Trendy leather handbag." },
  { id: 14, name: "Necklace", category: "Accessories", price: 110, image: "https://www.liveenhanced.com/wp-content/uploads/2018/03/Pearl-Necklaces-2-1024x935.jpg", description: "Elegant pearl necklace." },
  { id: 15, name: "Earrings", category: "Accessories", price: 40, image: "http://d111vui60acwyt.cloudfront.net/product_photos/42139068/Earrings_original.jpg", description: "20 Pairs of earings(5% offer)." }
];

// Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count
function updateCartCount() {
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}

function displayProducts(category = currentCategory) {
  const productList = document.getElementById('productList');
  if(!productList) return;

  productList.innerHTML = '';

  let filteredProducts = products;

  // CATEGORY FILTER
  if(category){
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  // PRICE FILTER
  const minPrice = parseFloat(document.getElementById('minPrice')?.value);
  const maxPrice = parseFloat(document.getElementById('maxPrice')?.value);

  if(!isNaN(minPrice)) filteredProducts = filteredProducts.filter(p => p.price >= minPrice);
  if(!isNaN(maxPrice)) filteredProducts = filteredProducts.filter(p => p.price <= maxPrice);

  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}">
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
    `;
    card.addEventListener('click', () => {
      window.location.href = `product.html?id=${product.id}`;
    });
    productList.appendChild(card);
  });
}


// Display product details
function displayProductDetails() {
  const productDetails = document.getElementById('productDetails');
  if(!productDetails) return;

  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));
  const product = products.find(p => p.id === productId);
  if(!product) return;

  productDetails.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h2>${product.name}</h2>
    <p>${product.description}</p>
    <p>Price: $${product.price}</p>
    <button id="addToCart">Add to Cart</button>
  `;

  document.getElementById('addToCart').addEventListener('click', () => {
    const existing = cart.find(item => item.id === product.id);
    if(existing) existing.quantity += 1;
    else cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Added to cart!');
  });
}

// Display cart
function displayCart() {
  const cartItems = document.getElementById('cartItems');
  if(!cartItems) return;

  cartItems.innerHTML = '';
  if(cart.length === 0) return cartItems.innerHTML = '<p>Your cart is empty.</p>';

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span>${item.name}</span>
      <span>
        <button class="dec" data-index="${index}">-</button>
        ${item.quantity}
        <button class="inc" data-index="${index}">+</button>
      </span>
      <span>$${item.price * item.quantity}</span>
      <button class="remove" data-index="${index}">Remove</button>
    `;
    cartItems.appendChild(div);
  });

  const totalDiv = document.createElement('div');
  totalDiv.className = 'cart-item';
  totalDiv.style.fontWeight = 'bold';
  totalDiv.innerHTML = `<span>Total</span><span></span><span>$${total}</span>`;
  cartItems.appendChild(totalDiv);

  document.querySelectorAll('.inc').forEach(btn => btn.addEventListener('click', e => {
    const i = parseInt(e.target.dataset.index);
    cart[i].quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
  }));

  document.querySelectorAll('.dec').forEach(btn => btn.addEventListener('click', e => {
    const i = parseInt(e.target.dataset.index);
    if(cart[i].quantity > 1) cart[i].quantity -= 1;
    else cart.splice(i, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
  }));

  document.querySelectorAll('.remove').forEach(btn => btn.addEventListener('click', e => {
    const i = parseInt(e.target.dataset.index);
    cart.splice(i, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
  }));
}

// Render categories
const categoriesList = document.getElementById('categories');
if(categoriesList){
  const categories = [...new Set(products.map(p => p.category))];
  categories.forEach(cat => {
    const li = document.createElement('li');
    li.textContent = cat;
    li.addEventListener('click', () => {
  currentCategory = cat;

  // Clear previous price filters
  clearPriceFilters();

  // Show all products of selected category
  displayProducts();
});


    categoriesList.appendChild(li);
  });
}

// Apply filter
document.getElementById('applyFilter')?.addEventListener('click', () => {
  displayProducts();
});

function clearPriceFilters() {
  const min = document.getElementById('minPrice');
  const max = document.getElementById('maxPrice');

  if(min) min.value = '';
  if(max) max.value = '';
}

// Initialize
if(document.getElementById('productList')) displayProducts();
if(document.getElementById('productDetails')) displayProductDetails();
if(document.getElementById('cartItems')) displayCart();
updateCartCount();
