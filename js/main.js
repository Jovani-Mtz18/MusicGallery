// main.js

document.addEventListener('DOMContentLoaded', () => {
    // Verificar si ColorThief está disponible
    if (typeof ColorThief === 'undefined') {
        console.error("Color Thief no está cargado. Asegúrate de incluir 'color-thief.min.js' antes de 'main.js'.");
        return; 
    }
    
    const colorThief = new ColorThief();
    const albumCovers = document.querySelectorAll('.portada-album');

    albumCovers.forEach(img => {
        
        // La función principal para extraer y aplicar el color
        const extractAndApplyColor = () => {
            try {
                // Obtener el color dominante (array [R, G, B])
                const [r, g, b] = colorThief.getColor(img);
                const colorString = `${r}, ${g}, ${b}`; // Solo los valores R, G, B

                const albumCard = img.closest('.album-card');
                const infoContainer = albumCard.querySelector('.card-info');
                const paragraph = infoContainer.querySelector('p');
                const btn = infoContainer.querySelector('.btn-ver-canciones');

                if (infoContainer) {
                    // 💡 Aplicar el color dominante como una VARIABLE CSS al elemento CARD
                    albumCard.style.setProperty('--dominant-color-rgb', colorString); 
                    
                    // Ajustar el color del texto y botón basado en la luminancia del color dominante
                    adjustTextColor(r, g, b, infoContainer, paragraph, btn);
                }

            } catch (error) {
                console.error(`Error al procesar la imagen ${img.src}.`, error);
                // Establecer un color de reserva y texto claro en caso de fallo
                const albumCard = img.closest('.album-card');
                if (albumCard) {
                     albumCard.style.setProperty('--dominant-color-rgb', '51, 51, 51'); // Gris oscuro
                }
            }
        };

        // Ejecutar si la imagen ya cargó, o esperar el evento 'load'
        if (img.complete) {
            extractAndApplyColor();
        } else {
            img.addEventListener('load', extractAndApplyColor);
        }
    });

    
    // Función de soporte: Determina si usar texto claro u oscuro
    function adjustTextColor(r, g, b, container, paragraph, btn) {
        // Cálculo de Luminancia
        const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        
        if (luminance > 0.5) {
            // Fondo Claro: Usar texto oscuro
            container.style.color = '#000000';
            paragraph.style.color = '#333333';
            
            btn.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
            btn.style.color = '#FFFFFF';
            btn.style.borderColor = '#000000';

        } else {
            // Fondo Oscuro: Usar texto claro
            container.style.color = '#FFFFFF';
            paragraph.style.color = '#CCCCCC';
            
            btn.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
            btn.style.color = '#FFFFFF';
            btn.style.borderColor = '#FFFFFF';
        }
    }
});