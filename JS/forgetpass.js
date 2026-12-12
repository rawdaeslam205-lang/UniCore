import emailjs from "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";

emailjs.init("1nspLHar_tQAISRN4");

const form = document.getElementById("resetForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const button = form.querySelector("button");
  button.textContent = "Sending...";
  button.disabled = true;

  const resetCode = Math.floor(100000 + Math.random() * 900000).toString();

  localStorage.setItem("resetEmail", email);
  localStorage.setItem("resetCode", resetCode);

  try {
    await emailjs.send("service_xm4r73q", "template_zbjq9gc", {
      to_email: email,
      reset_code: resetCode,
    });

    alert("Password reset code has been sent to your email");

  } catch (error) {
    console.log(error);
    alert("Something went wrong, please try again");
  }

  button.textContent = "Send Reset Link";
  button.disabled = false;
});
