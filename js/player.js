// Variable global para controlar el elemento de audio
const audioPlayer = document.getElementById('audioPlayer');

// Variable para rastrear el botón que está actualmente activo (en reproducción)
let currentPlayingButton = null;

/**
 * Función que se ejecuta al hacer clic en el botón "Reproducir".
 * @param {HTMLElement} buttonElement El botón que fue presionado.
 */
function playTrack(buttonElement) {
    // 1. Obtener la URL del archivo MP3 del atributo de datos
    const trackSrc = buttonElement.getAttribute('data-src');
    
    // 2. Comprobar si se está reproduciendo el mismo track
    const isSameTrack = currentPlayingButton === buttonElement;
    
    // 3. Comprobar si el reproductor está pausado o no cargó nada
    const isPaused = audioPlayer.paused || audioPlayer.currentTime === 0;

    if (isSameTrack) {
        // Caso A: Se pulsa el mismo botón
        if (isPaused) {
            // Reanudar la reproducción
            audioPlayer.play();
            buttonElement.textContent = "Pausar";
        } else {
            // Pausar la reproducción
            audioPlayer.pause();
            buttonElement.textContent = "Reproducir";
        }
    } else {
        // Caso B: Se pulsa un track diferente
        
        // 4. Detener y restablecer el botón anterior si existe
        if (currentPlayingButton) {
            currentPlayingButton.textContent = "Reproducir";
            currentPlayingButton.classList.remove('playing');
        }

        // 5. Cargar el nuevo track y reproducir
        audioPlayer.src = trackSrc;
        audioPlayer.play()
            .then(() => {
                // Éxito: Actualizar el estado del botón
                buttonElement.textContent = "Pausar";
                buttonElement.classList.add('playing');
                currentPlayingButton = buttonElement;
            })
            .catch(error => {
                console.error("Error al intentar reproducir el audio:", error);
                alert("No se pudo reproducir el archivo. Revisa la ruta.");
            });
    }
}

// Opcional: Manejar el fin de la canción (para restablecer el botón)
audioPlayer.addEventListener('ended', () => {
    if (currentPlayingButton) {
        currentPlayingButton.textContent = "Reproducir";
        currentPlayingButton.classList.remove('playing');
        currentPlayingButton = null;
    }
});