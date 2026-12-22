import $ from "jquery";

const form = $("#form");
const inputs = form.find("input");
const password = $("#password");
const confirmPassword = $("#confirm-password");
const submitButton = form.find('button[type="submit"]');
const feedback = $("#form-feedback");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getFieldError(id, value) {
  if (id === "username" && value.trim().length < 3) {
    return "Please enter at least 3 characters for your username.";
  }

  if (id === "email" && !emailPattern.test(value.trim())) {
    return "Please enter a valid email address.";
  }

  if (id === "password" && (value.length < 6 || !/\d/.test(value))) {
    return "Password must be at least 6 characters long and include at least one number.";
  }

  if (id === "confirm-password" && (!value || value !== password.val())) {
    return "Passwords must match.";
  }

  return "";
}

function validateField(input) {
  const error = getFieldError(input.attr("id"), input.val());
  const messageId = input.attr("aria-describedby");
  const hasError = Boolean(error);

  $("#" + messageId).text(error);
  input.attr("aria-invalid", String(hasError));
  input.closest("label").css({
    "border-color": hasError ? "#800" : "#080",
    "box-shadow": hasError
      ? "0 0 0 3px rgba(136, 0, 0, 0.3)"
      : "0 0 0 3px rgba(0, 136, 0, 0.3)",
  });
}

inputs.on("blur", function () {
  validateField($(this));
});

inputs.on("input", function () {
  if (this.hasAttribute("aria-invalid")) {
    validateField($(this));
  }

  if (this.id === "password" && confirmPassword.val() !== "") {
    validateField(confirmPassword);
  }
});

function resetForm() {
  form[0].reset();
  inputs.removeAttr("aria-invalid");
  form.find("label").css({ "border-color": "", "box-shadow": "" });
  $(
    "#name-feedback, #email-feedback, #password-feedback, #confirm-feedback",
  ).text("");
}

function showSignupError(xhr) {
  let reason = xhr.statusText;

  if (xhr.status === 409) {
    reason = "Username or email already exists.";
    feedback.text(
      "This username or email is already in use. Please choose a different one.",
    );
  } else if (xhr.status === 400) {
    feedback.text(
      "Please check your details. The server could not validate this account.",
    );
  } else {
    feedback.text("Could not create your account. Please try again.");
  }

  console.error("User creation failed:", {
    status: xhr.status,
    message: reason,
  });
}

function createAccount(userData) {
  feedback.text("");
  submitButton.prop("disabled", true);

  $.ajax({
    url: "/api/users",
    method: "POST",
    contentType: "application/json",
    data: JSON.stringify(userData),
  })
    .done(function (response, textStatus, xhr) {
      if (xhr.status !== 201) {
        feedback.text(
          "The server did not confirm account creation. Please try again.",
        );
        return;
      }

      console.log("User created successfully:", {
        name: userData.username,
        email: userData.email,
      });

      resetForm();
    })
    .fail(showSignupError)
    .always(function () {
      submitButton.prop("disabled", false);
    });
}

form.on("submit", function (event) {
  event.preventDefault();

  inputs.each(function () {
    validateField($(this));
  });

  const firstInvalid = inputs.filter('[aria-invalid="true"]').first();
  if (firstInvalid.length > 0) {
    firstInvalid.trigger("focus");
    return;
  }

  const userData = {
    username: $("#username").val().trim(),
    email: $("#email").val().trim(),
    password: password.val(),
  };

  createAccount(userData);
});

const menuButton = $("#menu-button");
const menu = $("#menu");

function setMenuOpen(open) {
  menu.toggleClass("hidden", !open).toggleClass("flex", open);
  menuButton.attr("aria-expanded", String(open));
}

menuButton.on("click", () => {
  setMenuOpen(menu.hasClass("hidden"));
});

$(document).on("click", (event) => {
  if (!$(event.target).closest("#menu-button, #menu").length) {
    setMenuOpen(false);
  }
});

$(document).on("keydown", (event) => {
  if (event.key === "Escape" && menuButton.attr("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.trigger("focus");
  }
});

$("[data-href]").on("click", function () {
  window.location.href = $(this).data("href");
});
