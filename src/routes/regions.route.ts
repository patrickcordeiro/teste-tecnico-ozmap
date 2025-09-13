import { Router } from 'express';
import { RegionController } from '../controllers/regions.controller';
import {
  validate,
  validateQuery,
  validateParams,
} from '../middlewares/validation';
import {
  createRegionSchema,
  updateRegionSchema,
  pointSearchSchema,
  nearSearchSchema,
  addressSearchSchema,
  paginationSchema,
} from '../config/validation';
import Joi from 'joi';

const regionRoutes = Router();
const controller = new RegionController();

const idSchema = Joi.object({
  id: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .required(),
});

regionRoutes.post(
  '/',
  validate(createRegionSchema),
  controller.create.bind(controller)
);
regionRoutes.get(
  '/',
  validateQuery(paginationSchema),
  controller.findAll.bind(controller)
);
regionRoutes.get(
  '/:id',
  validateParams(idSchema),
  controller.findById.bind(controller)
);
regionRoutes.put(
  '/:id',
  validateParams(idSchema),
  validate(updateRegionSchema),
  controller.update.bind(controller)
);
regionRoutes.delete(
  '/:id',
  validateParams(idSchema),
  controller.delete.bind(controller)
);

regionRoutes.get(
  '/search/point',
  validateQuery(pointSearchSchema),
  controller.findContainingPoint.bind(controller)
);
regionRoutes.get(
  '/search/near',
  validateQuery(nearSearchSchema),
  controller.findNearPoint.bind(controller)
);
regionRoutes.get(
  '/search/address',
  validateQuery(addressSearchSchema),
  controller.findByAddress.bind(controller)
);

export default regionRoutes;
