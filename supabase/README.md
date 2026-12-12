# Connect PAWLY to Supabase

1. Create a project at [supabase.com](https://supabase.com/).
2. In the project, open **SQL Editor**, create a query, paste in `supabase/schema.sql`, and run it. This creates account-scoped favorites, demo orders, and the database rules that protect each user's records.
3. Open **Project Settings → API** (or **Connect**) and copy the Project URL and the public publishable/anon key. In `js/supabaseConfig.js`, replace the two placeholder values with those values.
4. In **Authentication → URL Configuration**, add the exact account page URL used by your local server to the allowed redirect URLs. VS Code Live Server commonly uses `http://127.0.0.1:5500/account.html`; the included Python server uses `http://localhost:8000/account.html`. Add the deployed account page URL there too.
5. Keep email confirmation enabled if you want users to confirm that they own their email address. New users may need to click the confirmation link before they can sign in. For quick classroom demos, you can turn off **Authentication → Providers → Email → Confirm email**.
6. Open the project through a local web server or your hosting site. For example, from the project folder run `python3 -m http.server 8000` and visit `http://localhost:8000`. Do not use a `file://` URL for account creation because email confirmation must redirect back to a web origin.

The browser key is expected to be public. Never paste a `service_role` key or any secret key into `js/supabaseConfig.js`. Database access is restricted with row-level security policies in the SQL file.

Checkout is a class-project demo: it saves an order in the signed-in user's purchase history and does not charge a payment method.
