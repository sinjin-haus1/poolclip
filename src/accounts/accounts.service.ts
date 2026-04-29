import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Account } from './entities/account.entity';

@Injectable()
export class AccountsService {
  constructor(@InjectModel(Account.name) private accountModel: Model<Account>) {}

  async create(data: Partial<Account>): Promise<Account> {
    return this.accountModel.create(data);
  }

  async findByPlatform(platform: string): Promise<Account[]> {
    return this.accountModel.find({ platform, isActive: true }).exec();
  }

  async findAll(): Promise<Account[]> {
    return this.accountModel.find({ isActive: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    await this.accountModel.findByIdAndUpdate(id, { isActive: false });
    return true;
  }
}
