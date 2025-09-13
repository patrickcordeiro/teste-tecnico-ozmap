import { Request, Response, NextFunction } from 'express';
import { RegionService } from '../services/regions.service';
import { geocodeAddress } from '../utils/geocoding';
import { logger } from '../config/logger';
import i18next from '../config/i18n';
import Joi from 'joi';

const service = new RegionService();

const idSchema = Joi.object({
  id: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .required(),
});

export class RegionController {
  /**
   * @swagger
   * /regions:
   *   post:
   *     summary: Criar uma nova região
   *     tags: [Regions]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Region'
   *     responses:
   *       201:
   *         description: Região criada com sucesso
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiResponse'
   *       400:
   *         description: Dados inválidos
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      logger.info('Creating new region', { body: req.body });

      const region = await service.create(req.body);

      logger.info('Region created successfully', { regionId: region._id });

      res.status(201).json({
        status: 201,
        data: region,
        errors: [],
        message: i18next.t('success.regionCreated'),
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * @swagger
   * /regions:
   *   get:
   *     summary: Listar todas as regiões
   *     tags: [Regions]
   *     parameters:
   *       - in: query
   *         name: page
   *         schema:
   *           type: number
   *           minimum: 1
   *           default: 1
   *         description: Número da página
   *       - in: query
   *         name: limit
   *         schema:
   *           type: number
   *           minimum: 1
   *           maximum: 100
   *           default: 10
   *         description: Quantidade de itens por página
   *       - in: query
   *         name: sort
   *         schema:
   *           type: string
   *           enum: [name, createdAt, updatedAt]
   *           default: createdAt
   *         description: Campo para ordenação
   *       - in: query
   *         name: order
   *         schema:
   *           type: string
   *           enum: [asc, desc]
   *           default: desc
   *         description: Direção da ordenação
   *     responses:
   *       200:
   *         description: Lista de regiões
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiResponse'
   */
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        page = 1,
        limit = 10,
        sort = 'createdAt',
        order = 'desc',
      } = req.query;

      logger.info('Fetching regions', {
        page,
        limit,
        sort,
        order,
      });

      const result = await service.findAll({
        page: Number(page),
        limit: Number(limit),
        sort: sort as string,
        order: order as 'asc' | 'desc',
      });

      if (Array.isArray(result)) {
        res.json({
          status: 200,
          data: result,
          errors: [],
        });
      } else {
        res.json({
          status: 200,
          data: result.regions,
          pagination: result.pagination,
          errors: [],
        });
      }
    } catch (err) {
      next(err);
    }
  }

  /**
   * @swagger
   * /regions/{id}:
   *   get:
   *     summary: Buscar região por ID
   *     tags: [Regions]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID da região
   *     responses:
   *       200:
   *         description: Região encontrada
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ApiResponse'
   *       404:
   *         description: Região não encontrada
   */
  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = idSchema.validate(req.params);
      if (error) {
        return res.status(400).json({
          status: 400,
          data: [],
          errors: error.details.map(detail => detail.message),
        });
      }

      logger.info('Fetching region by ID', { regionId: req.params.id });

      const region = await service.findById(req.params.id);
      if (!region) {
        return res.status(404).json({
          status: 404,
          data: [],
          errors: [i18next.t('errors.regionNotFound')],
        });
      }

      res.json({
        status: 200,
        data: region,
        errors: [],
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * @swagger
   * /regions/{id}:
   *   put:
   *     summary: Atualizar região
   *     tags: [Regions]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID da região
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               polygon:
   *                 type: object
   *                 properties:
   *                   type:
   *                     type: string
   *                     enum: [Polygon]
   *                   coordinates:
   *                     type: array
   *     responses:
   *       200:
   *         description: Região atualizada com sucesso
   *       404:
   *         description: Região não encontrada
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = idSchema.validate(req.params);
      if (error) {
        return res.status(400).json({
          status: 400,
          data: [],
          errors: error.details.map(detail => detail.message),
        });
      }

      logger.info('Updating region', {
        regionId: req.params.id,
        body: req.body,
      });

      const region = await service.update(req.params.id, req.body);
      if (!region) {
        return res.status(404).json({
          status: 404,
          data: [],
          errors: [i18next.t('errors.regionNotFound')],
        });
      }

      logger.info('Region updated successfully', { regionId: region._id });

      res.json({
        status: 200,
        data: region,
        errors: [],
        message: i18next.t('success.regionUpdated'),
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * @swagger
   * /regions/{id}:
   *   delete:
   *     summary: Excluir região
   *     tags: [Regions]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID da região
   *     responses:
   *       200:
   *         description: Região excluída com sucesso
   *       404:
   *         description: Região não encontrada
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = idSchema.validate(req.params);
      if (error) {
        return res.status(400).json({
          status: 400,
          data: [],
          errors: error.details.map(detail => detail.message),
        });
      }

      logger.info('Deleting region', { regionId: req.params.id });

      const region = await service.delete(req.params.id);
      if (!region) {
        return res.status(404).json({
          status: 404,
          data: [],
          errors: [i18next.t('errors.regionNotFound')],
        });
      }

      logger.info('Region deleted successfully', { regionId: region._id });

      res.json({
        status: 200,
        data: region,
        errors: [],
        message: i18next.t('success.regionDeleted'),
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * @swagger
   * /regions/search/point:
   *   get:
   *     summary: Buscar regiões que contêm um ponto
   *     tags: [Regions]
   *     parameters:
   *       - in: query
   *         name: longitude
   *         required: true
   *         schema:
   *           type: number
   *           minimum: -180
   *           maximum: 180
   *         description: Longitude do ponto
   *       - in: query
   *         name: latitude
   *         required: true
   *         schema:
   *           type: number
   *           minimum: -90
   *           maximum: 90
   *         description: Latitude do ponto
   *     responses:
   *       200:
   *         description: Regiões encontradas
   *       400:
   *         description: Coordenadas inválidas
   */
  async findContainingPoint(req: Request, res: Response, next: NextFunction) {
    try {
      const { longitude, latitude } = req.query;

      if (!longitude || !latitude) {
        return res.status(400).json({
          status: 400,
          data: [],
          errors: [
            i18next.t('errors.requiredFields') + ': longitude, latitude',
          ],
        });
      }

      const lng = parseFloat(longitude as string);
      const lat = parseFloat(latitude as string);

      if (isNaN(lng) || isNaN(lat)) {
        return res.status(400).json({
          status: 400,
          data: [],
          errors: [i18next.t('errors.invalidCoordinates')],
        });
      }

      logger.info('Searching regions containing point', {
        longitude: lng,
        latitude: lat,
      });

      const regions = await service.findContainingPoint(lng, lat);

      res.json({
        status: 200,
        data: regions,
        errors: [],
        count: regions.length,
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * @swagger
   * /regions/search/near:
   *   get:
   *     summary: Buscar regiões próximas a um ponto
   *     tags: [Regions]
   *     parameters:
   *       - in: query
   *         name: longitude
   *         required: true
   *         schema:
   *           type: number
   *           minimum: -180
   *           maximum: 180
   *         description: Longitude do ponto
   *       - in: query
   *         name: latitude
   *         required: true
   *         schema:
   *           type: number
   *           minimum: -90
   *           maximum: 90
   *         description: Latitude do ponto
   *       - in: query
   *         name: distance
   *         required: true
   *         schema:
   *           type: number
   *           minimum: 1
   *           maximum: 100000
   *         description: Distância em metros
   *     responses:
   *       200:
   *         description: Regiões encontradas
   *       400:
   *         description: Parâmetros inválidos
   */
  async findNearPoint(req: Request, res: Response, next: NextFunction) {
    try {
      const { longitude, latitude, distance } = req.query;

      if (!longitude || !latitude || !distance) {
        return res.status(400).json({
          status: 400,
          data: [],
          errors: [
            i18next.t('errors.requiredFields') +
              ': longitude, latitude, distance',
          ],
        });
      }

      const lng = parseFloat(longitude as string);
      const lat = parseFloat(latitude as string);
      const dist = parseInt(distance as string, 10);

      if (isNaN(lng) || isNaN(lat) || isNaN(dist)) {
        return res.status(400).json({
          status: 400,
          data: [],
          errors: [i18next.t('errors.invalidCoordinates')],
        });
      }

      logger.info('Searching regions near point', {
        longitude: lng,
        latitude: lat,
        distance: dist,
      });

      const regions = await service.findNearPoint(lng, lat, dist);

      res.json({
        status: 200,
        data: regions,
        errors: [],
        count: regions.length,
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * @swagger
   * /regions/search/address:
   *   get:
   *     summary: Buscar regiões por endereço
   *     tags: [Regions]
   *     parameters:
   *       - in: query
   *         name: address
   *         required: true
   *         schema:
   *           type: string
   *         description: Endereço para geocodificação
   *     responses:
   *       200:
   *         description: Regiões encontradas
   *       400:
   *         description: Endereço não fornecido
   *       404:
   *         description: Endereço não encontrado
   */
  async findByAddress(req: Request, res: Response, next: NextFunction) {
    try {
      const { address } = req.query;

      if (!address) {
        return res.status(400).json({
          status: 400,
          data: [],
          errors: [i18next.t('errors.requiredFields') + ': address'],
        });
      }

      logger.info('Searching regions by address', { address });

      const coords = await geocodeAddress(address as string);
      if (!coords) {
        return res.status(404).json({
          status: 404,
          data: [],
          errors: [i18next.t('errors.addressNotFound')],
        });
      }

      logger.info('Address geocoded successfully', {
        address,
        coordinates: coords,
      });

      const regions = await service.findContainingPoint(
        coords.longitude,
        coords.latitude
      );

      res.json({
        status: 200,
        data: regions,
        errors: [],
        count: regions.length,
        geocodedAddress: {
          address,
          coordinates: coords,
        },
      });
    } catch (err) {
      next(err);
    }
  }
}
