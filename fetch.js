import { supabase } from "./config.js";

const todoInput = document.getElementById("todo-input");
const prioritySelect = document.getElementsByName("Priority");
const btn = document.getElementById("add-todo");
const description = document.getElementById("description");
const showTodo = document.getElementById('show-todo')

btn.addEventListener("click", async () => {
  const titleValue = todoInput.value.trim();
  const descriptionValue = description.value.trim();

  // ✅ Get selected radio button
  let priorityValue;
  for (let i = 0; i < prioritySelect.length; i++) {
    if (prioritySelect[i].checked) {
      priorityValue = prioritySelect[i].value;
      break;
    }
  }

  // Check if all fields are filled
  if (!titleValue || !priorityValue || !descriptionValue) {
    alert("Please fill in all fields");
    return;
  }

  // ✅ Insert todo into Supabase
  const { data, error } = await supabase
    .from("todo")
    .insert([
      {
        title: titleValue,
        priority: priorityValue,
        description: descriptionValue,
      },
    ]);

  if (error) {
    console.error("Error inserting todo:", error.message);
  } else {
    console.log("Todo added successfully:", data);
    alert("Todo added successfully!");
    todoInput.value = "";
    description.value = "";
    for (let i = 0; i < prioritySelect.length; i++) {
      prioritySelect[i].checked = false;
    }
  } 
 if(click === showTodo){
      location.href = "./addtodo.html";

 }
});
