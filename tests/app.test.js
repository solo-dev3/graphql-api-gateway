const request = require('supertest');
const app = require('../src/app');

describe('API Endpoints', () => {
  let createdId;

  test('GET /health returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('POST /api/items creates item', async () => {
    const res = await request(app)
      .post('/api/items')
      .send({ title: 'Test Item', description: 'A test' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Test Item');
    createdId = res.body.id;
  });

  test('GET /api/items returns items', async () => {
    const res = await request(app).get('/api/items');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  test('POST /api/items without title returns 400', async () => {
    const res = await request(app).post('/api/items').send({});
    expect(res.status).toBe(400);
  });
});