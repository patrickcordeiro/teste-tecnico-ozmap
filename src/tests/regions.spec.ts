import { expect } from 'chai';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app';

let regionId: string;

describe('Regions API', () => {
  before(async () => {
    const MONGO_URI = process.env.MONGO_URI;
    if (!MONGO_URI) {
      throw new Error('MONGO_URI environment variable is not defined');
    }
    await mongoose.connect(MONGO_URI);
  });

  after(async () => {
    await mongoose.connection.close();
  });

  describe('POST /regions', () => {
    it('should create a region with valid data', async () => {
      const regionData = {
        name: 'Zona Norte',
        polygon: {
          type: 'Polygon',
          coordinates: [
            [
              [-46.658, -23.561],
              [-46.662, -23.562],
              [-46.66, -23.565],
              [-46.658, -23.561],
            ],
          ],
        },
      };

      const res = await request(app).post('/regions').send(regionData);

      expect(res.status).to.equal(201);
      expect(res.body.status).to.equal(201);
      expect(res.body.data).to.have.property('_id');
      expect(res.body.data.name).to.equal('Zona Norte');
      expect(res.body.errors).to.be.an('array').that.is.empty;
      expect(res.body.message).to.be.a('string');

      regionId = res.body.data._id;
    });

    it('should return 400 for invalid polygon data', async () => {
      const invalidData = {
        name: 'Invalid Region',
        polygon: {
          type: 'Polygon',
          coordinates: [
            [
              [-46.658, -23.561],
              [-46.662, -23.562],
            ],
          ],
        },
      };

      const res = await request(app).post('/regions').send(invalidData);

      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal(400);
      expect(res.body.errors).to.be.an('array').that.is.not.empty;
    });

    it('should return 400 for missing required fields', async () => {
      const incompleteData = {
        name: 'Incomplete Region',
      };

      const res = await request(app).post('/regions').send(incompleteData);

      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal(400);
      expect(res.body.errors).to.be.an('array').that.is.not.empty;
    });
  });

  describe('GET /regions', () => {
    it('should list all regions with pagination', async () => {
      const res = await request(app)
        .get('/regions')
        .query({ page: 1, limit: 10 });

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal(200);
      expect(res.body.data).to.be.an('array');
      expect(res.body.pagination).to.have.property('page');
      expect(res.body.pagination).to.have.property('limit');
      expect(res.body.pagination).to.have.property('total');
      expect(res.body.pagination).to.have.property('pages');
    });

    it('should list all regions without pagination', async () => {
      const res = await request(app).get('/regions');

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal(200);
      expect(res.body.data).to.be.an('array');
    });
  });

  describe('GET /regions/:id', () => {
    it('should get a region by id', async () => {
      const res = await request(app).get(`/regions/${regionId}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal(200);
      expect(res.body.data).to.have.property('name', 'Zona Norte');
      expect(res.body.errors).to.be.an('array').that.is.empty;
    });

    it('should return 404 for non-existent region', async () => {
      const fakeId = '507f1f77bcf86cd799439011';
      const res = await request(app).get(`/regions/${fakeId}`);

      expect(res.status).to.equal(404);
      expect(res.body.status).to.equal(404);
      expect(res.body.errors).to.be.an('array').that.is.not.empty;
    });

    it('should return 400 for invalid id format', async () => {
      const invalidId = 'invalid-id';
      const res = await request(app).get(`/regions/${invalidId}`);

      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal(400);
      expect(res.body.errors).to.be.an('array').that.is.not.empty;
    });
  });

  describe('PUT /regions/:id', () => {
    it('should update a region', async () => {
      const updateData = { name: 'Zona Leste' };
      const res = await request(app)
        .put(`/regions/${regionId}`)
        .send(updateData);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal(200);
      expect(res.body.data).to.have.property('name', 'Zona Leste');
      expect(res.body.message).to.be.a('string');
    });

    it('should return 404 for non-existent region', async () => {
      const fakeId = '507f1f77bcf86cd799439011';
      const res = await request(app)
        .put(`/regions/${fakeId}`)
        .send({ name: 'Updated' });

      expect(res.status).to.equal(404);
      expect(res.body.status).to.equal(404);
    });
  });

  describe('GET /regions/search/point', () => {
    it('should find regions containing a point', async () => {
      const res = await request(app)
        .get('/regions/search/point')
        .query({ longitude: -46.659, latitude: -23.562 });

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal(200);
      expect(res.body.data).to.be.an('array');
      expect(res.body.count).to.be.a('number');
    });

    it('should return 400 for missing coordinates', async () => {
      const res = await request(app).get('/regions/search/point');

      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal(400);
      expect(res.body.errors).to.be.an('array').that.is.not.empty;
    });

    it('should return 400 for invalid coordinates', async () => {
      const res = await request(app)
        .get('/regions/search/point')
        .query({ longitude: 'invalid', latitude: 'invalid' });

      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal(400);
    });
  });

  describe('GET /regions/search/near', () => {
    it('should find regions near a point', async () => {
      const res = await request(app).get('/regions/search/near').query({
        longitude: -46.659,
        latitude: -23.562,
        distance: 1000,
      });

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal(200);
      expect(res.body.data).to.be.an('array');
      expect(res.body.count).to.be.a('number');
    });

    it('should return 400 for missing parameters', async () => {
      const res = await request(app)
        .get('/regions/search/near')
        .query({ longitude: -46.659 });

      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal(400);
    });
  });

  describe('GET /regions/search/address', () => {
    it('should find regions by address (may return 404 if address not found)', async () => {
      const res = await request(app)
        .get('/regions/search/address')
        .query({ address: 'Avenida Paulista, São Paulo' });

      expect(res.status).to.be.oneOf([200, 404]);
      if (res.status === 200) {
        expect(res.body.data).to.be.an('array');
        expect(res.body.geocodedAddress).to.have.property('coordinates');
      }
    });

    it('should return 400 for missing address', async () => {
      const res = await request(app).get('/regions/search/address');

      expect(res.status).to.equal(400);
      expect(res.body.status).to.equal(400);
    });
  });

  describe('DELETE /regions/:id', () => {
    it('should delete a region', async () => {
      const res = await request(app).delete(`/regions/${regionId}`);

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal(200);
      expect(res.body.data).to.have.property('_id', regionId);
      expect(res.body.message).to.be.a('string');
    });

    it('should return 404 for non-existent region', async () => {
      const fakeId = '507f1f77bcf86cd799439011';
      const res = await request(app).delete(`/regions/${fakeId}`);

      expect(res.status).to.equal(404);
      expect(res.body.status).to.equal(404);
    });
  });

  describe('Health and Documentation', () => {
    it('should return health status', async () => {
      const res = await request(app).get('/health');

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal(200);
      expect(res.body.data).to.have.property('status', 'OK');
    });

    it('should return API info', async () => {
      const res = await request(app).get('/');

      expect(res.status).to.equal(200);
      expect(res.body.status).to.equal(200);
      expect(res.body.data).to.have.property('message', 'OZmap Regions API');
      expect(res.body.data).to.have.property('documentation', '/api-docs');
    });
  });
});
