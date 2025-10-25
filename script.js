import { supabase } from "./config.js";
// signUp
const signUp = document.getElementById("signup");

signUp.addEventListener("click", async (e) => {
    e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  e.preventDefault();
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      data: { name: name },
    },
  });

  if (data) {
   location.href = "./login.html"

  } else {
    console.log("Signup successful:", data);
  }
});

