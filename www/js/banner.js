// Function to fetch the latest banner image URL and link from the PHP API
function fetchBanner() {
  console.log("Fetching banner...");

  fetch("https://epink.health/api/get_banner.php")
    .then((response) => response.json())
    .then((data) => {
      // Check if we received valid image and link data
      if (data.image_url && data.redirect_url) {
        console.log("Banner data received:", data);

        // Set the banner image dynamically
        document.getElementById("dynamic-banner-image").src = data.image_url;

        // Update the clickable link
        document
          .getElementById("banner-link")
          .setAttribute("href", data.redirect_url);
      } else {
        console.log("Invalid banner data received.");
      }
    })
    .catch((error) => {
      console.error("Error fetching banner:", error);
    });
}

// Call fetchBanner on page load
document.addEventListener("DOMContentLoaded", fetchBanner);

document.addEventListener("DOMContentLoaded", function () {
  // Full name validation
  var fullnameInput = document.getElementById("register_fullname");
  var fullnameErrorMessage = document.getElementById("fullname_error");

  fullnameInput.addEventListener("input", function () {
    var namePattern = /^[A-Za-z -]+$/;

    if (this.value.length > 0 && !namePattern.test(this.value)) {
      fullnameErrorMessage.style.display = "inline";
      this.style.borderColor = "red";
    } else {
      fullnameErrorMessage.style.display = "none";
      this.style.borderColor = "";
    }
  });

  // Phone number validation
  var phoneInput = document.getElementById("register_phonenumber");
  var phoneErrorMessage = document.getElementById("phonenumber_error");

  phoneInput.addEventListener("input", function () {
    var phonePattern = /^\d{7,15}$/;

    if (this.value.length > 0 && !phonePattern.test(this.value)) {
      phoneErrorMessage.style.display = "inline";
      this.style.borderColor = "red";
    } else {
      phoneErrorMessage.style.display = "none";
      this.style.borderColor = "";
    }
  });

  // Password validation
  var passwordInput = document.getElementById("register_password");
  var passwordErrorMessage = document.getElementById("password_error");

  passwordInput.addEventListener("input", function () {
    var passwordPattern = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/; // At least 8 characters, 1 uppercase letter, and 1 digit
    if (this.value.length > 0 && !passwordPattern.test(this.value)) {
      passwordErrorMessage.style.display = "inline";
      this.style.borderColor = "red";
    } else {
      passwordErrorMessage.style.display = "none";
      this.style.borderColor = "";
    }
  });

  // Password match validation
  var confirmPasswordInput = document.getElementById("register_password_two");
  var passwordMatchErrorMessage = document.getElementById(
    "password_match_error"
  );

  confirmPasswordInput.addEventListener("input", function () {
    if (this.value !== passwordInput.value) {
      passwordMatchErrorMessage.style.display = "inline";
      this.style.borderColor = "red";
    } else {
      passwordMatchErrorMessage.style.display = "none";
      this.style.borderColor = "";
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // Password validation
  var passwordInput = document.getElementById("register_password");
  var passwordErrorMessage = document.getElementById("password_error");

  passwordInput.addEventListener("input", function () {
    // Updated regex: At least 1 uppercase, 1 lowercase, 1 special character, and at least 8 characters in total
    var passwordPattern =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*()_+={}\[\]:;"'<>,.?/\\|])[A-Za-z\d!@#$%^&*()_+={}\[\]:;"'<>,.?/\\|]{8,}$/;

    if (this.value.length > 0 && !passwordPattern.test(this.value)) {
      passwordErrorMessage.style.display = "inline";
      this.style.borderColor = "red";
    } else {
      passwordErrorMessage.style.display = "none";
      this.style.borderColor = "";
    }
  });

  // Password match validation
  var confirmPasswordInput = document.getElementById("register_password_two");
  var passwordMatchErrorMessage = document.getElementById(
    "password_match_error"
  );

  confirmPasswordInput.addEventListener("input", function () {
    if (this.value !== passwordInput.value) {
      passwordMatchErrorMessage.style.display = "inline";
      this.style.borderColor = "red";
    } else {
      passwordMatchErrorMessage.style.display = "none";
      this.style.borderColor = "";
    }
  });
});
