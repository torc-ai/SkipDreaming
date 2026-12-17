function initializeViewportPlayback(player, getVideo) {
    let inView = false;
    let resumeWhenVisible = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function play() {
        resumeWhenVisible = false;
        // Native controls remain available if the browser blocks autoplay.
        getVideo().play().catch(() => {});
    }

    function updatePlayback() {
        if (inView && !document.hidden) {
            if (resumeWhenVisible) play();
            return;
        }

        const video = getVideo();
        if (!video.paused && !video.ended) {
            video.pause();
            resumeWhenVisible = true;
        }
    }

    const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        updatePlayback();
    });
    observer.observe(player);
    document.addEventListener('visibilitychange', updatePlayback);

    return {
        play,
        resume() {
            resumeWhenVisible = true;
            updatePlayback();
        },
    };
}

function initializeVideoPlaylist(playlist) {
    const player = playlist.querySelector('[data-video-player]');
    const queue = playlist.querySelector('[data-video-queue]');
    const clips = Array.from(queue.querySelectorAll('button'), (button) => {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        return { button, panel, video: panel.querySelector('video') };
    });

    let activeIndex = 0;

    function showClip(index) {
        if (activeIndex !== index) {
            clips[activeIndex].video.pause();
            const nextVideo = clips[index].video;
            if (nextVideo.currentTime > 0) nextVideo.currentTime = 0;
        }

        activeIndex = index;
        for (const [clipIndex, { button, panel }] of clips.entries()) {
            const selected = clipIndex === index;
            panel.hidden = !selected;
            button.setAttribute('aria-pressed', String(selected));
        }
    }

    showClip(0);
    queue.hidden = false;

    const playback = initializeViewportPlayback(player, () => clips[activeIndex].video);
    for (const [index, { button, video }] of clips.entries()) {
        button.addEventListener('click', () => {
            showClip(index);
            player.scrollIntoView({ block: 'nearest' });
            playback.play();
        });

        video.addEventListener('ended', () => {
            if (index !== activeIndex) return;
            showClip((index + 1) % clips.length);
            playback.resume();
        });
    }
}

for (const playlist of document.querySelectorAll('[data-video-playlist]')) {
    initializeVideoPlaylist(playlist);
}

for (const video of document.querySelectorAll('video[data-viewport-video]')) {
    initializeViewportPlayback(video, () => video);
}
