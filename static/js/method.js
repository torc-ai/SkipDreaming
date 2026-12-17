const methodVideo = document.getElementById('method-video');
const methodTimeline = document.querySelector('.method-timeline');
const chapters = Array.from(methodTimeline.querySelectorAll('button'), (button) => ({
    button,
    start: Number(button.dataset.start),
}));

function updateCurrentChapter() {
    const current = chapters.findLast(({ start }) => start <= methodVideo.currentTime);
    for (const chapter of chapters) {
        if (chapter === current) {
            chapter.button.setAttribute('aria-current', 'true');
        } else {
            chapter.button.removeAttribute('aria-current');
        }
    }
}

for (const { button, start } of chapters) {
    button.addEventListener('click', () => {
        methodVideo.currentTime = start;
        updateCurrentChapter();
        methodVideo.play().catch(() => {
            // The video controls remain available if playback is blocked.
        });
    });
}

methodVideo.addEventListener('timeupdate', updateCurrentChapter);
methodTimeline.hidden = false;
