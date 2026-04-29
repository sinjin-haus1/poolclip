import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Video } from './entities/video.entity';

@Injectable()
export class VideosService {
  constructor(@InjectModel(Video.name) private videoModel: Model<Video>) {}

  async create(data: Partial<Video>): Promise<Video> {
    return this.videoModel.create(data);
  }

  async findByBatch(batchId: string): Promise<Video[]> {
    return this.videoModel.find({ batchId }).exec();
  }

  async findAll(): Promise<Video[]> {
    return this.videoModel.find().sort({ createdAt: -1 }).limit(50).exec();
  }

  async updateStatus(id: string, status: string, updates: Partial<Video> = {}): Promise<Video | null> {
    return this.videoModel.findByIdAndUpdate(id, { status, ...updates }, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    await this.videoModel.findByIdAndDelete(id);
    return true;
  }
}
