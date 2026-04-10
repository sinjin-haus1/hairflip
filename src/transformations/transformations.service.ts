import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transformation, TransformationDocument } from './transformation.entity';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

export interface CreateTransformationDto {
  stylistId: string;
  clientName: string;
  beforeImageBase64?: string;
  afterImageBase64?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
}

@Injectable()
export class TransformationsService {
  constructor(
    @InjectModel(Transformation.name) private transformationModel: Model<TransformationDocument>,
    private cloudinaryService: CloudinaryService,
  ) {}

  async create(dto: CreateTransformationDto) {
    let beforeImageUrl = dto.beforeImageUrl || '';
    let afterImageUrl = dto.afterImageUrl || '';

    // Upload base64 images to Cloudinary if provided
    if (dto.beforeImageBase64) {
      const beforeResult = await this.cloudinaryService.uploadBase64Image(
        dto.beforeImageBase64,
        'hairflip/before',
      );
      beforeImageUrl = beforeResult.url;
    }

    if (dto.afterImageBase64) {
      const afterResult = await this.cloudinaryService.uploadBase64Image(
        dto.afterImageBase64,
        'hairflip/after',
      );
      afterImageUrl = afterResult.url;
    }

    return new this.transformationModel({
      stylistId: dto.stylistId,
      clientName: dto.clientName,
      beforeImageUrl,
      afterImageUrl,
    }).save();
  }

  async findByStylist(stylistId: string): Promise<TransformationDocument[]> {
    return this.transformationModel.find({ stylistId }).exec();
  }

  async findById(id: string): Promise<TransformationDocument | null> {
    return this.transformationModel.findById(id).exec();
  }
}
