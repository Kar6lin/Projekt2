// najdeme si formulář a inputy
const form = document.getElementById("registerForm");
const password = document.getElementById("password");
const passwordConfirm = document.getElementById("passwordConfirm");

// nastavíme zelený nebo červený rámeček
function setValid(el, isValid) {
  if (!el) return;
  if (isValid) {
    el.classList.add("is-valid"); // zelený rámeček
    el.classList.remove("is-invalid");
  } else {
    el.classList.add("is-invalid"); // červený rámeček
    el.classList.remove("is-valid");
  }
}

// smažeme validaci
function clearValidation(el) {
  if (!el) return;
  el.classList.remove("is-valid", "is-invalid");
}

// kontrola hesel
function checkPasswords() {
  if (!password || !passwordConfirm) return;

  const pass = password.value.trim();
  const confirm = passwordConfirm.value.trim();

  // když jsou obě prázdná -> neutrální
  if (pass === "" && confirm === "") {
    clearValidation(password);
    clearValidation(passwordConfirm);
    return;
  }

  // když jsou vyplněná a stejná -> oba zelené
  if (pass !== "" && pass === confirm) {
    setValid(password, true);
    setValid(passwordConfirm, true);
  }
  // když jsou vyplněná a neshodují se -> oba červené
  else if (pass !== "" && confirm !== "" && pass !== confirm) {
    setValid(password, false);
    setValid(passwordConfirm, false);
  }
  // když je vyplněné jen jedno z polí -> neutrální
  else {
    clearValidation(password);
    clearValidation(passwordConfirm);
  }
}

// změny v obou polích
if (password) {
  password.addEventListener("input", checkPasswords);
}
if (passwordConfirm) {
  passwordConfirm.addEventListener("input", checkPasswords);
}

// když se odešle formulář
if (form) {
  form.addEventListener("submit", function (e) {
    const pass = password.value.trim();
    const confirm = passwordConfirm.value.trim();

    // když hesla nesedí nebo jsou prázdná -> zrušíme odeslání
    if (pass === "" || pass !== confirm) {
      e.preventDefault();
      alert("Hesla se neshodují!");
      setValid(password, false);
      setValid(passwordConfirm, false);
    } else {
      alert("Registrace proběhla úspěšně!");
    }
  });
}
