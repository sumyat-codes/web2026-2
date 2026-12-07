(() => {
    const factText = document.getElementById('petFactText');
    const newFactButton = document.getElementById('newPetFactButton');

    if (!factText || !newFactButton) return;

    async function loadPetFact() {
        newFactButton.disabled = true;
        newFactButton.setAttribute('aria-busy', 'true');
        factText.textContent = 'Loading a dog fact…';

        try {
            const response = await fetch('https://dogapi.dog/api/v2/facts?limit=1', {
                cache: 'no-store'
            });

            if (!response.ok) {
                throw new Error(`Dog API request failed with status ${response.status}`);
            }

            const result = await response.json();
            const fact = result.data?.[0]?.attributes?.body;

            if (typeof fact !== 'string' || !fact.trim()) {
                throw new Error('Dog API returned no fact.');
            }

            factText.textContent = fact;
        } catch (error) {
            console.error('Could not load a dog fact:', error);
            factText.textContent = 'A dog fact could not load right now. Please try again.';
        } finally {
            newFactButton.disabled = false;
            newFactButton.removeAttribute('aria-busy');
        }
    }

    newFactButton.addEventListener('click', loadPetFact);
    loadPetFact();
})();
