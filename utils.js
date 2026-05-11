/**
 * Formatea la distancia en kilómetros a metros si es menor a 1km.
 * @param {number} km - Distancia en kilómetros.
 * @returns {string} - Distancia formateada.
 */
function formatDistance(km) {
    if (km < 1) {
        return (km * 1000).toFixed(0) + ' m';
    }
    return km.toFixed(1) + ' km';
}

/**
 * Valida si un email es correcto.
 * @param {string} email 
 * @returns {boolean}
 */
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Exportar para Node/Jest si es necesario
if (typeof module !== 'undefined') {
    module.exports = { formatDistance, isValidEmail };
}
