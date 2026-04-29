import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Batch } from './entities/batch.entity';

@Injectable()
export class BatchesService {
  constructor(@InjectModel(Batch.name) private batchModel: Model<Batch>) {}

  async create(data: Partial<Batch>): Promise<Batch> {
    return this.batchModel.create(data);
  }

  async findAll(): Promise<Batch[]> {
    return this.batchModel.find().sort({ createdAt: -1 }).limit(50).exec();
  }

  async findOne(id: string): Promise<Batch | null> {
    return this.batchModel.findById(id).exec();
  }

  async updateStatus(id: string, status: string, videoIds?: string[]): Promise<Batch | null> {
    return this.batchModel.findByIdAndUpdate(
      id,
      { status, ...(videoIds ? { videoIds } : {}) },
      { new: true },
    ).exec();
  }

  async delete(id: string): Promise<boolean> {
    await this.batchModel.findByIdAndDelete(id);
    return true;
  }
}
