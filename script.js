const formEl = document.querySelector(".form");
const errorMessageEl = document.querySelector(".form-error");

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = new FormData(formEl).get("email");

  if (email.length === 0) {
    errorMessageEl.textContent = "This field can't be empty";
    errorMessageEl.classList.remove("hidden");
  } else if (!email.includes("@")) {
    errorMessageEl.textContent =
      "Oops! That doesn’t look like an email address";
    errorMessageEl.classList.remove("hidden");
  } else {
    e.target.reset();
    errorMessageEl.textContent = "";
    !errorMessageEl.classList.contains("hidden")
      ? errorMessageEl.classList.add("hidden")
      : null;
  }
});
