import { createClient } from "@supabase/supabase-js";


export const supabase = createClient(
"https://hkzicomxfyrxrahdpiod.supabase.co",
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhremljb214ZnlyeHJhaGRwaW9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTI1NjY2NTQsImV4cCI6MjAyODE0MjY1NH0.-vH94eFvb62p1vWbscyYEo9MrklmvdUtmF3VX9YFnSE"
)