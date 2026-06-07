// Wybieramy element h3 znajdujący się wewnątrz kontenera #content
const naglowek = document.querySelector("#content h3");
// Dodajemy nasłuchiwanie zdarzenia "click" dla wybranego elementu
naglowek.addEventListener("click", () => {
 // Po kliknięciu tekst nagłówka zostanie podmieniony
 naglowek.textContent = "Kliknięto";
});

const video = document.querySelector("#video-bbb");
// Zadeklarowana stała playBtn:
const playBtn = document.querySelector("#play-btn");

playBtn.addEventListener("click", () => {
 if (video.paused) {
     video.play();
     // Zmiana tekstu na "Pauza":
     playBtn.textContent = "Pauza";
 } else {
     video.pause();
     // Zmiana tekstu na "Odtwórz":
     playBtn.textContent = "Odtwórz";
 }
});

// Deklaracja stałych:
const audio = document.querySelector("#audio-player");
const audioPicker = document.querySelector("#audio-picker");
const volumeSlider = document.querySelector("#volume-slider");

// Obsługa ładowania pliku
audioPicker.addEventListener("change", () => {
 const plik = audioPicker.files[0];
 if (plik) {
     // Podmiana src na link do wybranego pliku:
     audio.src = URL.createObjectURL(plik);
 }
});

// Obsługa suwaka głośności
volumeSlider.addEventListener("input", () => {
 audio.volume = volumeSlider.value;
});

const canvas = document.querySelector("#audio-viz");
const ctx = canvas.getContext("2d");
let audioContext = null;
let analyser = null;
const dataArray = new Uint8Array(32);
ctx.fillStyle = "#1a1a1a";
ctx.fillRect(0, 0, canvas.width, canvas.height);
// Zrozum poniższy kod. Pomocna może okazać się specyfikacja, poniżej podane są
// linki do niej:
//
// https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Basic_concepts_behin
// d_Web_Audio_API
// https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
// https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode
audio.addEventListener("play", () => {
 if (!audioContext) {
 audioContext = new AudioContext();
 const source = audioContext.createMediaElementSource(audio);
 analyser = audioContext.createAnalyser();
 analyser.fftSize = 64;
 source.connect(analyser);
 analyser.connect(audioContext.destination);
 }
 audioContext.resume();
 rysujWizualizacje(); // Rozpoczynamy animację
});

function rysujWizualizacje() {
 // Nakazujemy przeglądarce ciągłe odświeżanie tej funkcji
 requestAnimationFrame(rysujWizualizacje);
 if (!analyser) return;
 analyser.getByteFrequencyData(dataArray);
 ctx.fillStyle = "#1a1a1a"; // tło wizualizacji
 ctx.fillRect(0, 0, canvas.width, canvas.height);
 const barWidth = (canvas.width / dataArray.length) * 2.5;
 let barHeight;
 let x = 0;
 for (let i = 0; i < dataArray.length; i++) {
 barHeight = dataArray[i] / 2;
 ctx.fillStyle = "rgb(" + (barHeight + 150) + ",192,203)";
 ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
 x += barWidth + 1;
 }
}

const obrazek = document.querySelector("#zdjecie"); /* Zamień “id_elementu” na
id, które nadałeś/aś obrazkowi (foto.jpg) podczas poprzednich zajęć */
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");

obrazek.addEventListener("click", () => {
    lightboxImg.src = obrazek.src;
    lightbox.classList.add("active");
});

lightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        lightbox.classList.remove("active");
    }
});

//zad 6
const readBtn = document.querySelector("#read-btn");
const textToRead = document.querySelector("#text-to-read");

readBtn.addEventListener("click", () => {
    const tekst = textToRead.value; 
    if (tekst !== "") {
        const utterance = new SpeechSynthesisUtterance(tekst);
        utterance.lang = "pl-PL"; 
        window.speechSynthesis.speak(utterance); 
    }
});

//zad 7
const themeToggleBtn = document.querySelector("#theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});