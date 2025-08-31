// toggel sid navbar
let menu = document.querySelector('#menu-icon');
let sidenavbar = document.querySelector('.side-navbar');
let content = document.querySelector('.content');

menu.onclick = () => {
  sidenavbar.classList.toggle('active');
  content.classList.toggle('active');
}

// mobile and tablet (only)
const toggleBtn = document.getElementById("mobile-toggle-btn");
const lists = document.getElementById("mobile-navbar-alt");

toggleBtn.onclick = () => {
  lists.classList.toggle("show");

  if (lists.classList.contains("show")) {
    toggleBtn.textContent = "✖";
  } else {
    toggleBtn.textContent = "☰";
  }
};


// scroll items
let scrollContainer = document.querySelector('.horizontal-scroll');

scrollContainer.addEventListener('mousedown', () => scrollContainer.style.cursor = 'grabbing');
scrollContainer.addEventListener('mouseup', () => scrollContainer.style.cursor = 'grab');
scrollContainer.addEventListener('mousemove', (e) => {
  if (e.buttons === 1) {
    scrollContainer.scrollLeft -= e.movementX;
  }
});


const filterButtons = document.querySelectorAll('.item');
const sections = {
  All: document.querySelector('.all'),
  Soup: document.querySelector('.soup'),
  Breakfast: document.querySelector('.BreakFast'),
  Pasta: document.querySelector('.Pasta'),
  Chicken: document.querySelector('.chicken'),
  Meat: document.querySelector('.meat'),
  Burger: document.querySelector('.burger')
};

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.id;

    filterButtons.forEach(btn => btn.classList.remove('active-item'));

    button.classList.add('active-item');

    if (selected === 'All') {
      for (let key in sections) {
        sections[key].style.display = 'flex';
      }
    }
    else {
      for (let key in sections) {
        sections[key].style.display = (key === selected) ? 'flex' : 'none';
      }
    }
  });
});


// add product 

let orderList = document.querySelector('.order-list');
let productButtons = document.querySelectorAll('.product button');
let order = JSON.parse(localStorage.getItem('order')) || [];
let partTotal = document.getElementById('part-total-price');
productButtons.forEach(btn => {
  btn.addEventListener('click', () => {

    //   check login
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      const box = document.querySelector(".message-box");
      const text = document.getElementById("message-text");
      box.style.display = "block";
      text.textContent = "Please log in first to add items to your cart.";

      setTimeout(() => {
        box.style.display = "none";
      }, 5000);
      return;
    }

    //  Add to cart
    let card = btn.closest('.card-body');
    let title = card.querySelector('.card-title').innerText;
    let price = parseFloat(card.querySelector('span').innerText.replace('$', ''));

    let item = order.find(p => p.title === title);
    item ? item.quantity++ : order.push({ title, price, quantity: 1 });
    updateAndShow();
  });
});

orderList.addEventListener('click', e => {
  let i = +e.target.dataset.index;
  if (e.target.classList.contains('plus')) order[i].quantity++;
  if (e.target.classList.contains('minus') && order[i].quantity > 1) order[i].quantity--;
  if (e.target.classList.contains('delete')) order.splice(i, 1);
  updateAndShow();
});

function updateAndShow() {
  localStorage.setItem('order', JSON.stringify(order));
  showOrders();
}

