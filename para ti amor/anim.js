// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Ooh, I do, I do, I do, I dooo! hey!", time: 0 },
  { text: "Ooh, I do, I do, I do, I dooo!", time: 5 },
  { text: "Boy, you got me helpless", time: 9 },
  { text: "Look into your eyes, and the sky's the limit, I'm helpless", time: 13 },
  { text: "Down for the count, and I'm drownin' in 'em", time: 18 },
  { text: "I have never been the type to try and grab the spotlight", time: 21 },
  { text: "We were at a revel with some rebels on a hot night", time: 23 },
  { text: "Laughing at my sister as she's dazzling the room", time: 26.5 },
  { text: "Then you walked in and my heart went: Boom!", time: 30 },
  { text: "Tryin' to catch your eye from the side of the ballroom", time: 33 },
  { text: "Everybody's dancin' and the band's top volume", time: 35 },
  { text: "Grind to the rhythm as we wine and dine", time: 39 },
  { text: "Grab my sister, and whisper: Yo, this one's mine (ooh)", time: 42 },
  { text: "My sister made her way across the room to you (ooh)", time: 46.5 },
  { text: "And I got nervous, thinking: What's she gonna do? (Ooh)", time: 48 },
  { text: "She grabbed you by the arm, I'm thinkin': I'm through (ooh)", time: 52 },
  { text: "Then you look back at me and suddenly I'm helpless", time: 56 },
  { text: "Oh, look at those eyes", time: 60 },
  { text: "I'm helpless", time: 65 },
  { text: "I'm so into you", time: 71 },
  { text: "I am so into you", time: 74 },
  { text: " know I'm down for the count and I'm drownin' in 'em", time: 79 },
  { text: "Where I'm now? I don't know why", time: 169 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);