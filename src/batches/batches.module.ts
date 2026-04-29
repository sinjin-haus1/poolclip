import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BatchesService } from './batches.service';
import { BatchesResolver } from './batches.resolver';
import { VideoGeneratorService } from './video-generator.service';
import { TtsService } from './tts.service';
import { Batch, BatchSchema } from './entities/batch.entity';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';
import { OpenAIModule } from '../openai/openai.module';
import { VideosModule } from '../videos/videos.module';
import { SocialModule } from '../social/social.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Batch.name, schema: BatchSchema }]),
    CloudinaryModule,
    OpenAIModule,
    VideosModule,
    SocialModule,
  ],
  providers: [BatchesService, BatchesResolver, VideoGeneratorService, TtsService],
  exports: [BatchesService, VideoGeneratorService, TtsService],
})
export class BatchesModule {}
