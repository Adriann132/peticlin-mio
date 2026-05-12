const request = require('supertest');
const app = require('./server');

describe('GET /api/multiplicar', () => {
    it('debería multiplicar dos números correctamente', async () => {
        const response = await request(app).get('/api/multiplicar?a=5&b=10');
        expect(response.statusCode).toBe(200);
        expect(response.body.resultado).toBe(50);
    });

    it('debería devolver error si no son números', async () => {
        const response = await request(app).get('/api/multiplicar?a=hola&b=5');
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('error');
    });

    it('debería devolver error si faltan parámetros', async () => {
        const response = await request(app).get('/api/multiplicar?a=5');
        expect(response.statusCode).toBe(400);
    });
});
