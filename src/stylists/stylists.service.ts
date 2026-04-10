import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Stylist, StylistDocument } from './stylist.entity';

@Injectable()
export class StylistsService {
  constructor(@InjectModel(Stylist.name) private stylistModel: Model<StylistDocument>) {}

  async findByEmail(email: string): Promise<StylistDocument | null> {
    return this.stylistModel.findOne({ email }).exec();
  }

  async create(email: string, passwordHash: string, name: string): Promise<StylistDocument> {
    return new this.stylistModel({ email, passwordHash, name }).save();
  }

  async findById(id: string): Promise<StylistDocument | null> {
    return this.stylistModel.findById(id).exec();
  }
}
