const { formatDistance, isValidEmail } = require('./utils');

describe('Pruebas de Utilidades de Peticlín', () => {
    
    test('formatDistance debería convertir km a m si es < 1', () => {
        expect(formatDistance(0.5)).toBe('500 m');
        expect(formatDistance(0.25)).toBe('250 m');
    });

    test('formatDistance debería mantener km si es >= 1', () => {
        expect(formatDistance(1.2)).toBe('1.2 km');
        expect(formatDistance(5)).toBe('5.0 km');
    });

    test('isValidEmail debería validar correos correctamente', () => {
        expect(isValidEmail('test@example.com')).toBe(true);
        expect(isValidEmail('usuario.peticlin@gmail.es')).toBe(true);
        expect(isValidEmail('correo-invalido')).toBe(false);
        expect(isValidEmail('falta@dominio')).toBe(false);
    });

});
