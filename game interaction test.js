document.addEventListener("DOMContentLoaded", () => {

  /* ================= DATA ================= */
  const games = [
    {
      id: 1,
      title: "Spider-Man 2",
      price: 89.99,
      rating: 4.8,
      category: "Action",
      platform: "PS5",
      releaseDate: "2023-10-20",
      recommended: true,
      image: "https://waytoomany.games/wp-content/uploads/2022/08/Spiderman-PC.jpg",
      description: "Experience the next chapter of Spider-Man.",
       thumbnails: [
        "https://waytoomany.games/wp-content/uploads/2022/08/Spiderman-PC.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8DsV6L8ocfPBmwAHpsFA-tsoFX_fVzm8TIA&s",
        "https://i.redd.it/gj821w5qawqc1.jpeg",
        "https://cdn2.unrealengine.com/egs-marvelsspidermanmilesmorales-insomniacgamesnixxessoftware-g1a-08-1920x1080-dda40745ced3.jpg?resize=1&w=480&h=270&quality=medium"
      ],
      reviews: [
        "Amazing gameplay and graphics!",
        "Spider-Man never looked this good!",
        "Storyline is fantastic.",
      ]
    },
    {
      id: 2,
      title: "God of War Ragnarok",
      price: 79.99,
      rating: 4.9,
      category: "Action",
      platform: "PS5",
      releaseDate: "2022-11-09",
      recommended: true,
      image: "https://gb.boostgaming.com/product_images/uploaded_images/god-of-war-ragnarok-landing-page-1920x500.png",
      description: "Kratos returns in this epic Norse saga.",
      thumbnails: [
        "https://i.ytimg.com/vi/1e3nXqMDoN0/maxresdefault.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_vSb3N_xqfI_ou1WSpKKrBGKl1yzl_13FBw&s",
        "https://cdn1.epicgames.com/spt-assets/edaff839f0734d16bc89d2ddb1dc9339/steel-magnolia-w76o4.jpg?resize=1&w=480&h=270&quality=medium",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR43wVCX6lVSZq9UF2YIAO3t8yZAC7BuH4mEg&s"
      ],
      reviews: [
        "The best action game I've played in years!",
        "Epic boss fights and story.",
        "Graphics are breathtaking."
      ]
    },
    {
      id: 3,
      title: "FIFA 24",
      price: 69.99,
      rating: 4.3,
      category: "Sports",
      platform: "PS5",
      releaseDate: "2023-09-29",
      recommended: true,
      image: "https://image.api.playstation.com/vulcan/ap/rnd/202408/0817/31148e51a8883f275f48ac0c91583d688dd2ea35db2a8294.jpg",
      description: "The world's game powered by next-gen.",
      thumbnails: [
        "https://gfxcrate.com/cdn/shop/collections/EAFC_24.png?v=1707618039",
        "https://s25.q4cdn.com/103200307/files/doc_multimedia/FC24_standardkeyart_16x9.jpg",
        "https://assets.bwbx.io/images/users/iqjWHBFdfxIU/ieVzsDIEvwhc/v0/-1x-1.jpg",
        "https://static0.srcdn.com/wordpress/wp-content/uploads/2023/10/ea-sports-fc-24-gameplay.jpg?q=50&fit=crop&w=825&dpr=1.5"
      ],
      reviews: [
        "Realistic gameplay and stadium atmosphere!",
        "FIFA 24 is fun and smooth.",
        "Lots of new features."
      ]
    },
    {
      id: 4,
      title: "Horizon Forbidden West",
      price: 79.99,
      rating: 4.7,
      category: "Adventure",
      platform: "PS5",
      releaseDate: "2022-02-18",
      recommended: true,
      image: "https://i0.wp.com/halcyonrealms.com/blogpics/hfwposter.jpg?resize=750%2C500&ssl=1",
      description: "Explore a post-apocalyptic world full of machines.",
      thumbnails: [
        "https://m.media-amazon.com/images/I/71JY45GDpJL.jpg",
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2420110/capsule_616x353.jpg?t=1763576690",
        "https://gameinformer.com/sites/default/files/styles/thumbnail/public/2021/12/20/0bee0bf0/342-reveal-hero.jpg.webp",
        "https://static0.polygonimages.com/wordpress/wp-content/uploads/2025/09/light_of_motiram.jpg?q=49&fit=crop&w=642&h=393&dpr=2"
      ],
      reviews: [
        "Stunning world and gameplay!",
        "Aloy's story is captivating.",
        "Beautiful graphics and machines."
      ]
    },
    {
      id: 5,
      title: "Call of Duty: Modern Warfare II",
      price: 89.99,
      rating: 4.5,
      category: "Action",
      platform: "PS5",
      releaseDate: "2022-10-28",
      recommended: false,
      image: "https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/store/games/mw2/overview/CORTEZ_KA_FINISH_BLEED_BRANDED_CL_16x9_051722_01.webp",
      description: "Next-gen Call of Duty experience.",
      thumbnails: [
        "https://images2.alphacoders.com/129/1294270.jpg",
        "https://images5.alphacoders.com/129/1291913.png",
        "https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/blog/body/mwii/MWII-002-REVEAL-006.jpg",
        "https://w0.peakpx.com/wallpaper/519/988/HD-wallpaper-video-game-call-of-duty-4-modern-warfare-2-thumbnail.jpg"
      ],
      reviews: [
        "Fast-paced and exciting!",
        "Gunplay is amazing.",
        "Love the multiplayer."
      ]
    },
    {
      id: 6,
      title: "Resident Evil Village",
      price: 59.99,
      rating: 4.6,
      category: "Horror",
      platform: "PS5",
      releaseDate: "2021-05-07",
      recommended: false,
      image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1196590/capsule_616x353.jpg?t=1770093483",
      description: "Survive in a chilling village full of secrets.",
      thumbnails: [
        "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1196590/capsule_616x353.jpg?t=1770093483",
        "https://gaming-cdn.com/images/products/13037/screenshot/resident-evil-village-gold-edition-xbox-series-x-s-xbox-one-microsoft-store-wallpaper-3.jpg?v=1754294338",
        "https://i.ytimg.com/vi/QKocYiRHYlI/maxresdefault.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMXEqSOXGh8P3ZBYbp0btpCL6Z4QYQIJnJQQ&s"
      ],
      reviews: [
        "Fast-paced and exciting!",
        "Gunplay is amazing.",
        "Love the multiplayer."
      ]
    },
    {
      id: 7,
      title: "Elden Ring",
      price: 79.99,
      rating: 4.9,
      category: "RPG",
      platform: "PS5",
      releaseDate: "2022-02-25",
      recommended: false,
      image: "https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/aGhopp3MHppi7kooGE2Dtt8C.png",
      description: "Open-world fantasy adventure.",
      thumbnails: [
        "https://wallpapers.com/images/thumbnail/elden-ring-poster-6r85th0gnhifsqd0.jpg",
        "https://i.ytimg.com/vi_webp/ZotjeX4QjYQ/maxresdefault.webp",
        "https://images.squarespace-cdn.com/content/v1/613ef8a0a3de987d28d14431/1649899911001-C932QV1IBJ9Y9C2A3WVF/Elden+Ring+PS5+Screenshot+%2827%29.jpg",
        "https://mir-s3-cdn-cf.behance.net/project_modules/fs/6d864d206261919.66c93e7cb7757.jpg"
      ],
      reviews: [
        "Massive world and amazing combat!",
        "Feels endless and rewarding.",
        "Best RPG of the generation."
      ]
    },
    {
      id: 8,
      title: "Gran Turismo 7",
      price: 69.99,
      rating: 4.4,
      category: "Racing",
      platform: "PS5",
      releaseDate: "2022-03-04",
      recommended: false,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGIi9-qdj0Fi0hyEuP5sEZUs840fsy455ckw&s",
      description: "Next-gen racing simulator.",
      thumbnails: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGIi9-qdj0Fi0hyEuP5sEZUs840fsy455ckw&s",
        "https://img.youtube.com/vi/207qSvcv8ak/maxresdefault.jpg",
        "https://traxion.gg/wp-content/uploads/2024/09/Gran-Turismo-7-on-PS5-Pro-will-include-ray-tracing-during-races-at-60fps-1024x576.jpg",
        "https://i.ytimg.com/vi/oz-O74SmTSQ/maxresdefault.jpg"
      ],
      reviews: [
        "Realistic cars and tracks!",
        "Best racing simulator I've played.",
        "Graphics and sound are fantastic."
      ]
    }
  ];

  /* ================= GLOBAL VARIABLES ================= */
  let currentSlide = 0;
  let recommendedGames = games.filter(g => g.recommended);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  /* ================= PAGE NAVIGATION ================= */
  function showPage(pageId, addToHistory = true) {
    document.querySelectorAll(".page").forEach(page =>
      page.classList.remove("active")
    );
    document.getElementById(pageId).classList.add("active");
  }

  document.querySelectorAll("[data-page]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      showPage(link.dataset.page);
    });
  });

  /* ================= DETAIL PAGE ================= */
  window.viewDetails = function(id) {
    const game = games.find(g => g.id === id);
    if (!game) return;

    currentGameId = id;

    document.getElementById("detail-title").textContent = game.title;
    document.getElementById("detail-description").textContent = game.description;
    document.getElementById("detail-category").textContent = game.category;
    document.getElementById("detail-release").textContent = game.releaseDate;
    document.getElementById("detail-rating").textContent = game.rating;
    document.getElementById("main-image").src = game.image;
   
  // thumbnails
    const thumbContainer = document.getElementById("thumbnails");
    thumbContainer.innerHTML = "";
    game.thumbnails.forEach(src => {
      const img = document.createElement("img");
      img.src = src;
      img.style.width = "60px";
      img.style.margin = "5px";
      img.addEventListener("click", () => {
        document.getElementById("main-image").src = src;
      });
      thumbContainer.appendChild(img);
    });

    // reviews
    const reviewContainer = document.getElementById("reviews-container");
    reviewContainer.innerHTML = "";
    game.reviews.forEach(r => {
      const p = document.createElement("p");
      p.textContent = r;
      reviewContainer.appendChild(p);
    });



    showPage("detail-page");
}

  /* ================= CAROUSEL ================= */
  function buildCarousel() {
    const slidesContainer = document.querySelector(".carousel-slides");
    const dotsContainer = document.getElementById("carousel-dots");
    slidesContainer.innerHTML = "";
    dotsContainer.innerHTML = "";

    recommendedGames.forEach((game, index) => {
      const slide = document.createElement("div");
      slide.classList.add("carousel-slide");
      slide.innerHTML = `
        <img src="${game.image}">
        <div class="carousel-content">
          <h2>${game.title}</h2>
          <p>${game.description}</p>
          <button onclick="viewDetails(${game.id})">View Details</button>
        </div>
      `;
      slidesContainer.appendChild(slide);

      const dot = document.createElement("span");
      if (index === 0) dot.classList.add("active-dot");
      dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function updateCarousel() {
    const slides = document.querySelector(".carousel-slides");
    const dots = document.querySelectorAll(".carousel-dots span");
    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach(dot => dot.classList.remove("active-dot"));
    dots[currentSlide].classList.add("active-dot");
  }

  document.getElementById("next-slide")?.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % recommendedGames.length;
    updateCarousel();
  });

  document.getElementById("prev-slide")?.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + recommendedGames.length) % recommendedGames.length;
    updateCarousel();
  });

  setInterval(() => {
    currentSlide = (currentSlide + 1) % recommendedGames.length;
    updateCarousel();
  }, 4000);
  
  /* ================= INITIALIZATION ================= */
  buildCarousel();

  /* ================= RENDER GAMES ================= */
  function renderGames(list) {
    const container = document.getElementById("games-container");
    container.innerHTML = "";
    list.forEach(game => {
      const card = document.createElement("div");
      card.classList.add("game-card");
      card.innerHTML = `
        <img src="${game.image}">
        <h3>${game.title}</h3>
        <p>$${game.price}</p>
        <p>${game.rating}</p>
        <button onclick="viewDetails(${game.id})">View Details</button>
      `;
      container.appendChild(card);
    });
  }

  renderGames(games);

  /* ================= FILTERS ================= */
  document.getElementById("apply-filters")?.addEventListener("click", () => {
    const search = document.getElementById("search-bar").value.toLowerCase();
    const category = document.getElementById("filter-category").value;
    const priceRange = document.getElementById("filter-price").value;

    let filtered = games.filter(g =>
      g.title.toLowerCase().includes(search)
    );

    if (category) filtered = filtered.filter(g => g.category === category);
    if (priceRange) {
      const [min, max] = priceRange.split("-").map(Number);
      filtered = filtered.filter(g => g.price >= min && g.price <= max);
    }

    renderGames(filtered);
  })

  /* ================= TOGGLE BUTTON ================= */
  const toggleBtn = document.getElementById("toggle-view");
