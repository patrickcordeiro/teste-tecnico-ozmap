import Joi from 'joi';

const coordinateSchema = Joi.array()
  .items(Joi.number().min(-180).max(180))
  .length(2)
  .required();

const polygonSchema = Joi.object({
  type: Joi.string().valid('Polygon').required(),
  coordinates: Joi.array()
    .items(
      Joi.array()
        .items(coordinateSchema)
        .min(4) // Mínimo 4 pontos para fechar o polígono
        .required()
    )
    .required(),
});

export const createRegionSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  polygon: polygonSchema.required(),
});

export const updateRegionSchema = Joi.object({
  name: Joi.string().min(1).max(100).optional(),
  polygon: polygonSchema.optional(),
}).min(1); // Pelo menos um campo deve ser fornecido

export const pointSearchSchema = Joi.object({
  longitude: Joi.number().min(-180).max(180).required(),
  latitude: Joi.number().min(-90).max(90).required(),
});

export const nearSearchSchema = Joi.object({
  longitude: Joi.number().min(-180).max(180).required(),
  latitude: Joi.number().min(-90).max(90).required(),
  distance: Joi.number().min(1).max(100000).required(), // Distância em metros
});

export const addressSearchSchema = Joi.object({
  address: Joi.string().min(1).max(200).required(),
});

export const paginationSchema = Joi.object({
  page: Joi.number().min(1).default(1),
  limit: Joi.number().min(1).max(100).default(10),
  sort: Joi.string()
    .valid('name', 'createdAt', 'updatedAt')
    .default('createdAt'),
  order: Joi.string().valid('asc', 'desc').default('desc'),
});

export default {
  createRegionSchema,
  updateRegionSchema,
  pointSearchSchema,
  nearSearchSchema,
  addressSearchSchema,
  paginationSchema,
};
