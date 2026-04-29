import { Module } from '@nestjs/common';
import { SocialService } from './social.service';
import { TikTokModule } from '../tiktok/tiktok.module';
import { InstagramModule } from '../instagram/instagram.module';
import { YouTubeModule } from '../youtube/youtube.module';

@Module({
  imports: [TikTokModule, InstagramModule, YouTubeModule],
  providers: [SocialService],
  exports: [SocialService],
})
export class SocialModule {}
