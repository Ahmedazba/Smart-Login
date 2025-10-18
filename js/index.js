
// Elements
let signInEmail = document.getElementById("inpuSignIntEmail");
let signInPassword = document.getElementById("inpuSignInPassword");
let signName = document.getElementById("inputSignName");
let signEmail = document.getElementById("inputSignEmail");
let signPass = document.getElementById("inputSignPassword");
let existMsg = document.getElementById("exist");

let registerArray = [];

// // ====================== HOME PAGE ====================== // //
let User = localStorage.getItem("sessionUsername");
if (User && document.getElementById("UseAccount")) {
  document.getElementById("UseAccount").innerHTML = "Welcome " + User;
}


// // ====================== LOGIN ====================== // //
function checkLogin() {
  return !(signInEmail.value == "" || signInPassword.value == "");
}

function login() {
  if (!checkLogin()) {
    document.getElementById("incorrect").innerHTML =
      '<span class="text-danger m-3">required Enter Correct Data</span>';
    return false;
  }

  let Email = signInEmail.value;
  let Pass = signInPassword.value;

  for (let i = 0; i < registerArray.length; i++) {
    if (
      registerArray[i].email.toLowerCase() == Email.toLowerCase() &&
      registerArray[i].password === Pass
    ) {
      localStorage.setItem("sessionUsername", registerArray[i].name);

      // Navigate to home.html
      location.replace("./pages/home.html");
      return;
    }
  }

  document.getElementById("incorrect").innerHTML =
    '<span class="p-2 text-danger">Incorrect email or password</span>';
}

// // ====================== LOGOUT ======================
function logout() {
  localStorage.removeItem("sessionUsername");
  location.replace("../index.html");
}



if (localStorage.getItem("users") == null) {
  registerArray = [];
} else {
  registerArray = JSON.parse(localStorage.getItem("users"));
}


let nameRegex = /^[A-Za-z\s]{3,}$/;
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let passRegex = /^(?=.*[0-9])(?=.*[A-Za-z]).{6,}$/;

// ====== Validation Functions ======
function validateName() {
  if (nameRegex.test(signName.value.trim())) {
    signName.classList.add("is-valid");
    signName.classList.remove("is-invalid");
    return true;
  } else {
    signName.classList.add("is-invalid");
    signName.classList.remove("is-valid");
    return false;
  }
}

function validateEmail() {
  if (emailRegex.test(signEmail.value.trim())) {
    signEmail.classList.add("is-valid");
    signEmail.classList.remove("is-invalid");
    return true;
  } else {
    signEmail.classList.add("is-invalid");
    signEmail.classList.remove("is-valid");
    return false;
  }
}

function validatePassword() {
  if (passRegex.test(signPass.value.trim())) {
    signPass.classList.add("is-valid");
    signPass.classList.remove("is-invalid");
    return true;
  } else {
    signPass.classList.add("is-invalid");
    signPass.classList.remove("is-valid");
    return false;
  }
}

// ====== Check Email ======
function emailExists(email) {
  for (let i = 0; i < registerArray.length; i++) {
    if (registerArray[i].email.toLowerCase() === email.toLowerCase()) {
      return true;
    }
  }
  return false;
}

// ====== sign-up ======
function signUp() {
  if (!validateName() || !validateEmail() || !validatePassword()) {
    existMsg.innerHTML =
      '<span class="text-danger">Please Enter Correct Information</span>';
    return false;
  }

  if (emailExists(signEmail.value)) {
    existMsg.innerHTML =
      '<span class="text-danger">Email already exists</span>';
    return false;
  }

  let newUser = {
    name: signName.value.trim(),
    email: signEmail.value.trim(),
    password: signPass.value.trim(),
  };

  registerArray.push(newUser);
  localStorage.setItem("users", JSON.stringify(registerArray));

  existMsg.innerHTML =
    '<span class="text-success">Registration successful! Redirecting...</span>';


  signName.value = "";
  signEmail.value = "";
  signPass.value = "";
  signName.classList.remove("is-valid");
  signEmail.classList.remove("is-valid");
  signPass.classList.remove("is-valid");

}


signName.addEventListener("input", validateName);
signEmail.addEventListener("input", validateEmail);
signPass.addEventListener("input", validatePassword);

