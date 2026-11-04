
const request = require('supertest');
const app = require('./app');

describe('POST /api/car-value', () => {
  test('TC1: Sunny day - Civic 2020 returns 6620', async () => {
    const res = await request(app).post('/api/car-value').send({ model: 'Civic', year: 2020 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ car_value: 6620 });
  });

  test('TC2: Sunny day - Civic 2014 returns 6614', async () => {
    const res = await request(app).post('/api/car-value').send({ model: 'Civic', year: 2014 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ car_value: 6614 });
  });

  test('TC3: Numbers only - 911 2020 returns 2020', async () => {
    const res = await request(app).post('/api/car-value').send({ model: '911', year: 2020 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ car_value: 2020 });
  });

  test('TC4: Lowercase and spaces ignored - "civic " 2014 returns 6614', async () => {
    const res = await request(app).post('/api/car-value').send({ model: 'civic ', year: 2014 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ car_value: 6614 });
  });

  test('TC5: Boundary - year 0 is allowed', async () => {
    const res = await request(app).post('/api/car-value').send({ model: 'A', year: 0 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ car_value: 100 });
  });

  test('TC6: Negative year returns error', async () => {
    const res = await request(app).post('/api/car-value').send({ model: 'Task-Force', year: -987 });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'there is an error' });
  });

  test('TC7: Year as text returns error', async () => {
    const res = await request(app).post('/api/car-value').send({ model: 'C200', year: 'twenty twenty' });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'there is an error' });
  });

  test('TC8: Missing model returns error', async () => {
    const res = await request(app).post('/api/car-value').send({ year: 2020 });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'there is an error' });
  });

  test('TC9: Empty model returns error', async () => {
    const res = await request(app).post('/api/car-value').send({ model: '', year: 2020 });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'there is an error' });
  });
});