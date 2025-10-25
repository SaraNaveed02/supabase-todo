// signin
import { supabase } from "./config.js";

const signIn = document.getElementById("signin");

signIn.addEventListener("click", async (e) => {
    e.preventDefault();
  const email = document.getElementById("email").value ;
  const password = document.getElementById("password").value;
  e.preventDefault();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (data) {
location.href = "./home.html"
  } else {
    console.log("Signup successful:", data);
  }
});