function showOrders() {
  orderList.innerHTML = '';
  let total = 0;

  document.querySelectorAll('.item-count').forEach(span => span.textContent = '0');

  for (let i = 0; i < order.length; i++) {
    let item = order[i];
    total += item.price * item.quantity;

    // add count to shoping icon 
    let allCards = document.querySelectorAll('.card-body');
    allCards.forEach(card => {
      let cardTitle = card.querySelector('.card-title').innerText;
      if (cardTitle === item.title) {
        let countSpan = card.querySelector('.item-count');
        if (countSpan) countSpan.textContent = item.quantity;
      }
    });


    orderList.innerHTML += `
      <hr/>
      <div class="d-flex justify-content-between flex-column mx-3">
        <div class="w-100"><strong>${item.title}</strong> x${item.quantity}</div>
        <div class="w-100 d-flex justify-content-between align-items-center">
          <div class="w-100 d-flex justify-content-center">
            <button class="btn btn-sm btn-outline-secondary ms-1 plus" data-index="${i}">+</button>
            <button class="btn btn-sm btn-outline-secondary ms-1 minus" data-index="${i}">-</button>
            <button class="btn btn-sm btn-outline-danger ms-2 delete" data-index="${i}">🗑️</button>
          </div>
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      </div>
    `;
  }

  const totalBox = document.querySelector('.total-box');
  if (totalBox) {
    totalBox.innerHTML = `Total amount: $${total.toFixed(2)}`;
  }
}
showOrders()

// order type  
let selectedOrderType = "Dine in"; 

document.querySelectorAll('.order-type-option').forEach(option => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.order-type-option').forEach(el => el.classList.remove('active'));
    option.classList.add('active');
    selectedOrderType = option.innerText.trim();
  });
});


//  Place Order: Clear cart and UI
document.addEventListener("DOMContentLoaded", function () {
  const placeOrderBtn = document.getElementById("place-order");
  const box = document.getElementById("place-message-box");
  const text = document.getElementById("place-message-text");
  const closeBtn = document.getElementById("close-place-message");

  if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", () => {
      const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
      if (order.length === 0 || !loggedInUser) return;

      const allOrders = JSON.parse(localStorage.getItem("allOrders")) || [];

      allOrders.push({
        username: loggedInUser.username,
        firstname: loggedInUser.firstName,
        phone: loggedInUser.phone,
        order: order,
        date: new Date().toLocaleString(),
        status: "pending",
        orderType: selectedOrderType  
      });

      localStorage.setItem("allOrders", JSON.stringify(allOrders));

      localStorage.removeItem("order");
      order = [];
      showOrders();
      document.querySelectorAll('.item-count').forEach(span => span.textContent = '0');

      if (box && text) {
        text.textContent = "Order placed successfully!";
        box.style.display = "block";

        closeBtn.addEventListener("click", () => {
          box.style.display = "none";
        });

        setTimeout(() => {
          box.style.display = "none";
        }, 2000);
      }
    });
  }
});



// btn close massage
document.addEventListener("DOMContentLoaded", () => {
  const closeBtn = document.querySelector(".close-icon");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      document.querySelector(".message-box").style.display = "none";
    });
  }
});


//  See  shoping icon when logging in
document.addEventListener("DOMContentLoaded", function () {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const counters = document.querySelectorAll('.item-count');

  counters.forEach(counter => {
    counter.style.display = loggedInUser ? 'inline-block' : 'none';
  });
});


// welcome msg 
function showWelcomeMessage(type, text) {
  const box = document.getElementById("welcome-message-box");
  const msgText = document.getElementById("welcome-message-text");

  box.style.backgroundColor = type === "success" ? "#4CAF50" : "#f44336";
  msgText.textContent = text;

  box.classList.add("show");

  document.querySelector(".close-icon").onclick = () => {
    box.classList.remove("show");
  };

  setTimeout(() => {
    box.classList.remove("show");
  }, 5000);
}

document.addEventListener("DOMContentLoaded", function () {
  const message = localStorage.getItem("welcomeMessage");
  if (message) {
    showWelcomeMessage("success", message);
    localStorage.removeItem("welcomeMessage");
  }
});

