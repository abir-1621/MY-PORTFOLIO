(() => {
    const progress = document.querySelector('.read-progress');
    if (!progress) return;
    const content = document.querySelector('.article-content');
    function updateProgress() {
        const { top, height } = content.getBoundingClientRect();
        progress.value = Math.max(0, Math.min(1, (window.innerHeight - top) / height));
    }
    progress.hidden = false;
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    window.addEventListener('load', updateProgress);

    const copy = document.getElementById('copy-url');
    if (!copy) return;
    const url = document.querySelector('link[rel=canonical]').href;
    const title = document.querySelector('h1').textContent;
    const status = document.getElementById('share-status');
    copy.hidden = false;
    copy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(url);
            status.textContent = 'Article link copied.';
        } catch {
            status.textContent = 'Copy this link manually — ' + url;
        }
    });
    if (navigator.share) {
        const share = document.getElementById('native-share');
        share.hidden = false;
        share.addEventListener('click', async () => {
            try { await navigator.share({ title, url }); }
            catch (error) {
                if (error.name !== 'AbortError') status.textContent = 'Use Copy link to share this article.';
            }
        });
    }
})();
