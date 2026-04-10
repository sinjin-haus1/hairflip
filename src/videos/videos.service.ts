import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Video, VideoDocument } from './video.entity';

@Injectable()
export class VideosService {
  constructor(@InjectModel(Video.name) private videoModel: Model<VideoDocument>) {}

  async create(transformationId: string, stylistId: string) {
    return new this.videoModel({ transformationId, stylistId }).save();
  }

  async findByStylist(stylistId: string): Promise<VideoDocument[]> {
    return this.videoModel.find({ stylistId }).exec();
  }

  async updateStatus(id: string, status: string, videoUrl?: string) {
    return this.videoModel.findByIdAndUpdate(id, { status, ...(videoUrl && { videoUrl }) }, { new: true }).exec();
  }
}
