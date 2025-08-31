document.addEventListener("DOMContentLoaded", function () {
  const ordersList = document.getElementById("orders-list");
  const filterButtons = document.querySelectorAll(".filter-btn");
  let allOrders = JSON.parse(localStorage.getItem("allOrders")) || [];

  allOrders = allOrders.map(order => {
    if (!order.status) order.status = "pending";
    return order;
  });
  localStorage.setItem("allOrders", JSON.stringify(allOrders));

  renderOrders("all");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const selected = btn.dataset.status;
      filterCards(selected);
    });
  });

  function renderOrders() {
    ordersList.innerHTML = "";

    if (allOrders.length === 0) {
      ordersList.innerHTML = `<p class='text-center text-muted'>No orders found.</p>`;
      return;
    }

    allOrders.forEach((orderObj, index) => {
      let itemsHTML = "";
      let totalPrice = 0;

      orderObj.order.forEach(item => {
        itemsHTML += `<li>${item.title} × ${item.quantity}</li>`;
        totalPrice += item.price * item.quantity;
      });

      const status = orderObj.status || "pending";

      const card = document.createElement("div");
      card.className = `order-card`;
      card.setAttribute("data-status", status);

      card.innerHTML = `
      
        <h5><i class="fas fa-user-circle"></i> ${orderObj.username} ${orderObj.firstname || ""}</h5>
        <p><i class="fas fa-phone text-danger"></i> ${orderObj.phone}</p>
        <p><strong>Date:</strong> ${orderObj.date}</p>
        <p><strong>Type:</strong> ${orderObj.orderType}</p> <!-- ✅ النوع هنا -->
        <ul>${itemsHTML}</ul>
        <p><strong>Total:</strong> $${totalPrice.toFixed(2)}</p>
        <p><strong>Status:</strong> <span class="badge ${getStatusClass(status)}">${status}</span></p>
        <div class="d-flex gap-2 mt-2">
          <button class="btn btn-success btn-sm" onclick="updateOrderStatus(${index}, 'done')">✅ Done</button>
          <button class="btn btn-danger btn-sm" onclick="updateOrderStatus(${index}, 'canceled')">❌ Cancel</button>
          <button class="btn btn-danger btn-sm delete-btn" data-index="${index}">🗑️ Delete</button>
        </div>
      `;

      ordersList.appendChild(card);
    });
    bindDeleteButtons()
  }

  function filterCards(status) {
    const cards = document.querySelectorAll(".order-card");
    cards.forEach(card => {
      const cardStatus = card.dataset.status;
      card.style.display = (status === "all" || cardStatus === status) ? "block" : "none";
    });
  }

  window.updateOrderStatus = function (index, newStatus) {
    allOrders[index].status = newStatus;
    localStorage.setItem("allOrders", JSON.stringify(allOrders));
    location.reload();
  };

  function getStatusClass(status) {
    switch (status) {
      case 'done': return 'bg-success';
      case 'canceled': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
});

// DELETE OEDER
function bindDeleteButtons() {
  const deleteButtons = document.querySelectorAll(".delete-btn");

  deleteButtons.forEach(button => {
    button.addEventListener("click", function () {
      const index = this.dataset.index;
      if (true) {
        const allOrders = JSON.parse(localStorage.getItem("allOrders")) || [];
        allOrders.splice(index, 1);
        localStorage.setItem("allOrders", JSON.stringify(allOrders));
        location.reload(); // أو renderOrders(filteredOrders) لو عندك فلترة
      }
    });
  });
}


