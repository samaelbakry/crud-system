// ===== DOM Elements ===== //
var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productCategory = document.getElementById("productCategory");
var productDescription = document.getElementById("productDescription");
var productSearch = document.getElementById("productSearch");
var productImage = document.getElementById("productImage");
var addBtn = document.getElementById("add");
var updateBtn = document.getElementById("update");

var productItems = [];

// ===== Load Stored Data from LocalStorage ===== //
if (localStorage.getItem("productArray") !== null) {
  productItems = JSON.parse(localStorage.getItem("productArray"));
  displayProduct(productItems);
}

// ===== Event Listeners ===== //
addBtn.addEventListener("click", function () {
  if (checkValidation()) {
    addProduct();
  }
});
updateBtn.addEventListener("click", function () {
  updateProducts();
});
productSearch.addEventListener("input", function () {
  searchProduct();
});

// ===== Add New Product ===== /
function addProduct() {
  if (checkValidation()) {
    var products = {
      name: productName.value.trim(),
      price: productPrice.value,
      category: productCategory.value,
      description: productDescription.value,
      image: `./imgs/${productImage.files.length > 0 ? productImage.files[0].name: "ícone PNG.JPEG" }`,
    };
    productItems.push(products);
    localStorage.setItem("productArray", JSON.stringify(productItems));
    removeValue();
    displayProduct(productItems);
  }
}

// ===== Reset Input Fields After Submit ===== //
function removeValue() {
  productName.value = "";
  productCategory.value = "";
  productPrice.value = "";
  productDescription.value = "";
  productImage.value = "";
  productCategory.classList.remove("is-valid");
  productPrice.classList.remove("is-valid");
  productDescription.classList.remove("is-valid");
  productImage.classList.remove("is-valid");
}

// ===== Render Products on Page ===== //

function displayProduct(array) {
  var cartona = "";
  for (var i = 0; i < array.length; i++) {
    var realLength = productItems.length;
    var realIndex = productItems.indexOf(array[i]);
    cartona += ` 
     <div class="col-md-3">
                    <div class="card position-relative shadow">
                        <img src="${array[i].image}" class="card-img-top" alt="photo"></img>
                        <div class="card-body">
                        <span class="badge text-bg-primary position-absolute top-0 end-0 m-1">${array[i].category}</span>
                            <h5 class="card-title">${array[i].name}</h5>
                            <p class="card-text"> ${array[i].description} </p>
                            <div class="d-flex justify-content-between">
                                <h3 class="text-primary">${array[i].price}</h3>
                                <div class="d-flex">
                                    <button onclick="deleteProduct(${realIndex})" class="btn btn-outline-danger rounded-end-0">
                                        <i class="fa-solid fa-trash"></i>
                                    </button>
                                    <button onclick="getValuesToUpDate(${realIndex})" class="btn btn-outline-warning rounded-start-0">
                                        <i class="fa-solid fa-edit"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
  }
  document.getElementById("count").innerHTML = realLength + "product";
  document.getElementById("products-row").innerHTML = cartona;
}
// ===== Delete Product ===== //

function deleteProduct(index) {
  productItems.splice(index, 1);
  localStorage.setItem("productArray", JSON.stringify(productItems));
  displayProduct(productItems);
}
// ===== Search Products by Name ===== //
function searchProduct() {
  var searchArray = [];
  for (var i = 0; i < productItems.length; i++) {
    if (
      productItems[i].name .toLowerCase() .includes(productSearch.value.trim().toLowerCase()) == true ) {
      searchArray.push(productItems[i]);
    }
  }
  displayProduct(searchArray);
}

var updateIndex;

// ===== Load Product Data into Form for Editing ===== /
function getValuesToUpDate(i) {
  updateIndex = i;
  productName.value = productItems[i].name;
  productPrice.value = productItems[i].price;
  productDescription.value = productItems[i].description;
  productCategory.value = productItems[i].category;
  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
}

// ===== Apply Edited Product Data ===== //
function updateProducts() {
  productItems[updateIndex].name = productName.value;
  productItems[updateIndex].price = productPrice.value;
  productItems[updateIndex].description = productDescription.value;
  productItems[updateIndex].category = productCategory.value;
  productItems[updateIndex].image = `./imgs/${productImage.files.length > 0 ? productImage.files[0].name : "ícone PNG"}`;
  displayProduct(productItems);
  localStorage.setItem("productArray", JSON.stringify(productItems));
  removeValue();
  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
}

// ===== Input Validation ===== //
function validation(input, msg) {
  var regex = {
    productName: /^[A-Za-z0-9 ]{4,20}$/,
    productCategory: /^(men|women|casual)$/i,
    productPrice: /^\d{4,8}$/,
    productDescription: /^[a-zA-Z ]{5,100}$/,
  };
  var error = document.getElementById(msg);
  if (regex[input.id].test(input.value) == true) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    error.classList.add("d-none");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    error.classList.remove("d-none");
    return false;
  }
}
function checkValidation() {
  if (
    validation(productName, "prodMsg") &&
    validation(productCategory, "catMsg") &&
    validation(productPrice, "pricMsg") &&
    validation(productDescription, "descMsg")
  ) {
    return true;
  } else {
    return false;
  }
}
