document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.nav-links');
    if (!nav || nav.querySelector('[data-pawly-account-link]')) return;

    const item = document.createElement('li');
    item.innerHTML = '<a href="account.html" data-pawly-account-link accesskey="a"><u class="access-key">A</u>ccount</a>';
    nav.appendChild(item);

    const client = window.pawlySupabase;
    if (client) {
        client.auth.getUser().then(({ data }) => {
            const link = item.querySelector('a');
            if (data.user) {
                link.innerHTML = 'My <u class="access-key">A</u>ccount';
                link.accessKey = 'a';
            }
        });
    }
});
