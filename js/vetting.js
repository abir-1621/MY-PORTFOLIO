document.querySelectorAll('.vetting').forEach(article => {
    const research = article.classList.contains('med');
    const stage = article.querySelector('.vetting-stage');
    const controls = stage.querySelector('.vetting-steps');
    const buttons = [...controls.querySelectorAll('button')];
    const caption = stage.querySelector('.vetting-caption');
    const descriptions = research ? [
        'Sketch where each sensor would sit relative to the same target.',
        'Compare the RGB, event and thermal cameras before mounting them on a common rail.',
        caption.textContent
    ] : [
        'Start with the grant application. Which document contains the proposed duration?',
        'Separate the files and open the proposal. Look for the duration field.',
        caption.textContent
    ];
    const motion = matchMedia('screen and (prefers-reduced-motion: no-preference)');
    const clamp = n => Math.min(1, Math.max(0, n));
    let frame = 0;
    let active = -1;
    let lastProgress;

    function render() {
        frame = 0;
        const bounds = article.getBoundingClientRect();
        const distance = bounds.height - stage.offsetHeight - 2;
        const start = parseFloat(getComputedStyle(stage).top) - bounds.top - 1;
        const progress = clamp(start / distance);
        // Draw the outline while the stage enters, before it sticks.
        stage.style.setProperty('--trace', clamp(-start / stage.offsetHeight));
        if (progress === lastProgress) return;
        lastProgress = progress;
        const part = (from, to) => clamp((progress - from) / (to - from));
        const depth = part(.08, .36);
        const lift = part(.2, .48);
        const settle = part(.54, .71);
        const style = stage.style;
        style.setProperty('--progress', progress);
        style.setProperty('--sketch', 1 - depth);
        style.setProperty('--depth', depth);
        if (research) {
            style.setProperty('--lift', (lift - settle) * 32 + 'px');
            style.setProperty('--gap', 1 - part(.7, .94));
        } else {
            style.setProperty('--top', (-146 * lift + 66 * settle) + 'px');
            style.setProperty('--middle', (-73 * lift + 33 * settle) + 'px');
            style.setProperty('--tab', progress > .32 ? 'var(--acid)' : 'var(--paper)');
            style.setProperty('--mark', part(.61, .75));
            style.setProperty('--gap', 1 - part(.75, .88));
            style.setProperty('--result', part(.86, .94));
        }

        const step = progress < .28 ? 0 : progress < .72 ? 1 : 2;
        if (step === active) return;
        active = step;
        caption.textContent = descriptions[step];
        buttons.forEach((button, i) => {
            if (i === step) button.setAttribute('aria-current', 'step');
            else button.removeAttribute('aria-current');
        });
    }

    function requestRender() {
        if (!frame) frame = requestAnimationFrame(render);
    }

    buttons.forEach((button, index) => {
        button.addEventListener('click', () => {
            const bounds = article.getBoundingClientRect();
            const top = window.scrollY + bounds.top + 1 - parseFloat(getComputedStyle(stage).top);
            window.scrollTo({ top: top + (bounds.height - stage.offsetHeight - 2) * index / 2 });
        });
    });

    function configure() {
        article.removeAttribute('data-motion');
        controls.hidden = !motion.matches;
        // Never pin content taller than the available viewport, including at high zoom.
        const enabled = motion.matches && stage.scrollHeight + 88 <= window.innerHeight;
        controls.hidden = !enabled;
        article.toggleAttribute('data-motion', enabled);
        if (enabled) {
            window.addEventListener('scroll', requestRender, { passive: true });
            requestRender();
        } else {
            window.removeEventListener('scroll', requestRender);
            cancelAnimationFrame(frame);
            frame = 0;
            lastProgress = undefined;
            active = -1;
            stage.removeAttribute('style');
            caption.textContent = descriptions[2];
        }
    }
    motion.addEventListener('change', configure);
    window.addEventListener('resize', configure);
    document.fonts.ready.then(configure);
    configure();
});
