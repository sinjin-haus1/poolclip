import { Injectable } from '@nestjs/common';

@Injectable()
export class YouTubeService {
  async uploadShort(videoUrl: string, title: string, tags: string[]): Promise<any> {
    console.log(`[YouTube] Would upload short: ${title}`);
    return {
      postId: `yt_${Date.now()}`,
      status: 'simulated',
      message: 'Configure YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, YOUTUBE_REFRESH_TOKEN to enable live posting',
    };
  }
}
