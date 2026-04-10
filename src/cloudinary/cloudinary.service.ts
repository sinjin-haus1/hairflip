import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';

export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
}

@Injectable()
export class CloudinaryService {
  constructor(private configService: ConfigService) {
    cloudinary.config({
      cloud_name: this.configService.get<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get<string>('CLOUDINARY_API_SECRET'),
    });
  }

  async uploadImage(
    fileBuffer: Buffer,
    filename: string,
    folder = 'hairflip',
  ): Promise<CloudinaryUploadResult> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          public_id: filename.replace(/\.[^.]+$/, ''),
          resource_type: 'image',
          transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else if (result) {
            resolve({ url: result.secure_url, publicId: result.public_id });
          } else {
            reject(new Error('No result from Cloudinary upload'));
          }
        },
      );
      uploadStream.end(fileBuffer);
    });
  }

  async uploadBase64Image(
    base64Data: string,
    folder = 'hairflip',
  ): Promise<CloudinaryUploadResult> {
    // Handle data URI prefix
    const base64String = base64Data.replace(/^data:image\/\w+;base64,/, '');
    const fileBuffer = Buffer.from(base64String, 'base64');

    // Extract extension from data URI if present
    const mimeMatch = base64Data.match(/^data:image\/(\w+);base64,/);
    const ext = mimeMatch ? mimeMatch[1] : 'jpg';
    const filename = `${Date.now()}_${Math.random().toString(36).substring(7)}.${ext}`;

    return this.uploadImage(fileBuffer, filename, folder);
  }

  async deleteImage(publicId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.destroy(publicId, (error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  }
}
