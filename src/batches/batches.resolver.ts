import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { BatchesService } from './batches.service';
import { VideoGeneratorService } from './video-generator.service';
import { VideosService } from '../videos/videos.service';
import { SocialService } from '../social/social.service';
import { Batch } from './entities/batch.entity';
import { Video } from '../videos/entities/video.entity';

@Resolver()
export class BatchesResolver {
  constructor(
    private batchesService: BatchesService,
    private videoGenerator: VideoGeneratorService,
    private videosService: VideosService,
    private socialService: SocialService,
  ) {}

  @Mutation(() => Batch)
  async createBatch(
    @Args('beforeImageUrl') beforeImageUrl: string,
    @Args('afterImageUrl') afterImageUrl: string,
    @Args('style') style: string,
    @Args('aspectRatio') aspectRatio: string,
    @Args('poolDescription', { nullable: true }) poolDescription?: string,
    @Args('serviceType', { nullable: true }) serviceType?: string,
    @Args('hashtags', { type: () => [String], nullable: true }) hashtags?: string[],
  ): Promise<Batch> {
    const defaultHashtags = hashtags?.length
      ? hashtags
      : ['pooltok', 'poolservice', 'poolcleaning', 'poolmaintenance', 'pooltech', 'poollife', 'swimmingpool', 'poolparty'];
    return this.batchesService.create({
      beforeImageUrl,
      afterImageUrl,
      style,
      aspectRatio,
      poolDescription,
      serviceType,
      hashtags: defaultHashtags,
      status: 'pending',
    });
  }

  @Mutation(() => Video)
  async generateVideo(
    @Args('batchId') batchId: string,
    @Args('style') style: string,
    @Args('aspectRatio') aspectRatio: string,
    @Args('platform', { nullable: true }) platform?: string,
  ): Promise<Video> {
    const batch = await this.batchesService.findOne(batchId);
    if (!batch) throw new Error('Batch not found');

    await this.batchesService.updateStatus(batchId, 'processing');

    const video = await this.videosService.create({
      batchId,
      style,
      aspectRatio,
      status: 'processing',
      hashtags: batch.hashtags || [],
    });

    try {
      const cloudinaryUrl = await this.videoGenerator.generateVideo(
        batch.beforeImageUrl,
        batch.afterImageUrl,
        style,
        aspectRatio,
        batch.poolDescription,
        batch.hashtags,
      );

      await this.videosService.updateStatus(video._id.toString(), 'ready', {
        cloudinaryUrl,
        cloudinaryPublicId: cloudinaryUrl.split('/').pop()?.replace('.mp4', ''),
      });

      await this.batchesService.updateStatus(batchId, 'complete');

      // Auto-post if platform specified
      if (platform) {
        try {
          const result = await this.socialService.postToPlatform(
            cloudinaryUrl,
            platform,
            `Pool transformation 💦 #${style}`,
            batch.hashtags || [],
          );
          await this.videosService.updateStatus(video._id.toString(), 'ready', {
            [`${platform}PostId`]: result.postId,
          } as any);
        } catch (e) {
          console.error(`[${platform}] post failed:`, e);
        }
      }

      return this.videosService.findByBatch(batchId).then(videos => videos[0]);
    } catch (error) {
      await this.videosService.updateStatus(video._id.toString(), 'failed');
      await this.batchesService.updateStatus(batchId, 'failed');
      throw error;
    }
  }
}
