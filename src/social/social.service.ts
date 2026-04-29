import { Injectable } from '@nestjs/common';
import { TikTokService } from '../tiktok/tiktok.service';
import { InstagramService } from '../instagram/instagram.service';
import { YouTubeService } from '../youtube/youtube.service';

@Injectable()
export class SocialService {
  constructor(
    private tiktokService: TikTokService,
    private instagramService: InstagramService,
    private youtubeService: YouTubeService,
  ) {}

  async postToPlatform(videoUrl: string, platform: string, caption: string, hashtags: string[]) {
    const fullCaption = `${caption}\n\n${hashtags.map(t => '#' + t).join(' ')}`;

    switch (platform) {
      case 'tiktok':
        return this.tiktokService.postVideo(videoUrl, fullCaption);
      case 'instagram':
        return this.instagramService.postReel(videoUrl, fullCaption);
      case 'youtube':
        return this.youtubeService.uploadShort(videoUrl, caption, hashtags);
      default:
        throw new Error(`Unsupported platform: ${platform}`);
    }
  }
}
