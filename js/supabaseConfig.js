// PAWLY Supabase setup. Replace both values with your project's public values.
// Never put a service_role or secret key in browser code.
window.PAWLY_SUPABASE_URL = 'https://zwrzzefxmqzzmhfhmetj.supabase.co';
window.PAWLY_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3cnp6ZWZ4bXF6em1oZmhtZXRqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwNjg5MDksImV4cCI6MjExMjY0NDkwOX0.Wcr9gTacFebZ5tyG2nEQLarPckydOeer38a8wk9dc3I';

const hasPawlySupabaseConfig =
    window.PAWLY_SUPABASE_URL.startsWith('https://') &&
    !window.PAWLY_SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_');

if (hasPawlySupabaseConfig && window.supabase?.createClient) {
    window.pawlySupabase = window.supabase.createClient(
        window.PAWLY_SUPABASE_URL,
        window.PAWLY_SUPABASE_ANON_KEY
    );
} else {
    window.pawlySupabase = null;
}
