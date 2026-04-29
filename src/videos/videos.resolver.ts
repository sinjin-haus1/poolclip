import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { VideosService } from './videos.service';
import { Video } from './entities/video.entity';

@Resolver(() => Video)
export class VideosResolver {
  constructor(private videosService: VideosService) {}

  @Query(() => [Video])
  async videos(): Promise<Video[]> {
    return this.videosService.findAll();
  }

  @Query(() => [Video])
  async videosByBatch(@Args('batchId') batchId: string): Promise<Video[]> {
    return this.videosService.findByBatch(batchId);
  }

  @Mutation(() => Video)
  async deleteVideo(@Args('id') id: string): Promise<boolean> {
    return this.videosService.delete(id);
  }
}
