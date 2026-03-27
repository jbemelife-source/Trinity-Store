document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.getElementById('filterButtons');
    const leftButton = document.querySelector('.filter-nav-btn.left');
    const rightButton = document.querySelector('.filter-nav-btn.right');
    const step = 220;

    if (!filterButtons || !leftButton || !rightButton) return;

    function updateNavState() {
        leftButton.disabled = filterButtons.scrollLeft <= 0;
        rightButton.disabled = filterButtons.scrollLeft + filterButtons.clientWidth >= filterButtons.scrollWidth - 1;
    }

    leftButton.addEventListener('click', function () {
        filterButtons.scrollBy({ left: -step, behavior: 'smooth' });
    });

    rightButton.addEventListener('click', function () {
        filterButtons.scrollBy({ left: step, behavior: 'smooth' });
    });

    filterButtons.addEventListener('scroll', function () {
        window.requestAnimationFrame(updateNavState);
    });

    updateNavState();

    const filterBtns = filterButtons.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
});
