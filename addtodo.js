import { supabase } from "./config.js";
  

const _addTod=async()=>{
const { data, error } = await supabase
  .from('todo')
  .select('*')
  .eq("title", titleValue ) .eq("priority", priorityValue) .eq("description", descriptionValue )
if(data){
    console.log(data)
}  
}