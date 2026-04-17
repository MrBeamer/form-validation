// const form = document.getElementById("form");
// const inputs = document.querySelectorAll("input");
// const emailError = document.getElementById("email-error");
// const countryError = document.getElementById("country-error");
// const postalError = document.getElementById("postal-code-error");
// const passwordError = document.getElementById("password-error");
// const confirmationPasswordError = document.getElementById(
//   "pw-confirmation-error",
// );

// form.addEventListener("focusout", (event) => {
//   const input = event.target;
//   if (input.tagName !== "INPUT") return;
//   input.classList.add("touched");
// });

// /////////////////////////////////////////////////////

// const lookUpErrorElement = (id) => {
//   const lookUp = {
//     email: emailError,
//     country: countryError,
//     "postal-code": postalError,
//     password: passwordError,
//     "pw-confirmation": confirmationPasswordError,
//   };

//   return lookUp[id];
// };

// /////////////////////////////////////////////////////
// function showError(input) {
//   const errorElement = getErrorElement(input);

//   if (input.validity.valueMissing) {
//     errorElement.textContent = `Please enter your ${input.id}.`;
//     return;
//   }

//   if (input.validity.typeMismatch) {
//     errorElement.textContent = "Please enter a valid email address.";
//     return;
//   }

//   if (input.validity.tooShort) {
//     errorElement.textContent = `${input.id} must be at least ${input.minLength} characters.`;
//     return;
//   }

//   errorElement.textContent = "";
// }
// /////////////////////////////////////////////////////
// const validationCheck = (event) => {
//   const currentInput = event.target;
//   const targetId = event.target.id;
//   if (
//     currentInput.validity.valid &&
//     currentInput.classList.contains("touched")
//   ) {
//     let errorElement = lookUpErrorElement(targetId);
//     errorElement.textContent = "";

//     console.log("valid");
//   } else {
//     showError(input);
//   }
// };

// form.addEventListener("input", (event) => {
//   validationCheck(event);
// });
// /////////////////////////////////////////////////////
// const submitCheck = (event) => {
//   inputs.forEach((input) => {
//     if (!input.validity.valid) {
//       showError(input);
//       event.preventDefault();
//     } else {
//       console.log("valid");
//     }
//   });
// };

// form.addEventListener("submit", (event) => {
//   submitCheck(event);
// });

const form = document.getElementById("form");
const inputs = document.querySelectorAll("input");

// mark fields as "touched" when user leaves them
form.addEventListener("focusout", (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;

  input.classList.add("touched");
});

// get the matching error element
const getErrorElement = (input) => {
  return document.getElementById(`${input.id}-error`);
};

// validation logic
const validate = (input) => {
  if (input.validity.valueMissing) {
    return `Please enter your ${input.name || input.id}.`;
  }

  if (input.validity.typeMismatch) {
    return "Please enter a valid value.";
  }

  if (input.validity.tooShort) {
    return `${input.name || input.id} must be at least ${input.minLength} characters.`;
  }

  return "";
};

// show error in UI
const displayError = (input, message) => {
  const errorEl = getErrorElement(input);
  if (!errorEl) return;

  errorEl.textContent = message;
};

// validate while typing
form.addEventListener("input", (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;

  // only validate if user already interacted with field
  if (!input.classList.contains("touched")) return;

  const error = validate(input);
  displayError(input, error);
});

// validate on submit
form.addEventListener("submit", (event) => {
  let hasError = false;

  inputs.forEach((input) => {
    input.classList.add("touched");

    const error = validate(input);
    displayError(input, error);

    if (error) hasError = true;
  });

  if (hasError) {
    event.preventDefault();
  }
});
