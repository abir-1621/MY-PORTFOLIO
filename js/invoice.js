(() => {
    const demo = document.querySelector('.invoice-demo');
    const lines = demo.querySelectorAll('[data-line]');
    const step = demo.querySelector('#step');
    const title = demo.querySelector('h2');
    const message = demo.querySelector('[role=status]');
    const action = demo.querySelector('.button');
    const stages = [
        [title.textContent, message.textContent, action.textContent],
        ['Check the total', '€800 + €152 = €952. The invoice is €20 too high.', 'Flag for review →'],
        ['Flagged for review', 'A person decides what happens next. Nothing was sent to SAP.', 'Try again ↺']
    ];
    let current = 0;

    function show(index) {
        current = index;
        demo.dataset.stage = index;
        step.textContent = '0' + (index + 1) + ' / 03';
        [title.textContent, message.textContent, action.textContent] = stages[index];
        lines.forEach(line => line.disabled = index !== 0);
        if (index === 0) lines[0].focus();
        else title.focus({ preventScroll: true });
    }

    lines.forEach(line => line.addEventListener('click', () => {
        if (line.dataset.line === 'total') show(1);
        else message.textContent = line.dataset.line === 'vat'
            ? '19% of €800 is €152. The tax matches. Try another line.'
            : 'Two items at €400 each make €800. The subtotal matches. Try another line.';
    }));
    action.addEventListener('click', () => {
        if (current === 0) message.textContent = 'Add the subtotal and VAT. Does that match the printed total?';
        else show(current === 1 ? 2 : 0);
    });
    demo.dataset.stage = 0;
    demo.hidden = false;
})();
