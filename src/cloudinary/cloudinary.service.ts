import { Injectable } from '@nestjs/common';
import { Cloudinary } from 'cloudinary-core';

@Injectable()
export class CloudinaryService {
  private cloudinary: Cloudinary;

  constructor() {
    this.cloudinary = new Cloudinary({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }

  async uploadVideo(filePath: string): Promise<any> {
    // Stub: returns a placeholder URL until API keys are configured
    return {
      secure_url: `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME || 'demo'}/video/upload/${filePath.split('/').pop()}`,
      public_id: filePath.split('/').pop(),
    };
  }

  async uploadImage(filePath: string): Promise<any> {
    return {
      secure_url: `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME || 'demo'}/image/upload/${filePath.split('/').pop()}`,
      public_id: filePath.split('/').pop(),
    };
  }
}
