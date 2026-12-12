import emailjs from "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";

emailjs.init("PUT_YOUR_PUBLIC_KEY_HERE");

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
    await emailjs.send("PUT_YOUR_SERVICE_ID_HERE", "PUT_YOUR_TEMPLATE_ID_HERE", {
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
