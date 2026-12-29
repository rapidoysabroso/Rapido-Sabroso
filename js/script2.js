async function leerTexto2() {
  // Obtener el texto del área de texto
  try {
    //const texto = document.querySelector('#descr');
    const texto = document.querySelector("#descr")?.textContent.trim();
    const btn = document.querySelector(".btnPlay");
    //if (btn.classList == 'btnPlay') {
    if (btn.className === "btnPlay") {
      btn.classList.add("stop");
      if (texto !== "") {
        const utterance = new SpeechSynthesisUtterance(texto);
        // Opcional: configurar el idioma y la voz
        utterance.lang = "es-ES"; // Español
        utterance.volume = 1; // 0 a 1 (Volumen)
        utterance.rate = 1; // Velocidad de habla
        utterance.pitch = 1; // Tono

        // Configurar el evento onend para detectar cuando termine la lectura
        utterance.onend = function (event) {
          btn.classList.remove("stop");
        };

        // Iniciar la lectura
        speechSynthesis.speak(utterance);
      }
    } else if (btn.className === "btnPlay stop") {
      btn.classList.remove("stop");
      if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
      }
    }
  } catch (error) {
    console.error("Error al leer el texto: ", error);
  }
}

async function leerTexto() {
  const texto = document.querySelector("#descr")?.textContent.trim() || "";
  const btn = document.querySelector(".btnPlay");

  if (!btn) return;

  // Detectar si ya está leyendo
  const leyendo = btn.classList.contains("stop");

  try {
    // ANDROID
    if (window.Capacitor?.getPlatform() === "android") {
      const TTS = window.Capacitor?.Plugins?.TextToSpeech;

      if (!TTS) {
        throw new Error("Plugin TextToSpeech no disponible");
      }

      // Detener lectura
      if (leyendo) {
        await TTS.stop();
        btn.classList.remove("stop");
        return;
      }

      if (!texto) return;

      btn.classList.add("stop");

      try {
        await TTS.speak({
          text: texto,
          lang: "es-ES",
          rate: 1.0,
          pitch: 1.0,
          volume: 1.0,
          queueStrategy: 0,
        });
      } finally {
        btn.classList.remove("stop");
      }
    } else {
      // NAVEGADOR WEB
      if (leyendo) {
        speechSynthesis.cancel();
        btn.classList.remove("stop");
        return;
      }

      if (!texto) return;

      const utterance = new SpeechSynthesisUtterance(texto);

      utterance.lang = "es-ES";
      utterance.volume = 1;
      utterance.rate = 1;
      utterance.pitch = 1;

      utterance.onend = () => {
        btn.classList.remove("stop");
      };

      utterance.onerror = () => {
        btn.classList.remove("stop");
      };

      btn.classList.add("stop");
      speechSynthesis.speak(utterance);
    }
  } catch (error) {
    btn.classList.remove("stop");
    console.error("Error al leer el texto:", error);
  }
}
