import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://nmlrwpfjyulporppwcox.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5tbHJ3cGZqeXVscG9ycHB3Y294Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwMDUzNTgsImV4cCI6MjA3OTU4MTM1OH0.U36y74ozRKTUXJwYddgTDp8yS4pbf1gnF_u7Jlc252I"
);
