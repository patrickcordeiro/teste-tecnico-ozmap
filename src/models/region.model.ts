import mongoose, { Schema, Document } from 'mongoose';

export interface IRegion extends Document {
  name: string;
  polygon: {
    type: 'Polygon';
    coordinates: number[][][];
  };
}

const RegionSchema = new Schema<IRegion>(
  {
    name: { type: String, required: true },
    polygon: {
      type: {
        type: String,
        enum: ['Polygon'],
        required: true,
      },
      coordinates: {
        type: [[[Number]]], // Array de arrays de coordenadas [lng, lat]
        required: true,
      },
    },
  },
  { timestamps: true }
);

RegionSchema.index({ polygon: '2dsphere' });

export default mongoose.model<IRegion>('Region', RegionSchema);
