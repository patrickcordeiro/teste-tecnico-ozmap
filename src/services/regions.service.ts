import Region, { IRegion } from '../models/region.model';
import { logger } from '../config/logger';

interface PaginationOptions {
  page: number;
  limit: number;
  sort: string;
  order: 'asc' | 'desc';
}

interface PaginationResult {
  regions: IRegion[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export class RegionService {
  async create(data: Partial<IRegion>): Promise<IRegion> {
    logger.info('Creating region in service', { data });
    const region = new Region(data);
    return await region.save();
  }

  async findAll(
    options?: PaginationOptions
  ): Promise<IRegion[] | PaginationResult> {
    if (!options) {
      logger.info('Fetching all regions without pagination');
      return await Region.find();
    }

    logger.info('Fetching regions with pagination', { options });

    const { page, limit, sort, order } = options;
    const skip = (page - 1) * limit;
    const sortOrder = order === 'asc' ? 1 : -1;

    const [regions, total] = await Promise.all([
      Region.find()
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(limit),
      Region.countDocuments(),
    ]);

    const pages = Math.ceil(total / limit);

    return {
      regions,
      pagination: {
        page,
        limit,
        total,
        pages,
        hasNext: page < pages,
        hasPrev: page > 1,
      },
    };
  }

  async findById(id: string): Promise<IRegion | null> {
    logger.info('Finding region by ID', { id });
    return await Region.findById(id);
  }

  async update(id: string, data: Partial<IRegion>): Promise<IRegion | null> {
    logger.info('Updating region', { id, data });
    return await Region.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<IRegion | null> {
    logger.info('Deleting region', { id });
    return await Region.findByIdAndDelete(id);
  }

  async findContainingPoint(
    longitude: number,
    latitude: number
  ): Promise<IRegion[]> {
    logger.info('Finding regions containing point', { longitude, latitude });

    return await Region.find({
      polygon: {
        $geoIntersects: {
          $geometry: { type: 'Point', coordinates: [longitude, latitude] },
        },
      },
    });
  }

  async findNearPoint(
    longitude: number,
    latitude: number,
    distance: number
  ): Promise<IRegion[]> {
    logger.info('Finding regions near point', {
      longitude,
      latitude,
      distance,
    });

    return await Region.find({
      polygon: {
        $near: {
          $geometry: { type: 'Point', coordinates: [longitude, latitude] },
          $maxDistance: distance,
        },
      },
    });
  }
}
