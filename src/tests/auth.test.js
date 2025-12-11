const request = require('supertest');
const app = require('../server');


describe('Auth flow', () => {
it('registers and logs in', async () => {
const email = `test${Date.now()}@test.com`;
const reg = await request(app).post('/api/auth/register').send({ name: 'T', email, password: 'pass123' });
expect(reg.status).toBe(201);
const login = await request(app).post('/api/auth/login').send({ email, password: 'pass123' });
expect(login.status).toBe(200);
expect(login.body).toHaveProperty('accessToken');
expect(login.body).toHaveProperty('refreshToken');
});
});