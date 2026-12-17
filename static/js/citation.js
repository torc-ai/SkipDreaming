const copyCitation = document.querySelector('.citation-copy');
const bibtex = document.getElementById('citation-bibtex');
const citationStatus = document.querySelector('.citation-status');

copyCitation.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(bibtex.textContent);
        citationStatus.textContent = 'Copied';
    } catch {
        const range = document.createRange();
        range.selectNodeContents(bibtex);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        citationStatus.textContent = 'Citation selected. Use your copy shortcut.';
    }
});

copyCitation.hidden = false;
