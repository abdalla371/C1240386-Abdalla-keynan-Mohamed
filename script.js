signupForm = document.getElementById("signup-form");
signupName = document.getElementById("signup-name");
signupEmail = document.getElementById("signup-email");
signupPassword = document.getElementById("signup-password");
signupConfirm = document.getElementById("signup-confirm");
signupButton = document.querySelector("button");
const signupMsg = document.getElementById("signup-message");

isvalidatesignName = false;
isvalidatesignupEmail = false;
isvalidatesignupPassword = false;
isvalidatesignupConfirm = false;

document.addEventListener("DOMContentLoaded", () => {
  if (!signupForm || !signupMsg) return;

  // make sure we pick the button from THIS form (still same variable name)
  signupButton = signupForm.querySelector("button");

  function validateEmail(email) {
    return /[a-zA-Z0-9]+@gmail.com/.test(email);
  }

  function validatePassword(password) {
    if (password.length < 8) {
      return "Password must be at least 8 characters.";
    }
    if (!/[A-Z]/.test(password)) {
      return "password must contain atleast 1 capital letter";
    }
    if (!/[a-z]/.test(password)) {
      return "password must contain atleast 1 small letter";
    }
    if (!/[1-9]/.test(password)) {
      return "password must contain atleast 1 digit";
    }
    if (!/[^A-Za-z1-9]/.test(password)) {
      return "password must contain atleast one symbol";
    }
    return "";
  }

  function runNameValidation() {
    fname = signupName.value;
    if (fname.length >= 3 && fname.length <= 15) {
      signupName.style.border = "3px solid green";
      isvalidatesignName = true;
    } else {
      signupName.style.border = "3px solid red";
      isvalidatesignName = false;
    }
  }

  function runEmailValidation() {
    passText = signupEmail.value;
    validate = validateEmail(passText);
    if (validate) {
      signupEmail.style.border = "3px solid green";
      isvalidatesignupEmail = true;
    } else {
      signupEmail.style.border = "3px solid red";
      isvalidatesignupEmail = false;
    }
  }

  function runPasswordValidation() {
    passText = signupPassword.value;
    validate = validatePassword(passText);

    if (validate === "") {
      signupPassword.style.border = "3px solid green";
      isvalidatesignupPassword = true;
    } else {
      signupPassword.style.border = "3px solid red";
      isvalidatesignupPassword = false;
    }
  }

  function runConfirmValidation() {
    confirm = signupConfirm.value;
    if (confirm === signupPassword.value && confirm !== "") {
      signupConfirm.style.border = "3px solid green";
      isvalidatesignupConfirm = true;
    } else {
      signupConfirm.style.border = "3px solid red";
      isvalidatesignupConfirm = false;
      signupMsg.textContent = "Passwords do not match.";
      signupMsg.classList.add("error");
    }
  }

  // Attach input listeners ONCE (not inside submit)
  signupName.addEventListener("input", () => {
    signupMsg.textContent = "";
    signupMsg.className = "form-message";
    runNameValidation();
  });

  signupEmail.addEventListener("input", () => {
    signupMsg.textContent = "";
    signupMsg.className = "form-message";
    runEmailValidation();
  });

  signupPassword.addEventListener("input", () => {
    signupMsg.className = "form-message";
    runPasswordValidation();

    // show password error message live
    validate = validatePassword(signupPassword.value);
    if (validate !== "") {
      signupMsg.textContent = validate;
      signupMsg.classList.add("error");
    } else {
      signupMsg.textContent = "";
    }

    // password change can affect confirm validity
    // runConfirmValidation();
  });
  signupConfirm.addEventListener("input", () => {
    signupMsg.textContent = "";
    signupMsg.className = "form-message";
    runConfirmValidation();
  });
  // Use submit to decide success/fail (don't always redirect)
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    signupMsg.textContent = "";
    signupMsg.className = "form-message";

    if (
      !signupName.value ||
      !signupEmail.value ||
      !signupPassword.value ||
      !signupConfirm.value
    ) {
      signupMsg.textContent = "Please fill in all fields.";
      signupMsg.classList.add("error");
      return;
    }

    // run all validations on submit
    runNameValidation();
    runEmailValidation();
    runPasswordValidation();
    runConfirmValidation();

    // show password message if needed
    validate = validatePassword(signupPassword.value);
    if (validate !== "") {
      signupMsg.textContent = validate;
      signupMsg.classList.add("error");
      return;
    }

    if (
      isvalidatesignName &&
      isvalidatesignupEmail &&
      isvalidatesignupPassword &&
      isvalidatesignupConfirm
    ) {
      signupMsg.textContent = "Account created! Redirecting to Dashboard...";
      signupMsg.classList.add("success");

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1300);
    } else {
      signupMsg.textContent = "Please correct the highlighted fields.";
      signupMsg.classList.add("error");
    }
  });
});

//Add to cart
// Update the number shown in the cart icon
// In-memory cart (resets on page reload)
var cart = [];

// Update the cart count display
function updateCartCount() {
  // Find the cart count element on the page
  var cartCountElement = document.getElementById("cart-count");

  // If element doesn't exist, stop here
  if (!cartCountElement) {
    return;
  }

  // Start counting from 0
  var totalItems = 0;

  // Loop through each item in the cart
  for (var i = 0; i < cart.length; i++) {
    // Get the quantity of this item (use 1 if not set)
    var quantity = cart[i].quantity;
    if (quantity === undefined) {
      quantity = 1;
    }
    // Add to the total
    totalItems = totalItems + quantity;
  }

  // Show the total on the page
  cartCountElement.textContent = totalItems;
}

// Wait for page to load
document.addEventListener("DOMContentLoaded", function () {
  // Show current cart count
  updateCartCount();

  // Find all "Add to Cart" buttons
  var buttons = document.querySelectorAll(".add-to-cart");

  // Loop through each button
  for (var i = 0; i < buttons.length; i++) {
    var button = buttons[i];

    // Add click event to button
    button.addEventListener("click", function () {
      // Get product info from button
      var productName = this.getAttribute("data-name");
      var priceString = this.getAttribute("data-price");
      var productPrice = parseFloat(priceString);

      // Use the in-memory cart
      var foundProduct = null;
      for (var j = 0; j < cart.length; j++) {
        if (cart[j].name === productName) {
          foundProduct = cart[j];
          break;
        }
      }

      // If found, increase quantity
      if (foundProduct !== null) {
        if (foundProduct.quantity === undefined) {
          foundProduct.quantity = 1;
        }
        foundProduct.quantity = foundProduct.quantity + 1;
      }
      // If not found, add new product
      else {
        var newProduct = {
          name: productName,
          price: productPrice,
          quantity: 1,
        };
        cart.push(newProduct);
      }

      // Update display
      updateCartCount();

      // Show "Added!" message
      var originalText = this.textContent;
      this.textContent = "Added!";
      this.disabled = true;

      // Store button reference
      var clickedButton = this;

      // Reset button after delay
      setTimeout(function () {
        clickedButton.textContent = originalText;
        clickedButton.disabled = false;
      }, 800);
    });
  }
});
