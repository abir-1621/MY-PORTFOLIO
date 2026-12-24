(() => {
    const filters = document.querySelector('.filters');
    const buttons = filters.querySelectorAll('[data-filter]');
    const select = filters.querySelector('select');
    const clear = filters.querySelector('.clear-filter');
    const cards = document.querySelectorAll('.gallery-grid article');
    const count = document.querySelector('.gallery-title [role=status]');

    function filter(value) {
        select.value = value;
        clear.disabled = value === 'all';
        buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === value));
        let visible = 0;
        cards.forEach(card => {
            card.hidden = value !== 'all' && !card.dataset.tags.split(' ').includes(value);
            if (!card.hidden) visible++;
        });
        count.textContent = value === 'all' ? cards.length + ' projects' : visible + ' of ' + cards.length + ' projects';
    }

    buttons.forEach(button => {
        select.add(new Option(button.textContent, button.dataset.filter));
        button.addEventListener('click', () => filter(button.dataset.filter));
    });
    select.addEventListener('change', () => filter(select.value));
    clear.addEventListener('click', () => {
        select.focus();
        filter('all');
    });
    filter('all');
    filters.hidden = false;
})();
