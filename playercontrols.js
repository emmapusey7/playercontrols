const playBtn = document.getElementById('play-btn');
const pauseBtn = document.getElementById('pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

document.addEventListener('DOMContentLoaded', () => {



    prevBtn.addEventListener('click', () => {
        console.log('Previous button clicked');
    });

    nextBtn.addEventListener('click', () => {
        console.log('Next button clicked');
    });

    playBtn.addEventListener('click', () => {
        console.log('Play button clicked');
    });

    pauseBtn.addEventListener('click', () => {
        console.log('Pause button clicked');
    });

});
const songs = ['Song A', 'Song B', 'Song C', 'Song D'];
let currentIndex = 0;

function logCurrentSong(action) {
    console.log(`${action}: Now playing "${songs[currentIndex]}"`);
}

playBtn.addEventListener('click', () => {
    logCurrentSong('Play');
});

pauseBtn.addEventListener('click', () => {
    logCurrentSong('Pause');
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    logCurrentSong('Previous');
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % songs.length;
    logCurrentSong('Next');
});