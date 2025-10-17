function login(event) {
  showLoading();
  event.preventDefault();

  var dataToPost = getFormData("loginform", "login");
  var login = new XMLHttpRequest();

  login.open("POST", serverUrl, true);
  login.setRequestHeader("Content-type", "application/x-www-form-urlencoded");

  login.onload = function () {
    if (login.status == 200) {
      var json = login.responseText;
      var response = JSON.parse(json);
      console.log("Response", response);

      if (response.status == "success") {

        authUser = response;
        console.log("User Type", authUser);

        if (
          authUser.type == 0 ||
          authUser.type == 6 ||
          authUser.type == 2 ||
          authUser.type == 1
        ) {
          localStorage.setItem(app.name + "_login_token", response.login_token);
          loadingResponse(response.message);

          // Show success modal after login
          document.getElementById("successMessage").textContent =
            response.message || "You have logged in successfully.";
          document.getElementById("modalOverlay").style.display = "block";

          // Hide modal and reload page after 1.5 seconds
          setTimeout(function () {
            document.getElementById("modalOverlay").style.display = "none";
            location.reload(); // Reload the page after login
          }, 1500);
        } else {
          loadingResponse("This app is for customer only");
        }
      }else if (response.status === "fail") {
        if (response.email_verified === "0") {
          hide("login");
          show("register")
          hide("register_selection")
          show("otpPage");
          document.getElementById("registered_email").value = response.email;
          hideLoading();
          return;
        }
      }
      else {
        loadingResponse(response.message);
      }
    } else {
      instaResponse("Failed to connect to our server. Try again later.");
    }
    hideLoading();
  };

  login.onerror = function () {
    instaResponse("A network error occurred. Please try again.");
    hideLoading();
  };

  login.send(dataToPost);
}

// Register account with OTP verification
function register() {
  showLoading(); // Show loading spinner
  event.preventDefault();

  var dataToPost = getFormData("registerform", "register"); // Get form data
  var register = new XMLHttpRequest();
  register.open("POST", serverUrl + "/register", true); // Ensure correct endpoint for registration
  register.setRequestHeader(
    "Content-type",
    "application/x-www-form-urlencoded"
  );

  register.onload = function () {
    if (register.status == 200) {
      var json = register.responseText;
      var response = JSON.parse(json);

      if (response.status == "success") {
        // Check if phone is already registered
        if (response.phone_status == "exists") {
          instaResponse("This phone number is already registered.");
          hideLoading();
          return; // Stay on the registration form
        }

        // Check if email is already registered
        if (response.email_status == "exists") {
          instaResponse("This email is already registered.");
          hideLoading();
          return; // Stay on the registration form
        }

        // Send OTP to the user's email
        sendOTP(response.email); // Send OTP function

        // Hide registration form and show OTP verification page
        hide("registerformbox");
        show("otpPage");

        document.getElementById("registered_email").value = response.email;
        hideLoading();
      } else {
        loadingResponse(response.message); // Show failure message
        hideLoading();
      }
    } else if (register.status == 404) {
      instaResponse("Failed to connect to our server. Try again later.");
      hideLoading();
    } else {
      instaResponse("Failed to connect to our server. Try again later.");
      hideLoading();
    }
  };

  register.send(dataToPost); // Send registration data
}

// Send OTP to the email
function sendOTP(email) {
  var otpRequest = new XMLHttpRequest();
  otpRequest.open("POST", serverUrl + "/sendOTP", true); // Ensure correct endpoint for sending OTP
  otpRequest.setRequestHeader(
    "Content-type",
    "application/x-www-form-urlencoded"
  );

  otpRequest.onload = function () {
    if (otpRequest.status == 200) {
      var json = otpRequest.responseText;
      var response = JSON.parse(json);

      if (response.status == "success") {
        instaResponse("OTP has been sent to your email.");
      } else {
        instaResponse("Error sending OTP: " + response.message);
      }
    } else {
      instaResponse("Failed to connect to our server. Try again later.");
    }
  };

  otpRequest.send("email=" + email); // Send email for OTP generation
}

// Verify OTP and complete registration
function verifyOTP() {
  showLoading(); // Show loading spinner
  event.preventDefault();

  var dataToPost = getFormData("otpForm", "verifyOTP"); // Get OTP from form
  var verify = new XMLHttpRequest();
  verify.open("POST", serverUrl + "/verifyOTP", true); // Ensure correct endpoint for OTP verification
  verify.setRequestHeader("Content-type", "application/x-www-form-urlencoded");

  verify.onload = function () {
    if (verify.status == 200) {
      var json = verify.responseText;
      var response = JSON.parse(json);

      if (response.status == "success") {
        // Proceed to complete registration after OTP is verified
        var pubToken = response.public_token;
        var secToken = response.secret_token;

        // Store login tokens
        localStorage.setItem(app.name + "_login_token", response.login_token);

        // Create session using the login tokens
        ConnectyCube.createSession()
          .then((session) => {
            const userProfile = {
              login: pubToken,
              password: secToken,
            };

            // Sign up the user and log them in
            ConnectyCube.users
              .signup(userProfile)
              .then((user) => {
                location.reload(); // Reload the page after successful login
              })
              .catch((error) => {
                console.log(error);
                instaResponse("Error during user creation.");
                location.reload();
              });
          })
          .catch((error) => {
            console.log(error);
            instaResponse("Error creating session.");
          });

        hideLoading();
      } else {
        loadingResponse(response.message); // Show failure message
        hideLoading();
      }
    } else if (verify.status == 404) {
      instaResponse("Failed to connect to our server. Try again later.");
      hideLoading();
    } else {
      instaResponse("Failed to connect to our server. Try again later.");
      hideLoading();
    }
  };

  verify.send(dataToPost); // Send OTP verification data
}

function resendOTP(event) {
  event.preventDefault();

  // Get the email from the registered email input
  var email =
    document.getElementById("registered_email_to_resend").value ||
    document.getElementById("registered_email").value;

  if (!email) {
    instaResponse("Email is required to resend OTP.");
    return;
  }

  showLoading();

  var dataToPost =
    "registered_email=" + encodeURIComponent(email) + "&resendOTP=true";
  var resendRequest = new XMLHttpRequest();

  resendRequest.open("POST", serverUrl + "/resendOTP", true);
  resendRequest.setRequestHeader(
    "Content-type",
    "application/x-www-form-urlencoded"
  );

  resendRequest.onload = function () {
    hideLoading();

    if (resendRequest.status == 200) {
      var response = JSON.parse(resendRequest.responseText);

      if (response.status == "success") {
        document.getElementById("resend_message").innerText =
          "OTP sent successfully.";
        document.getElementById("resend_message").style.color = "green";
      } else {
        document.getElementById("resend_message").innerText = response.message;
        document.getElementById("resend_message").style.color = "red";
      }
    } else {
      instaResponse("Failed to connect to our server. Try again later.");
    }
  };

  resendRequest.send(dataToPost);
}

// Ensure event listener is attached
document
  .getElementById("resend_submit_button")
  .addEventListener("click", resendOTP);
