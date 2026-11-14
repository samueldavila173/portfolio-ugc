const videos = [
    {
        name: "Voz en off",
        id: "1fcqUgacFOxAl4Y7t6WXKfZimw0hinSgc",
        thumbnail: "assets/voz-en-off.webp"
    },
    {
        name: "Product Showcase",
        id: "15Q6O-1q5XRzU1ASNXvfWjcLt57TowwO1",
        thumbnail: "assets/product-showcase.webp"
    },
    {
        name: "Lifestyle",
        id: "1_-N1wlf1djd5PUquYPNrR78AJP58QYUs",
        thumbnail: "assets/lifestyle.webp"
    },
    {
        name: "Talking ahead",
        id: "1eYqyEzq6fsMUPnUIVnNekv-dXXUTr63k",
        thumbnail: "assets/talking-ahead.webp"
    }
];

const track = document.getElementById("carouselTrack");
const counter = document.getElementById("carouselCounter");

let currentIndex = 0;
let playingIndex = null;

function createSlide(index, position) {
    const video = videos[index];

    const slide = document.createElement("div");
    slide.className = "video-slide";

    if (position === "center") {
        slide.classList.add("active");
    }

    const frame = document.createElement("div");
    frame.className = "video-frame";

    if (position === "center" && playingIndex === index) {
        const iframe = document.createElement("iframe");
        iframe.src =
            `https://drive.google.com/file/d/${video.id}/preview`;
        iframe.title = video.name;
        iframe.allow = "autoplay; fullscreen";
        iframe.allowFullscreen = true;
        frame.appendChild(iframe);
    } else {
        const placeholder = document.createElement("button");
        placeholder.className = "video-placeholder";

        const thumbnail = document.createElement("img");
        thumbnail.src = video.thumbnail;
        thumbnail.alt = `Miniatura de ${video.name}`;
        thumbnail.className = "video-thumbnail";

        const playIcon = document.createElement("span");
        playIcon.className = "play-icon";
        playIcon.textContent = "▶";

        placeholder.appendChild(thumbnail);
        placeholder.appendChild(playIcon);
        placeholder.setAttribute(
            "aria-label",
            `Reproducir ${video.name}`
        );

        placeholder.addEventListener("click", () => {
            if (position !== "center") {
                currentIndex = index;
            }

            playingIndex = index;
            renderCarousel();
        });

        frame.appendChild(placeholder);
    }

    const name = document.createElement("p");
    name.className = "video-name";
    name.textContent = video.name;

    slide.appendChild(frame);
    slide.appendChild(name);

    return slide;
}

function renderCarousel() {
    track.innerHTML = "";

    const total = videos.length;

    const previous = (currentIndex - 1 + total) % total;
    const next = (currentIndex + 1) % total;

    track.appendChild(createSlide(previous, "left"));
    track.appendChild(createSlide(currentIndex, "center"));
    track.appendChild(createSlide(next, "right"));

    counter.textContent = `${currentIndex + 1} / ${total}`;
}

function moveCarousel(direction) {
    playingIndex = null;

    currentIndex =
        (currentIndex + direction + videos.length) % videos.length;

    renderCarousel();
}

document.querySelector(".carousel-arrow.prev")
    .addEventListener("click", () => moveCarousel(-1));

document.querySelector(".carousel-arrow.next")
    .addEventListener("click", () => moveCarousel(1));

renderCarousel();



// =========================
// CARRUSEL RESULTADOS
// =========================

const resultsVideos = [
    {
        views: "1.7m",
        id: "1qOdQgt0v6OTi9_5SMFJLy4akemYwxma4",
        thumbnail: "assets/1.7m.webp"
    },
    {
        views: "1.5m",
        id: "1BwOIFSSUF3uCBiZKfXWkcvBtjfBS0WlD",
        thumbnail: "assets/1.5m.webp"
    },
    {
        views: "800k",
        id: "18aULawqr-3qXPmRwowkzPUA5SANd8bfQ",
        thumbnail: "assets/800k.webp"
    },
    {
        views: "906k",
        id: "1AazrpAxgSqtt9KQSaR4IYHqnYoZqKEkT",
        thumbnail: "assets/906k.webp"
    }
];

const resultsTrack = document.getElementById("resultsTrack");
const resultsCounter = document.getElementById("resultsCounter");

let resultsIndex = 0;
let resultsPlaying = null;

function createResultSlide(index, position) {

    const video = resultsVideos[index];

    const slide = document.createElement("div");
    slide.className = "results-slide";

    if (position === "center") {
        slide.classList.add("active");
    }

    const frame = document.createElement("div");
    frame.className = "results-frame";

    if (position === "center" && resultsPlaying === index) {

        const iframe = document.createElement("iframe");

        iframe.src =
            `https://drive.google.com/file/d/${video.id}/preview`;

        iframe.title = `Vídeo con ${video.views} visualizaciones`;
        iframe.allow = "autoplay; fullscreen";
        iframe.allowFullscreen = true;

        frame.appendChild(iframe);

    } else {

        const button = document.createElement("button");
        button.className = "results-thumbnail";
        button.setAttribute(
            "aria-label",
            `Reproducir vídeo de ${video.views} visualizaciones`
        );

        const img = document.createElement("img");
        img.src = video.thumbnail;
        img.alt = "";
        img.loading = "lazy";

        const play = document.createElement("span");
        play.className = "results-play";
        play.textContent = "▶";

        button.appendChild(img);
        button.appendChild(play);

        button.addEventListener("click", () => {
            resultsIndex = index;
            resultsPlaying = index;
            renderResults();
        });

        frame.appendChild(button);
    }

    const label = document.createElement("p");
    label.className = "results-views";
    label.textContent = video.views;

    slide.appendChild(frame);
    slide.appendChild(label);

    return slide;
}

function renderResults() {

    resultsTrack.innerHTML = "";

    const total = resultsVideos.length;

    const previous = (resultsIndex - 1 + total) % total;
    const next = (resultsIndex + 1) % total;

    resultsTrack.appendChild(
        createResultSlide(previous, "left")
    );

    resultsTrack.appendChild(
        createResultSlide(resultsIndex, "center")
    );

    resultsTrack.appendChild(
        createResultSlide(next, "right")
    );

    resultsCounter.textContent =
        `${resultsIndex + 1} / ${total}`;
}

function moveResults(direction) {

    resultsPlaying = null;

    resultsIndex =
        (resultsIndex + direction + resultsVideos.length)
        % resultsVideos.length;

    renderResults();
}

document.querySelector(".results-prev")
    .addEventListener("click", () => moveResults(-1));

document.querySelector(".results-next")
    .addEventListener("click", () => moveResults(1));

renderResults();
