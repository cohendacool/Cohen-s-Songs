const songs = [
    { name: "AIZO", src: "songs/AIZO.mp3" },
    { name: "AutoCorrection", src: "songs/AutoCorrection.mp3" },
    { name: "Bang Bang Bang", src: "songs/Bang Bang Bang.mp3" },
    { name: "BIRDBRAIN", src: "songs/BIRDBRAIN.mp3" },
    { name: "BUTCHER VANITY", src: "songs/Butcher Vanity.mp3" },
    { name: "Copycat", src: "songs/Copycat.wav" },
    { name: "don't look - Yi Xi Version", src: "songs/don't look - Yi Xi Version.mp3" },
    { name: "Feel It", src: "songs/Feel It (From “Invincible”).mp3" },
    { name: "Flower Man", src: "songs/Flower Man With Lyrics - [VOCAL COVER] Deltarune Chapter. 5.mp3" },
    { name: "Goodness and Beauty", src: "songs/Goodness and Beauty Yi Xi (SynthV Original).mp3" },
    { name: "INFINITE DEATH", src: "songs/INFINITE DEATH.mp3" },
    { name: "INSOMNIA ft. Yi Xi", src: "songs/INSOMNIA ft. Yi Xi.mp3" },
    { name: "Lemonade", src: "songs/Lemonade.mp3" },
    { name: "LOST IN PARADISE", src: "songs/LOST IN PARADISE.mp3" },
    { name: "Notion", src: "songs/Notion.mp3" },
    { name: "Once Again", src: "songs/Once Again.mp3" },
    { name: "Operator, Operator", src: "songs/Operator, Operator.mp3" },
    { name: "Raise Up Your Bat", src: "songs/Raise Up Your Bat - Vocal Version.mp3" },
    { name: "Saints of Sacrilege", src: "songs/Saints of Sacrilege Yi Xi (SynthV Original).mp3" },
    { name: "salt-wound routine", src: "songs/salt-wound routine.mp3" },
    { name: "selfish you", src: "songs/selfish you.mp3" },
    { name: "SPECIALZ", src: "songs/SPECIALZ.mp3" },
    { name: "Till It's Over", src: "songs/Till It's Over.mp3" },
    { name: "YARARARA X BUTCHER VANITY", src: "songs/YARARARA X Butcher Vanity.mp3" },
    { name: "YARARARA", src: "songs/ヤラララ(YARARARA).mp3" },
    { name: "Wordplay", src: "songs/言葉遊び feat.Yi Xi.mp3" },
    { name: "Where Our Blue Is", src: "songs/青のすみか キタニタツヤ - Where Our Blue Is Tatsuya Kitani.mp3" }
];

const audio = new Audio();

const songsContainer = document.getElementById("songs");
const playButton = document.getElementById("play");
const pauseButton = document.getElementById("pause");
const nextButton = document.getElementById("next");
const shuffleButton = document.getElementById("shuffle");
const loopButton = document.getElementById("loop");

let currentSong = -1;
let shuffle = false;
let loop = false;
let queue = [];
let playedSongs = new Set();
let finished = false;

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

function updateQueue() {
    queue = songs
        .map((song, index) => index)
        .filter(index => !playedSongs.has(index));

    if (shuffle) {
        shuffleArray(queue);
    } else if (currentSong !== -1) {
        queue.sort((a, b) => {
            const distanceA = 
                (a - currentSong + songs.length) % songs.length;

            const distanceB = 
                (b - currentSong + songs.length) % songs.length;

            return distanceA - distanceB;
        });
    }
}

function displaySongs() {
    songsContainer.innerHTML = "";

    songs.forEach((song, index) => {
        const element = document.createElement("button");

        element.className = "song";
        element.textContent = song.name;

        element.addEventListener("click", () => {
            if (finished) {
                playedSongs.clear();
            }

            playSong(index);
        });

        songsContainer.appendChild(element);
    });
}

function updateUI() {
    document.querySelectorAll(".song").forEach((element, index) => {
        element.classList.toggle(
            "selected", index === currentSong
        );

        element.classList.toggle(
            "playing", index === currentSong && !audio.paused
        );
    });

    shuffleButton.classList.toggle("active", shuffle);
    loopButton.classList.toggle("active", loop);
}

function playSong(index) {
    if (index < 0 || index >= songs.length) {
        return;
    }

    currentSong = index;
    finished = false;

    playedSongs.add(index);

    audio.src = songs[index].src;
    audio.play().catch(console.error);

    updateQueue();
    updateUI();
}

function playRandomSong() {
    if (songs.length === 0) {
        return;
    }

    playedSongs.clear();

    const index = Math.floor(Math.random() * songs.length);

    playSong(index);
}

function nextSong() {
    if (songs.length === 0) {
        return;
    }

    if (currentSong === -1) {
        playRandomSong();
        return;
    }

    if (queue.length === 0) {
        if (!loop) {
            audio.pause();
            finished = true;
            updateUI();
            return;
        }

        playedSongs.clear();
        updateQueue();

        if (shuffle && queue.length > 1) {
            if (queue[0] === currentSong) {
                queue.push(queue.shift());
            }
        }
    }

    playSong(queue[0]);
}

playButton.addEventListener("click", () => {
    if (currentSong === -1 || finished) {
        playRandomSong();
    } else {
        audio.play().catch(console.error);
    }

    updateUI();
});

pauseButton.addEventListener("click", () => {
    audio.pause();
    updateUI();
});

nextButton.addEventListener("click", () => {
    nextSong();
});

shuffleButton.addEventListener("click", () => {
    shuffle = !shuffle;

    updateQueue();
    updateUI();
});

loopButton.addEventListener("click", () => {
    loop = !loop;

    updateUI();
});

audio.addEventListener("ended", nextSong);
audio.addEventListener("play", updateUI);
audio.addEventListener("pause", updateUI);

displaySongs();
updateQueue();
updateUI();