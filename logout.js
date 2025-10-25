// logout.js
import { supabase } from "./config.js";

const logoutBtn = document.getElementById("logout");

logoutBtn.addEventListener("click", async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Error logging out:", error.message);
  } else {
    location.href = "./index.html";
  }
});