// View profile when logging in for desktop and mobile
document.addEventListener("DOMContentLoaded", function () {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (loggedInUser) {
    // desktop
    const authDesktop = document.getElementById("auth-desktop");
    if (authDesktop) {
      authDesktop.innerHTML = `
       <div id="user-toggle-desktop" class="user-info d-flex align-items-center gap-2 w-auto" style="cursor: pointer;">
       <i class="fas fa-user-circle" style="font-size: 22px; color: seagreen;"></i>
      <span>Hi,${loggedInUser.username}</span>
     </div>`
    };

    // mobile
    const authMobile = document.getElementById("auth-mobile");
    if (authMobile) {
      authMobile.innerHTML = `
        <div  id="user-toggle-mobile"  class="user-info d-flex pt-2 align-items-center gap-2 w-auto" >
          <i class="fas fa-user-circle" style="font-size: 22px;"></i>
          <span style="cursor: pointer; ">Hi,${loggedInUser.username}</span>
        </div>
      `;
    }
  }
});


// search
document.getElementById("search-input").addEventListener("input", function () {
  const searchValue = this.value.toLowerCase();
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const title = product.querySelector(".card-title").innerText.toLowerCase();

    if (title.includes(searchValue)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});


// drop down mwnu profile
document.addEventListener("DOMContentLoaded", function () {
  const userToggles = document.querySelectorAll("#user-toggle-desktop, #user-toggle-mobile");
  const dropdownMenu = document.getElementById("user-menu");


  userToggles.forEach(toggle => {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle("active");
    });
  });

  document.addEventListener("click", (e) => {
    if (!dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.remove("active");
    }
  });
});


// logout
document.addEventListener("DOMContentLoaded", function () {
  const logoutBtn = document.getElementById("logout");


  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.reload();
  });

});


// dark mode
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("mode-toggle");

  // تغيير الوضع حسب حالة الزرار
  toggle.addEventListener("change", function () {
    if (this.checked) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  });

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    toggle.checked = true;
  }
});


// BOX ADMIN
document.getElementById("admin-link-desktop").addEventListener("click", function () {
  document.getElementById("admin-modal").style.display = "flex";
});
document.getElementById("admin-link-mobile").addEventListener("click", function () {
  document.getElementById("admin-modal").style.display = "flex";
});

document.getElementById("admin-cancel").addEventListener("click", function () {
  document.getElementById("admin-modal").style.display = "none";
  document.getElementById("admin-error").style.display = "none";
  document.getElementById("admin-password").value = '';
});

document.getElementById("admin-submit").addEventListener("click", function () {
  const enteredPassword = document.getElementById("admin-password").value;
  if (enteredPassword === "Mahmoud Al-malabi") {
    window.location.href = "admin.html";
  } else {
    document.getElementById("admin-error").style.display = "block";
  }
});

// Enter key support
document.getElementById("admin-password").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    document.getElementById("admin-submit").click();
  }
});


// Get products from localStorage
let productsContainer = JSON.parse(localStorage.getItem('myProducts')) || [];

function displayProducts() {
  let box = '';
  for (let i = 0; i < productsContainer.length; i++) {
    box += `
      <div class="product p-3 col-md-4">
        <div class="card shadow-sm bg-white p-3 h-100">
          <div class="image-wrapper">
            <img src="${productsContainer[i].image}" class="card-img-top" alt="Product">
          </div>
          <div class="card-body p-0 pt-3">
            <p class="card-title text-black">${productsContainer[i].name}</p>
            <div class="d-flex flex-row justify-content-between align-items-center pb-2">
              <span class="text-success fw-bold">$${productsContainer[i].price}</span>
              <a href="#place-order" class="position-relative">
                <span class="shopping-icon mt-1">
                  <i class="fas fa-shopping-cart text-white"></i>
                </span>
                <span class="item-count translate-middle badge rounded-pill bg-danger">0</span>
              </a>
            </div>
            <button class="btn btn-success w-100 text-black mt-2 add-to-cart-btn">Add To Cart</button>
          </div>
        </div>
      </div>`;
  }

  document.getElementById('productsRow').insertAdjacentHTML('afterbegin', box);
}
// Call on page load
window.addEventListener("DOMContentLoaded", displayProducts);



