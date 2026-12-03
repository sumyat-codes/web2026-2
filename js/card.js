// Home page "Best Sellers" carousel: render cards from the products array
function reloadData() {
    const track = document.querySelector('#carouselTrack');
    if (!track || typeof products === 'undefined') return;

    track.innerHTML = products.map(item => buildCardHTML(item, { btnLabel: 'SHOP NOW' })).join('');
}

reloadData();