const gamesContainer = document.getElementById("games-container");

toggleBtn.addEventListener("click", () => {
  gamesContainer.classList.toggle("list-view");

  if (gamesContainer.classList.contains("list-view")) {
    toggleBtn.textContent = "Switch to Grid View";
  } else {
    toggleBtn.textContent = "Switch to List View";
  }
});

  /* ================= CART & WISHLIST ================= */
let currentGameId = null;

// Update badges
function updateCartBadge(){
  document.getElementById("cart-count").textContent = cart.reduce((sum,i)=>sum+i.quantity,0);
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateWishlistBadge(){
  document.getElementById("wishlist-count").textContent = wishlist.length;
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// Add to cart
window.addToCart = function(id){
  console.log("Add to cart clicked:", id);  
  const existing = cart.find(item=>item.id===id);
  if(existing){
    existing.quantity++;
  } else {
    cart.push({id:id, quantity:1});
  }
  updateCartBadge();
  alert("Added to cart");
}

// Add to wishlist
window.addToWishlist = function(id){
  if(!wishlist.includes(id)){
    wishlist.push(id);
  }
  updateWishlistBadge();
  alert("Added to wishlist");
}

// Buttons on detail page
document.getElementById("add-to-cart").addEventListener("click", ()=>{
  if(currentGameId) addToCart(currentGameId);
});

document.getElementById("add-to-wishlist").addEventListener("click", ()=>{
  if(currentGameId) addToWishlist(currentGameId);
});

/* ================= RENDER CART ================= */
function renderCart(){
  const container = document.getElementById("cart-items");
  container.innerHTML = "";

  let subtotal = 0;

  cart.forEach(item=>{
    const game = games.find(g=>g.id===item.id);
    const itemTotal = game.price * item.quantity;
    subtotal += itemTotal;

    const div = document.createElement("div");
    div.innerHTML = `
      <h4>${game.title}</h4>
      <p>$${game.price} x ${item.quantity}</p>
      <button onclick="changeQty(${item.id},1)">+</button>
      <button onclick="changeQty(${item.id},-1)">-</button>
      <hr>
    `;
    container.appendChild(div);
  });

  const tax = subtotal * 0.13;
  const total = subtotal + tax;

  document.getElementById("cart-subtotal").textContent = subtotal.toFixed(2);
  document.getElementById("cart-tax").textContent = tax.toFixed(2);
  document.getElementById("cart-total").textContent = total.toFixed(2);
}

window.changeQty = function(id, amount){
  const item = cart.find(i=>i.id===id);
  if(!item) return;
  item.quantity += amount;
  if(item.quantity <= 0){
    cart = cart.filter(i=>i.id!==id);
  }
  updateCartBadge();
  renderCart();
}

window.removeFromCart = function(id){
  cart = cart.filter(i=>i.id!==id);
  updateCartBadge();
  renderCart();
}

  updateCartBadge();

  /* ================= RENDER WISHLIST ================= */

  function renderWishlist(){
  const container = document.getElementById("wishlist-items");
  container.innerHTML = "";

  wishlist.forEach(id=>{
    const game = games.find(g=>g.id===id);

    const div = document.createElement("div");
    div.innerHTML = `
      <h4>${game.title}</h4>
      <button onclick="addToCart(${id})">Add to Cart</button>
      <button onclick="removeFromWishlist(${id})">Remove</button>
      <hr>
    `;
    container.appendChild(div);
  });
}

window.removeFromCart = function(id){
  wishlist = wishlist.filter(i=>i!==id);
  updateWishlistBadge();
  renderWishlist();
}

/* ================= CHECKOUT ================= */
document.getElementById("checkout-btn")?.addEventListener("click", ()=>{
  if(cart.length===0){
    alert("Cart is empty");
    return;
  }
  showPage("checkout-page");
});

document.getElementById("checkout-form")?.addEventListener("submit", e=>{
  e.preventDefault();

  const email = document.getElementById("checkout-email").value;
  const card = document.getElementById("card-number").value;
  const expiry = document.getElementById("expiry-date").value;
  const cvv = document.getElementById("cvv").value;
  const errorDiv = document.getElementById("checkout-error");

  if(!/\S+@\S+\.\S+/.test(email)){
    errorDiv.textContent = "Invalid email";
    return;
  }
  if(!/^\d{16}$/.test(card)){
    errorDiv.textContent = "Card must be 16 digits";
    return;
  }
  if(!/^\d{2}\/\d{2}$/.test(expiry)){
    errorDiv.textContent = "Expiry must be MM/YY";
    return;
  }
  if(!/^\d{3,4}$/.test(cvv)){
    errorDiv.textContent = "Invalid CVV";
    return;
  }

  errorDiv.textContent = "";
  document.getElementById("processing-spinner").classList.remove("hidden");

  setTimeout(()=>{
    document.getElementById("processing-spinner").classList.add("hidden");
    generateReceipt(email);
  },2000);
});


/* ================= RECEIPT ================= */
function generateReceipt(email){
  const receiptDiv = document.getElementById("receipt-details");

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth()+1).padStart(2,'0');
  const dd = String(today.getDate()).padStart(2,'0');

  const orderNumber =
    `ORD-${yyyy}${mm}${dd}-${Math.floor(1000+Math.random()*9000)}`;

  let subtotal = 0;
  let itemsHTML = "";

  cart.forEach(item=>{
    const game = games.find(g=>g.id===item.id);
    const total = game.price * item.quantity;
    subtotal += total;
    itemsHTML += `<p>${game.title} x ${item.quantity} - $${total.toFixed(2)}</p>`;
  });

  const tax = subtotal * 0.13;
  const total = subtotal + tax;

  receiptDiv.innerHTML = `
    <p><strong>Order Number:</strong> ${orderNumber}</p>
    <p><strong>Order Date:</strong> ${dd}/${mm}/${yyyy}</p>
    <p><strong>Email:</strong> ${email}</p>
    <hr>
    ${itemsHTML}
    <hr>
    <p>Subtotal: $${subtotal.toFixed(2)}</p>
    <p>Tax (13%): $${tax.toFixed(2)}</p>
    <p><strong>Total: $${total.toFixed(2)}</strong></p>
  `;

  cart = [];
  updateCartBadge();
  renderCart();

  showPage("receipt-page");
}


/* ================= PAGE LOAD FIX ================= */
document.querySelectorAll("[data-page]").forEach(link=>{
  link.addEventListener("click", ()=>{
    if(link.dataset.page==="cart-page") renderCart();
    if(link.dataset.page==="wishlist-page") renderWishlist();
  });
  updateCartBadge();
updateWishlistBadge();
});

updateCartBadge();
updateWishlistBadge();
  })
