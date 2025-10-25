import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const supaBase_Url = "https://uposdbcvflvfspfwujrp.supabase.co";
const supaBase_API =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVwb3NkYmN2Zmx2ZnNwZnd1anJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MzI2NTAsImV4cCI6MjA3NjMwODY1MH0.6yyr803AWEtbC9BCWifJNHw4cKmKxuDeafcavHaQQBw";
export const supabase = createClient(supaBase_Url, supaBase_API);

console.log("Supabase connected:", supabase);
