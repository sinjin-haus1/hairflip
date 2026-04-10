import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transformation, TransformationDocument } from './transformation.entity';

@Injectable()
export class TransformationsService {
  constructor(@InjectModel(Transformation.name) private transformationModel: Model<TransformationDocument>) {}

  async create(stylistId: string, clientName: string, beforeImageUrl: string, afterImageUrl: string) {
    return new this.transformationModel({ stylistId, clientName, beforeImageUrl, afterImageUrl }).save();
  }

  async findByStylist(stylistId: string): Promise<TransformationDocument[]> {
    return this.transformationModel.find({ stylistId }).exec();
  }

  async findById(id: string): Promise<TransformationDocument | null> {
    return this.transformationModel.findById(id).exec();
  }
}
