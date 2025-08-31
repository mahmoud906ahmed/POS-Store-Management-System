
let productNameInput = document.getElementById('productNameInput');
let productPriceInput = document.getElementById('productPriceInput');
let productImageInput = document.getElementById('productImageInput');
let eventAdd = document.getElementById('addButton');

// Get current products from localStorage
let productsContainer = JSON.parse(localStorage.getItem('myProducts')) || [];

// Add Product Function
function addProduct() {
  let file = productImageInput.files[0];
  let reader = new FileReader();

  reader.onloadend = function () {
    let productData = {
      name: productNameInput.value,
      price: productPriceInput.value,
      image: reader.result
    };

    productsContainer.push(productData);
    localStorage.setItem('myProducts', JSON.stringify(productsContainer));
    clearForm();
    alert("Product added successfully!");
  };

  if (file) {
    reader.readAsDataURL(file);
  } else {
    alert("Please upload an image file!");
  }
}

// Add event listener
eventAdd.addEventListener('click', addProduct);

function clearForm() {
  productNameInput.value = '';
  productPriceInput.value = '';
  productImageInput.value = '';
}





