document.addEventListener('DOMContentLoaded', () => {

    function formatTime(seconds) {
        if (isNaN(seconds) || !isFinite(seconds)) return '0:00';
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });
    }

    const slides = document.querySelector('.slides');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');

    if (slides && prevButton && nextButton) {
        const slideCount = document.querySelectorAll('.slide').length;
        let currentIndex = 0;

        function goToSlide(index) {
            if (index < 0) {
                index = slideCount - 1;
            } else if (index >= slideCount) {
                index = 0;
            }
            currentIndex = index;
            slides.style.transform = `translateX(${-index * 100}%)`;
        }

        prevButton.addEventListener('click', () => goToSlide(currentIndex - 1));
        nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));
        goToSlide(0);
    }

    const audio = document.getElementById('mainAudio');
    const audioPlayPauseBtn = document.getElementById('audioPlayPauseBtn');
    const audioTimeDisplay = document.getElementById('audio-time');
    const btnRewind = document.getElementById('btnRewind');
    const btnForward = document.getElementById('btnForward');
    const btnStop = document.getElementById('btnStop');

    if (audio && audioPlayPauseBtn && audioTimeDisplay) {
        
        audioPlayPauseBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                audioPlayPauseBtn.innerHTML = '⏸ Пауза';
            } else {
                audio.pause();
                audioPlayPauseBtn.innerHTML = '▶ Слушать';
            }
        });

        if (btnRewind) {
            btnRewind.addEventListener('click', () => {
                audio.currentTime = Math.max(0, audio.currentTime - 5);
            });
        }

        if (btnForward) {
            btnForward.addEventListener('click', () => {
                audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
            });
        }

        if (btnStop) {
            btnStop.addEventListener('click', () => {
                audio.pause();
                audio.currentTime = 0;
                audioPlayPauseBtn.innerHTML = '▶ Слушать';
            });
        }

        audio.addEventListener('timeupdate', () => {
            audioTimeDisplay.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        });

        audio.addEventListener('ended', () => {
            audioPlayPauseBtn.innerHTML = '▶ Слушать';
        });
    }

    const video = document.getElementById('myVideo'); 
    const playBtn = document.getElementById('playBtn');
    const progress = document.getElementById('progress');
    const currentTimeEl = document.getElementById('currentTime');
    const durationEl = document.getElementById('duration');
    const muteBtn = document.getElementById('muteBtn');
    const volume = document.getElementById('volume');
    const fullscreenBtn = document.getElementById('fullscreenBtn');

    if (video && playBtn) {
        
        const savedTime = localStorage.getItem('video_time');
        if (savedTime) {
            video.addEventListener('loadedmetadata', () => {
                if (parseFloat(savedTime) < video.duration) {
                    video.currentTime = parseFloat(savedTime);
                }
            });
        }

        video.addEventListener('timeupdate', () => {
            localStorage.setItem('video_time', video.currentTime);
            
            if (!video.duration) return;
            progress.value = (video.currentTime / video.duration) * 100;
            currentTimeEl.textContent = formatTime(video.currentTime);
        });

        playBtn.addEventListener('click', () => {
            if (video.paused) {
                video.play();
                playBtn.textContent = '❚❚'; // Меняем иконку на паузу
            } else {
                video.pause();
                playBtn.textContent = '▶'; // Меняем иконку обратно
            }
        });

        video.addEventListener('loadedmetadata', () => {
            durationEl.textContent = formatTime(video.duration);
        });

        progress.addEventListener('input', () => {
            video.currentTime = (progress.value / 100) * video.duration;
        });

        volume.addEventListener('input', () => {
            video.volume = volume.value;
            muteBtn.textContent = video.volume === 0 ? '🔇' : '🔊';
        });

        muteBtn.addEventListener('click', () => {
            video.muted = !video.muted;
            muteBtn.textContent = video.muted ? '🔇' : '🔊';
        });

        fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                video.parentElement.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        });
    }
});