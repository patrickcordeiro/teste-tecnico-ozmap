import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'OZmap Regions API',
      version: '1.0.0',
      description: 'API RESTful para gerenciamento de regiões geoespaciais',
      contact: {
        name: 'OZmap Team',
        email: 'rh@ozmap.com.br',
      },
    },
    servers: [
      {
        url: process.env.API_URL || 'http://localhost:3333',
        description: 'Servidor de desenvolvimento',
      },
    ],
    components: {
      schemas: {
        Region: {
          type: 'object',
          required: ['name', 'polygon'],
          properties: {
            _id: {
              type: 'string',
              description: 'ID único da região',
              example: '507f1f77bcf86cd799439011',
            },
            name: {
              type: 'string',
              description: 'Nome da região',
              example: 'Zona Norte',
            },
            polygon: {
              type: 'object',
              description: 'Polígono GeoJSON',
              properties: {
                type: {
                  type: 'string',
                  enum: ['Polygon'],
                  example: 'Polygon',
                },
                coordinates: {
                  type: 'array',
                  description: 'Array de coordenadas [longitude, latitude]',
                  items: {
                    type: 'array',
                    items: {
                      type: 'array',
                      items: {
                        type: 'number',
                      },
                      minItems: 2,
                      maxItems: 2,
                    },
                  },
                  example: [
                    [
                      [-46.658, -23.561],
                      [-46.662, -23.562],
                      [-46.66, -23.565],
                      [-46.658, -23.561],
                    ],
                  ],
                },
              },
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data de criação',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data de atualização',
            },
          },
        },
        ApiResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'number',
              description: 'Código de status HTTP',
              example: 200,
            },
            data: {
              type: 'array',
              description: 'Dados da resposta',
            },
            errors: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Lista de erros',
            },
          },
        },
        PaginationQuery: {
          type: 'object',
          properties: {
            page: {
              type: 'number',
              minimum: 1,
              default: 1,
              description: 'Número da página',
            },
            limit: {
              type: 'number',
              minimum: 1,
              maximum: 100,
              default: 10,
              description: 'Quantidade de itens por página',
            },
            sort: {
              type: 'string',
              enum: ['name', 'createdAt', 'updatedAt'],
              default: 'createdAt',
              description: 'Campo para ordenação',
            },
            order: {
              type: 'string',
              enum: ['asc', 'desc'],
              default: 'desc',
              description: 'Direção da ordenação',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

const specs = swaggerJsdoc(options);

export const setupSwagger = (app: Express) => {
  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(specs, {
      explorer: true,
      customCss: '.swagger-ui .topbar { display: none }',
      customSiteTitle: 'OZmap Regions API Documentation',
    })
  );
};
